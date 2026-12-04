using Secretary.Application.Abstractions.Persistence;
using Secretary.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Secretary.Infrastructure.Persistence.Repositories;

internal sealed class ContactRequestRepository : IContactRequestRepository
{
    private readonly AppDbContext _db;

    public ContactRequestRepository(AppDbContext db) => _db = db;

    public async Task<ContactRequest?> GetByIdAsync(int id, CancellationToken cancellationToken)
        => await _db.ContactRequests.Include(r => r.Notes).FirstOrDefaultAsync(r => r.Id == id, cancellationToken);

    public async Task<IReadOnlyList<ContactRequest>> GetAllAsync(CancellationToken cancellationToken)
        => await _db.ContactRequests.ToListAsync(cancellationToken);

    public async Task AddAsync(ContactRequest entity, CancellationToken cancellationToken)
        => await _db.ContactRequests.AddAsync(entity, cancellationToken);

    public void Update(ContactRequest entity) => _db.ContactRequests.Update(entity);

    public void Remove(ContactRequest entity) => _db.ContactRequests.Remove(entity);

    public async Task<IReadOnlyList<ContactRequest>> ListAsync(CancellationToken cancellationToken)
        => await _db.ContactRequests
            .Include(r => r.Notes)
            .AsSplitQuery()
            .OrderByDescending(r => r.CreatedAt)
            .ThenByDescending(r => r.Id)
            .ToListAsync(cancellationToken);
}
