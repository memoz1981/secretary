using System.Runtime.CompilerServices;
using Azure;
using Azure.AI.VoiceLive;
using Microsoft.Extensions.AI;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Secretary.Voice.Abstractions;

namespace Secretary.Voice.Azure;

/// <summary>One Azure Speech Voice Live session, for the lifetime of a single call.
///
/// Voice Live speaks the OpenAI Realtime event protocol with Azure's audio processing added, so
/// this session is the OpenAI one's shape almost line for line — explicit cancel, a reply asked
/// for after tool results, the same tool and usage mapping. What differs is configuration: an
/// Azure voice, Azure speech recognition for the transcript, Azure noise suppression and
/// server-side echo cancellation. Built on Microsoft's Azure.AI.VoiceLive SDK.</summary>
public sealed class VoiceLiveRealtimeSession : IRealtimeSession
{
    private readonly VoiceLiveOptions _options;
    private readonly VoiceLiveCallChoice _choice;
    private readonly ILogger<VoiceLiveRealtimeSession> _logger;

    // Inbound audio and tool results are sent from two loops at once, and the socket takes one
    // send at a time — the same reason, and the same lock, as the OpenAI session.
    private readonly SemaphoreSlim _sendLock = new(1, 1);
    private VoiceLiveSession? _session;

    public VoiceLiveRealtimeSession(
        IOptions<VoiceLiveOptions> options, VoiceLiveCallChoice choice, ILogger<VoiceLiveRealtimeSession> logger)
    {
        _options = options.Value;
        _choice = choice;
        _logger = logger;
    }

    /// <summary>"openai": the model is gpt-realtime, so it reads the instructions written for
    /// gpt-realtime. The file is chosen by what mishears and misspeaks, which is the model.</summary>
    public string ProviderKey => "openai";

    /// <summary>Prefixed, so a Voice Live call is priced on Voice Live's rate card and never on
    /// OpenAI's for the model of the same name.</summary>
    public string Model { get; private set; } = string.Empty;

    public bool SupportsExplicitCancel => true;

    /// <summary>As OpenAI: a tool result is added to the conversation and a reply is asked for
    /// separately.</summary>
    public bool ContinuesTurnAfterToolResult => false;

    public async Task ConnectAsync(
        string instructions, IList<AITool> tools, string? modelOverride, bool transcribeCaller,
        CancellationToken cancellationToken)
    {
        var model = string.IsNullOrWhiteSpace(modelOverride) ? _options.Model : modelOverride;
        Model = $"voicelive/{model}";

        var voice = _choice.Voice ?? _options.Voice;
        var rate = _choice.Rate ?? _options.Rate;

        var client = new VoiceLiveClient(new Uri(_options.Endpoint), new AzureKeyCredential(_options.ApiKey));
        _session = await client.StartSessionAsync(model, cancellationToken);

        var sessionOptions = new VoiceLiveSessionOptions
        {
            Instructions = instructions,
            Voice = new AzureStandardVoice(voice)
            {
                Rate = rate.ToString("0.##", System.Globalization.CultureInfo.InvariantCulture),
            },
            Temperature = _options.Temperature,

            // The browser captures at 24 kHz, as for the other two pipelines.
            InputAudioSamplingRate = 24000,
            InputAudioFormat = InputAudioFormat.Pcm16,
            OutputAudioFormat = OutputAudioFormat.Pcm16,

            // The two things the OpenAI session could only approximate. Callers are on
            // speakerphones and laptops, so the microphone hears the room and Lamiya's own voice
            // coming back; Azure removes both on the server before the model hears anything.
            InputAudioNoiseReduction = new AudioNoiseReduction(AudioNoiseReductionType.AzureDeepNoiseSuppression),
            InputAudioEchoCancellation = new AudioEchoCancellation(),

            // Always on, whatever the module asks: on a gpt-realtime model the caller's turns
            // pinned as Azerbaijani text are what keep it answering in Azerbaijani — see the
            // OpenAI session. Azure speech recognition rather than whisper, and pinned to az-AZ.
            InputAudioTranscription = new AudioInputTranscriptionOptions(AudioInputTranscriptionOptionsModel.AzureSpeech)
            {
                Language = _options.TranscriptionLanguage,
            },

            // ⚠ Azure's semantic turn detection, not plain server VAD: Voice Live refuses
            // azure-speech transcription with anything else ("turn_detection must be of type
            // AzureSemanticVAD or AzureMultilingualSemanticVAD") and the session never starts.
            // Multilingual, because the callers speak Azerbaijani. The OpenAI session's numbers,
            // for the same reason: a false "the caller is speaking" kills the reply in flight,
            // which costs more than a slightly late turn end.
            TurnDetection = new AzureSemanticVadTurnDetectionMultilingual
            {
                Threshold = 0.6f,
                PrefixPadding = TimeSpan.FromMilliseconds(300),
                SilenceDuration = TimeSpan.FromMilliseconds(700),
            },

            ToolChoice = ToolChoiceLiteral.Auto,
            MaxResponseOutputTokens = new MaxResponseOutputTokensOption(1200),
        };

        sessionOptions.Modalities.Add(InteractionModality.Text);
        sessionOptions.Modalities.Add(InteractionModality.Audio);

        foreach (var function in tools.OfType<AIFunction>())
        {
            sessionOptions.Tools.Add(new VoiceLiveFunctionDefinition(function.Name)
            {
                Description = function.Description,
                Parameters = BinaryData.FromString(function.JsonSchema.GetRawText()),
            });
        }

        await Session.ConfigureSessionAsync(sessionOptions, cancellationToken);
        _logger.LogInformation(
            "Voice Live session connected ({Model}, voice {Voice}, rate {Rate}).", model, voice, rate);
    }

