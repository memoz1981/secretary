using Secretary.Domain.Entities;
using NodaTime;

namespace Secretary.Application.Dtos;

/// <summary>What the landing page's demo form sends: an email address, a phone number, or both.
/// The form builds the phone from its country picker and number box, for example
/// "+994 552505832".
///
/// <see cref="Website"/> is a honeypot: the field is hidden from people, so only a bot fills it
/// in. A request that has it is answered exactly like a real one and then dropped. Telling the
/// bot it was caught would only teach it to leave the field alone.</summary>
public sealed record SubmitContactRequest(string? Email, string? Phone, string? Website);

/// <summary>Notes oldest first.</summary>
public sealed record ContactRequestResponse(
    int Id,
    string? Phone,
    string? Email,
    Instant CreatedAt,
    LeadStatus Status,
    IReadOnlyList<ContactRequestNoteResponse> Notes);

public sealed record ContactRequestNoteResponse(int Id, LeadStatus Status, string Text, Instant CreatedAt);

/// <summary>Every update takes a note. The status may be the one the request already has.</summary>
public sealed record UpdateContactRequestStatusRequest(LeadStatus Status, string Note);
