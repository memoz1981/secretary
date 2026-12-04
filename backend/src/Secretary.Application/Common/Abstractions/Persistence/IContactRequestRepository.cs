using Secretary.Domain.Entities;

namespace Secretary.Application.Abstractions.Persistence;

/// <summary>Requests from the landing page. Platform-level: no tenant, no query filter.</summary>
public interface IContactRequestRepository : IRepository<ContactRequest>
{
    /// <summary>Newest first.</summary>
    Task<IReadOnlyList<ContactRequest>> ListAsync(CancellationToken cancellationToken);
}
