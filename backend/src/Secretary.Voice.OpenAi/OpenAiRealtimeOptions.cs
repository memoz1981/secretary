namespace Secretary.Voice.OpenAi;

public sealed class OpenAiRealtimeOptions
{
    /// <summary>Unchanged from before the provider split, so existing user-secrets and
    /// appsettings keep working.</summary>
    public const string SectionName = "OpenAiRealtime";

    public string ApiKey { get; set; } = string.Empty;

    /// <summary>Verify this is still current before deploying — realtime model names have
    /// changed repeatedly. gpt-realtime-2.1 was current (GPT-5-class reasoning, needed for
    /// the tool-calling/booking logic in a live call) as of when this was built.</summary>
    public string Model { get; set; } = "gpt-realtime-2.1";

    /// <summary>PCM16 — the format the browser's Call page captures and plays, no telephony
    /// codec involved since there's no phone line here.</summary>
    public string AudioFormat { get; set; } = "pcm16";

    /// <summary>OpenAI's recommended sample rate for Realtime API PCM16 audio.</summary>
    public int SampleRateHz { get; set; } = 24000;
}

/// <summary>What the caller chose on the Call page for this one call: the speaking speed, already
/// clamped by the live-call endpoint. Scoped to the request; empty means OpenAI's own 1.0.</summary>
public sealed class OpenAiCallChoice
{
    public double? Rate { get; set; }
}