    public async Task SendAudioChunkAsync(ReadOnlyMemory<byte> pcm16Chunk, CancellationToken cancellationToken)
    {
        await _sendLock.WaitAsync(cancellationToken);
        try
        {
            await Session.SendInputAudioAsync(pcm16Chunk.ToArray(), cancellationToken);
        }
        finally
        {
            _sendLock.Release();
        }
    }

    public async IAsyncEnumerable<RealtimeEvent> ReceiveEventsAsync(
        [EnumeratorCancellation] CancellationToken cancellationToken)
    {
        await foreach (var update in Session.GetUpdatesAsync(cancellationToken))
        {
            var translated = Translate(update);
            if (translated is not null)
            {
                yield return translated;
            }
        }
    }

    private static RealtimeEvent? Translate(SessionUpdate update) => update switch
    {
        SessionUpdateResponseCreated
            => new RealtimeEvent.ResponseStarted(),

        SessionUpdateConversationItemInputAudioTranscriptionCompleted transcription
            => new RealtimeEvent.CallerTranscript(transcription.Transcript?.Trim()),

        SessionUpdateConversationItemInputAudioTranscriptionFailed failure
            => new RealtimeEvent.CallerTranscriptFailed(failure.Error?.Message),

        // What Lamiya said. The OpenAI session never had this; Voice Live reports it, and a call
        // with both halves of the conversation in the log is the one that can be debugged.
        SessionUpdateResponseAudioTranscriptDone said
            => new RealtimeEvent.AgentTranscript(said.Transcript?.Trim()),

        SessionUpdateResponseAudioDelta delta
            => new RealtimeEvent.AudioOut(delta.Delta.ToArray()),

        SessionUpdateResponseFunctionCallArgumentsDone call
            => new RealtimeEvent.ToolCallRequested(call.CallId, call.Name, call.Arguments),

        SessionUpdateResponseDone done
            => new RealtimeEvent.ResponseFinished(
                ToOutcome(done.Response?.Status),
                Reason(done.Response?.StatusDetails),
                done.Response?.StatusDetails is ResponseFailedDetails failed ? failed.Error?.ToString() : null,
                VoiceLiveUsageTranslator.ToTokenUsage(done.Response?.Usage)),

        SessionUpdateInputAudioBufferSpeechStarted
            => new RealtimeEvent.CallerSpeechStarted(),

        SessionUpdateInputAudioBufferSpeechStopped
            => new RealtimeEvent.CallerSpeechStopped(),

        SessionUpdateError error
            => new RealtimeEvent.SessionError(error.Error?.Code, error.Error?.Message),

        _ => null,
    };

    private static RealtimeResponseOutcome ToOutcome(SessionResponseStatus? status)
    {
        if (status == SessionResponseStatus.Completed) return RealtimeResponseOutcome.Completed;
        if (status == SessionResponseStatus.Cancelled) return RealtimeResponseOutcome.Cancelled;
        if (status == SessionResponseStatus.Failed) return RealtimeResponseOutcome.Failed;
        return RealtimeResponseOutcome.Incomplete;
    }

    /// <summary>In OpenAI's words — "turn_detected", "client_cancelled" — because the
    /// orchestrator logs it and a reason means the same thing whichever service gave it.</summary>
    private static string? Reason(ResponseStatusDetails? details) => details switch
    {
        ResponseCancelledDetails cancelled => cancelled.Reason.ToString(),
        ResponseIncompleteDetails incomplete => incomplete.Reason.ToString(),
        _ => null,
    };

    public async Task StartResponseAsync(string? instructions, CancellationToken cancellationToken)
    {
        await _sendLock.WaitAsync(cancellationToken);
        try
        {
            if (instructions is null)
            {
                await Session.StartResponseAsync(cancellationToken);
                return;
            }

            // This one turn under these instructions instead of the session's, tools off — the
            // few turns whose wording is not the model's to choose. See the OpenAI session.
            await Session.StartResponseAsync(
                new VoiceLiveSessionOptions
                {
                    Instructions = instructions,
                    ToolChoice = ToolChoiceLiteral.None,
                },
                cancellationToken);
        }
        finally
        {
            _sendLock.Release();
        }
    }

    public async Task CancelResponseAsync(CancellationToken cancellationToken)
    {
        await _sendLock.WaitAsync(cancellationToken);
        try
        {
            await Session.CancelResponseAsync(cancellationToken);
        }
        finally
        {
            _sendLock.Release();
        }
    }

    public async Task AddFunctionOutputAsync(string callId, string output, CancellationToken cancellationToken)
    {
        await _sendLock.WaitAsync(cancellationToken);
        try
        {
            await Session.AddItemAsync(new FunctionCallOutputItem(callId, output), cancellationToken);
        }
        finally
        {
            _sendLock.Release();
        }
    }

    private VoiceLiveSession Session => _session ?? throw new InvalidOperationException("ConnectAsync must be called before using the session.");

    public async ValueTask DisposeAsync()
    {
        if (_session is not null)
        {
            await _session.DisposeAsync();
        }

        _sendLock.Dispose();
    }
}
