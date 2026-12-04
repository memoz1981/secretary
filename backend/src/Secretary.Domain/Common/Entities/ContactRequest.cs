using Secretary.Domain.Abstractions;
using Secretary.Domain.ValueObjects;
using NodaTime;

namespace Secretary.Domain.Entities;

/// <summary>A demo request from the form at the top of the public landing page.
///
/// Two boxes on the form, an email address and a phone number. The visitor may fill in either or
/// both, but not neither. Each is stored in its own column.
///
/// Platform-level, not tenant data: whoever sends one is not a tenant yet, and the only person
/// who reads them is the platform admin. So there is no TenantId and no query filter, and the
/// row lives in the default schema beside Tenants.
///
/// A request is Open when it arrives, In progress while somebody is talking to the lead, and
/// Closed when there is nothing more to do. Every update carries a note (who was called, what
/// they said, why it came back), kept in <see cref="Notes"/> oldest first. The status may stay
/// the same: a note can just record another conversation.</summary>
public sealed class ContactRequest : BaseEntity
{
    public const int EmailMaxLength = 200;
    public const int PhoneMaxLength = 32;

    /// <summary>Normalised the same way as every other number we store.</summary>
    public string? Phone { get; private set; }

    public string? Email { get; private set; }

    public LeadStatus LeadStatus { get; private set; }

    private readonly List<ContactRequestNote> _notes = [];

    public IReadOnlyList<ContactRequestNote> Notes => _notes;

    private ContactRequest()
    {
    }

    public static ContactRequest Create(string? email, string? phone, Instant now)
    {
        var trimmedEmail = string.IsNullOrWhiteSpace(email) ? null : email.Trim();
        var normalisedPhone = string.IsNullOrWhiteSpace(phone) ? null : PhoneNumberNormalizer.Normalize(phone);

        if (trimmedEmail is null && normalisedPhone is null)
        {
            throw new ArgumentException("A contact request needs an email address or a phone number.");
        }

        var request = new ContactRequest { Email = trimmedEmail, Phone = normalisedPhone, LeadStatus = LeadStatus.Open };
        request.InitBase(now);
        return request;
    }

    public void UpdateStatus(LeadStatus status, string note, Instant now)
    {
        if (!Enum.IsDefined(status))
        {
            throw new ArgumentOutOfRangeException(nameof(status), status, "Unknown lead status.");
        }

        _notes.Add(ContactRequestNote.Create(status, note, now));
        LeadStatus = status;
        Touch(now);
    }
}
