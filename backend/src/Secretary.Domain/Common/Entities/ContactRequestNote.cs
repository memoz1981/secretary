using Secretary.Domain.Abstractions;
using NodaTime;

namespace Secretary.Domain.Entities;

/// <summary>Where a demo request stands. Not <see cref="BaseEntity.Status"/>, which is the
/// Active/Inactive flag every entity has.</summary>
public enum LeadStatus
{
    Open = 1,
    InProgress = 2,
    Closed = 3,
}

/// <summary>One entry in a demo request's history: what the admin wrote, the status they left it
/// in, and when. The notes are the lead's story (who was called, what they said, why it came
/// back), so they are never edited or deleted.</summary>
public sealed class ContactRequestNote : BaseEntity
{
    public const int TextMaxLength = 2000;

    public int ContactRequestId { get; private set; }

    public string Text { get; private set; }

    /// <summary>The request's status after this note: the same as before when the note only
    /// records a conversation.</summary>
    public LeadStatus NewStatus { get; private set; }

    private ContactRequestNote() => Text = string.Empty;

    internal static ContactRequestNote Create(LeadStatus newStatus, string text, Instant now)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            throw new ArgumentException("A note is required.", nameof(text));
        }

        var trimmed = text.Trim();
        if (trimmed.Length > TextMaxLength)
        {
            throw new ArgumentException($"A note is at most {TextMaxLength} characters.", nameof(text));
        }

        var note = new ContactRequestNote { NewStatus = newStatus, Text = trimmed };
        note.InitBase(now);
        return note;
    }
}
