using Secretary.Domain.Entities;
using NodaTime;
using Shouldly;
using Xunit;

namespace Secretary.Domain.Tests.Entities;

public sealed class ContactRequestTests
{
    private static readonly Instant Now = Instant.FromUtc(2026, 12, 1, 9, 0);

    [Fact]
    public void A_phone_alone_is_stored_normalised()
    {
        var request = ContactRequest.Create(null, "+994 55 2505832", Now);

        request.Phone.ShouldBe("+994552505832");
        request.Email.ShouldBeNull();
        request.CreatedAt.ShouldBe(Now);
        request.LeadStatus.ShouldBe(LeadStatus.Open);
    }

    [Fact]
    public void An_email_alone_is_stored_trimmed()
    {
        var request = ContactRequest.Create("  mehdi@example.com ", "  ", Now);

        request.Email.ShouldBe("mehdi@example.com");
        request.Phone.ShouldBeNull();
    }

    [Fact]
    public void Both_are_kept()
    {
        var request = ContactRequest.Create("mehdi@example.com", "+994 50 1112233", Now);

        request.Email.ShouldBe("mehdi@example.com");
        request.Phone.ShouldBe("+994501112233");
    }

    [Fact]
    public void Neither_is_refused()
        => Should.Throw<ArgumentException>(() => ContactRequest.Create(" ", null, Now));

    [Fact]
    public void Each_update_sets_the_status_and_keeps_a_note()
    {
        var request = ContactRequest.Create(null, "0501112233", Now);

        request.UpdateStatus(LeadStatus.InProgress, "Called, demo on Friday", Now.Plus(Duration.FromHours(1)));
        request.UpdateStatus(LeadStatus.InProgress, "  Moved to Monday  ", Now.Plus(Duration.FromHours(2)));
        request.UpdateStatus(LeadStatus.Closed, "Signed up", Now.Plus(Duration.FromHours(3)));

        request.LeadStatus.ShouldBe(LeadStatus.Closed);
        request.UpdatedAt.ShouldBe(Now.Plus(Duration.FromHours(3)));
        request.Notes.Select(n => n.NewStatus).ShouldBe([LeadStatus.InProgress, LeadStatus.InProgress, LeadStatus.Closed]);
        request.Notes[1].Text.ShouldBe("Moved to Monday");
        request.Notes[1].CreatedAt.ShouldBe(Now.Plus(Duration.FromHours(2)));
    }

    [Fact]
    public void A_closed_request_can_be_opened_again()
    {
        var request = ContactRequest.Create(null, "0501112233", Now);
        request.UpdateStatus(LeadStatus.Closed, "No answer three times", Now);

        request.UpdateStatus(LeadStatus.Open, "They called back", Now);

        request.LeadStatus.ShouldBe(LeadStatus.Open);
    }

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public void An_update_without_a_note_is_refused(string note)
    {
        var request = ContactRequest.Create(null, "0501112233", Now);

        Should.Throw<ArgumentException>(() => request.UpdateStatus(LeadStatus.Closed, note, Now));
        request.LeadStatus.ShouldBe(LeadStatus.Open);
        request.Notes.ShouldBeEmpty();
    }

    [Fact]
    public void A_note_longer_than_the_column_is_refused()
    {
        var request = ContactRequest.Create(null, "0501112233", Now);

        Should.Throw<ArgumentException>(() => request.UpdateStatus(
            LeadStatus.InProgress, new string('a', ContactRequestNote.TextMaxLength + 1), Now));
    }

    [Fact]
    public void An_unknown_status_is_refused()
    {
        var request = ContactRequest.Create(null, "0501112233", Now);

        Should.Throw<ArgumentOutOfRangeException>(() => request.UpdateStatus((LeadStatus)9, "note", Now));
    }
}
