namespace Secretary.Voice.Azure;

/// <summary>Azure Speech Voice Live, on a Microsoft Foundry resource.
///
/// The same gpt-realtime model as the OpenAI pipeline, with Azure's audio processing around it:
/// deep noise suppression, server-side echo cancellation, Azure speech recognition for the
/// transcript and an Azure neural voice for the reply. That processing, not a better model, is
/// what made Azerbaijani sound right in the Foundry playground.</summary>
public sealed class VoiceLiveOptions
{
    public const string SectionName = "VoiceLive";

    /// <summary>The Foundry resource's endpoint, e.g. https://&lt;resource&gt;.services.ai.azure.com/.
    /// Not secret, but per deployment.</summary>
    public string Endpoint { get; set; } = string.Empty;

    /// <summary>Secret: Keys and Endpoint on the Foundry resource.</summary>
    public string ApiKey { get; set; } = string.Empty;

    /// <summary>The generative model Voice Live runs. gpt-realtime hears the audio itself; a text
    /// model here would make Voice Live transcribe first, which is a different pipeline.</summary>
    public string Model { get; set; } = "gpt-realtime";

    /// <summary>An Azure voice. The Dragon HD voices are multilingual — the one tested in the
    /// playground speaks Azerbaijani although its name says en-US.</summary>
    public string Voice { get; set; } = "en-US-Andrew:DragonHDLatestNeural";

    /// <summary>For the caller's transcript, read by Azure speech recognition rather than the
    /// model. Pinned, because Azure does not auto-detect Azerbaijani.</summary>
    public string TranscriptionLanguage { get; set; } = "az-AZ";

    /// <summary>The voices the Call page may ask for. ⚠ An allowlist, checked on the server: a
    /// voice is a free-text name in the request, and the page is not the thing to trust with
    /// what Azure is asked to synthesise. ⚠ Configuration binding adds to these defaults rather
    /// than replacing them, so a voice is removed here, not in appsettings.</summary>
    public List<string> Voices { get; set; } =
    [
        "en-US-Emma:DragonHDLatestNeural",
        "az-AZ-BanuNeural",
        "en-US-Andrew:DragonHDLatestNeural",
        "en-US-Ava:DragonHDLatestNeural",
    ];

    /// <summary>Speaking rate, 1.0 normal. Azure accepts 0.5–1.5; the Call page can override it
    /// within that range.</summary>
    public double Rate { get; set; } = 1.0;

    /// <summary>The model's sampling temperature — what the Foundry playground was set to.</summary>
    public float Temperature { get; set; } = 0.8f;

    public const double MinRate = 0.5;
    public const double MaxRate = 1.5;
}

/// <summary>What the caller chose on the Call page for this one call, already checked against
/// <see cref="VoiceLiveOptions"/>. Scoped to the request: set by the live-call endpoint, read
/// when the session connects. Empty means the configured defaults.</summary>
public sealed class VoiceLiveCallChoice
{
    public string? Voice { get; set; }

    public double? Rate { get; set; }
}
