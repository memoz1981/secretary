using Secretary.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Secretary.Infrastructure.Persistence.Configurations;

public sealed class ContactRequestConfiguration : IEntityTypeConfiguration<ContactRequest>
{
    public void Configure(EntityTypeBuilder<ContactRequest> builder)
    {
        builder.ConfigureBaseEntity();

        builder.Property(r => r.Phone).HasMaxLength(ContactRequest.PhoneMaxLength);
        builder.Property(r => r.Email).HasMaxLength(ContactRequest.EmailMaxLength);

        builder.Property(r => r.LeadStatus).HasConversion<int>();

        // The admin list is newest first.
        builder.HasIndex(r => r.CreatedAt);

        builder.HasMany(r => r.Notes).WithOne().HasForeignKey(n => n.ContactRequestId)
            .OnDelete(DeleteBehavior.Cascade);
        builder.Navigation(r => r.Notes).UsePropertyAccessMode(PropertyAccessMode.Field);
    }
}

public sealed class ContactRequestNoteConfiguration : IEntityTypeConfiguration<ContactRequestNote>
{
    public void Configure(EntityTypeBuilder<ContactRequestNote> builder)
    {
        builder.ToTable("ContactRequestNotes");
        builder.ConfigureBaseEntity();
        builder.Property(n => n.Text).HasMaxLength(ContactRequestNote.TextMaxLength).IsRequired();
        builder.Property(n => n.NewStatus).HasConversion<int>();
    }
}
