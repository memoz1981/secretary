using Secretary.Application.Abstractions.Persistence;
using Secretary.Application.Dtos;
using Secretary.Domain.Entities;
using Secretary.Domain.Exceptions;
using NodaTime;

namespace Secretary.Application.Services;

/// <summary>Requests from the landing page: anyone can send one, only the platform admin reads
/// them.</summary>
public sealed class ContactRequestService
{
    private readonly IUnitOfWork _uow;
    private readonly IClock _clock;

    public ContactRequestService(IUnitOfWork uow, IClock clock)
    {
        _uow = uow;
        _clock = clock;
    }

    /// <summary>Saves the request. Returns false, having saved nothing, when the honeypot was
    /// filled in — the caller answers the same either way.</summary>
    public async Task<bool> SubmitAsync(SubmitContactRequest request, CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(request.Website))
        {
            return false;
        }

        var entity = ContactRequest.Create(request.Email, request.Phone, _clock.GetCurrentInstant());

        await _uow.ContactRequests.AddAsync(entity, cancellationToken);
        await _uow.SaveChangesAsync(cancellationToken);
        return true;
    }

    public async Task<IReadOnlyList<ContactRequestResponse>> ListAsync(CancellationToken cancellationToken)
        => (await _uow.ContactRequests.ListAsync(cancellationToken)).Select(ToResponse).ToList();

    /// <summary>Adds the note and sets the status, which may be the one it already has.</summary>
    public async Task<ContactRequestResponse> UpdateStatusAsync(
        int id, LeadStatus status, string note, CancellationToken cancellationToken)
    {
        var entity = await _uow.ContactRequests.GetByIdAsync(id, cancellationToken)
            ?? throw new NotFoundException(nameof(ContactRequest), id);

        entity.UpdateStatus(status, note, _clock.GetCurrentInstant());

        await _uow.SaveChangesAsync(cancellationToken);
        return ToResponse(entity);
    }

    private static ContactRequestResponse ToResponse(ContactRequest r) => new(
        r.Id, r.Phone, r.Email, r.CreatedAt, r.LeadStatus,
        r.Notes.OrderBy(n => n.CreatedAt).ThenBy(n => n.Id)
            .Select(n => new ContactRequestNoteResponse(n.Id, n.NewStatus, n.Text, n.CreatedAt))
            .ToList());
}
