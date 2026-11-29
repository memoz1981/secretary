using Secretary.Application.Pricing;

namespace Secretary.Api.Startup;

/// <summary>Refuses to start the API when the realtime model in use has no rate card.
///
/// This is the one safeguard behind the cost-tracking requirement in backend/README.md. The
/// failure it prevents is quiet and permanent: an unpriced model records every call it serves
/// as costing $0.00, and because a call's price is written once and never recalculated, no
/// later fix recovers the real figures. A startup crash with a clear message is the cheapest
/// possible version of that discovery.</summary>
public static class ModelPricingGuard
{
    public static void EnsureConfiguredModelIsPriced(IConfiguration configuration)
    {
        var pricing = configuration.GetSection(ModelPricingOptions.SectionName).Get<ModelPricingOptions>();

        // Realtime speech-to-speech bills exactly one model per call, and each provider brings
        // its own. Both are checked, because an unpriced one records every call it serves as
        // free — and the whole point of running two is comparing what they cost.
        Require(pricing, configuration.GetSection("OpenAiRealtime")["Model"], "OpenAI realtime model");

        // Both Gemini backends, since either can be switched on by a flag. These read the old
        // flat GeminiLive:Model until the AI Studio / Vertex split, and checked nothing after it.
        Require(pricing, configuration.GetSection("GeminiLive:AiStudio")["Model"], "Gemini Live (AI Studio) model");
        Require(pricing, configuration.GetSection("GeminiLive:Vertex")["Model"], "Gemini Live (Vertex) model");

        // Recorded under a prefix — see VoiceLiveRealtimeSession.Model.
        var voiceLiveModel = configuration.GetSection("VoiceLive")["Model"];
        Require(pricing, string.IsNullOrWhiteSpace(voiceLiveModel) ? null : $"voicelive/{voiceLiveModel}", "Voice Live model");
    }

    private static void Require(ModelPricingOptions? pricing, string? model, string description)
    {
        if (string.IsNullOrWhiteSpace(model))
        {
            // Not configured at all — nothing will bill anything under this name.
            return;
        }

        if (pricing is not null && pricing.Models.ContainsKey(model))
        {
            return;
        }

        throw new InvalidOperationException(
            $"No token rates configured for {description} '{model}'. Add a "
            + $"\"{ModelPricingOptions.SectionName}:Models:{model}\" entry (see appsettings.json) with the "
            + "provider's current per-million-token prices, otherwise every call it serves would be "
            + "recorded as costing nothing. See backend/README.md, \"What a call costs\".");
    }
}
