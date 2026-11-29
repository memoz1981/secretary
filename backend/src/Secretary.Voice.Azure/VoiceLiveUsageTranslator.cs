using Azure.AI.VoiceLive;
using Secretary.Domain.ValueObjects;

namespace Secretary.Voice.Azure;

/// <summary>Turns one Voice Live response's usage into the neutral TokenUsage. The same shape as
/// OpenAI's — text and audio split, with cached tokens broken out — because the model underneath
/// is the same.</summary>
public static class VoiceLiveUsageTranslator
{
    public static TokenUsage? ToTokenUsage(ResponseTokenStatistics? usage)
    {
        if (usage is null)
        {
            return null;
        }

        var input = usage.InputTokenDetails;
        var cached = input?.CachedTokensDetails;

        // No breakdown at all: the headline count goes to text, the cheaper modality, so an
        // unknown mix understates rather than inflates — the same rule as the OpenAI translator.
        var inputTextTokens = input is null ? usage.InputTokens : input.TextTokens;

        return TokenUsage.FromProviderTotals(
            inputTextTokens: inputTextTokens,
            cachedInputTextTokens: cached?.TextTokens ?? input?.CachedTokens ?? 0,
            inputAudioTokens: input?.AudioTokens ?? 0,
            cachedInputAudioTokens: cached?.AudioTokens ?? 0,
            outputTextTokens: usage.OutputTokenDetails?.TextTokens ?? 0,
            outputAudioTokens: usage.OutputTokenDetails?.AudioTokens ?? 0);
    }
}
