namespace Secretary.Agents;

/// <summary>The name the agent answers as on this call — the operator chosen on the Call page
/// (Nigar, Lamiya, Anar…). Scoped to the request: the live-call endpoint sets it, the
/// instructions and the call transcript read it.
///
/// A name only, never instructions: it is checked to be a short run of letters before it is
/// accepted, because it is pasted into the agent's instructions.</summary>
public sealed class CallAgentPersona
{
    public const string DefaultName = "Lamiya";

    public string Name { get; private set; } = DefaultName;

    /// <summary>Letters only (any alphabet, so Azerbaijani's ə, ı, ş… pass), 2–24 of them.</summary>
    public static bool IsValidName(string? name)
        => name is { Length: >= 2 and <= 24 } && name.All(char.IsLetter);

    /// <summary>False, and nothing changed, for a name that is not one.</summary>
    public bool TrySet(string? name)
    {
        if (!IsValidName(name))
        {
            return false;
        }

        Name = name!;
        return true;
    }
}
