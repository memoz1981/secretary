using Secretary.Application.Abstractions.Persistence;
using Secretary.Application.Dtos;
using Secretary.Application.Services;
using Secretary.Application.Validation;
using Secretary.Domain.Entities;
using Secretary.Domain.Exceptions;
using Moq;
using NodaTime;
using NodaTime.Testing;
using Shouldly;
using Xunit;

namespace Secretary.Application.Tests;

public sealed class ContactRequestServiceTests
{
    private static readonly Instant Now = Instant.FromUtc(2026, 12, 1, 9, 0);

    private readonly Mock<IContactRequestRepository> _repository = new();
    private readonly Mock<IUnitOfWork> _uow = new();
    private readonly ContactRequestService _service;

    public ContactRequestServiceTests()
    {
        _uow.SetupGet(u => u.ContactRequests).Returns(_repository.Object);
        _service = new ContactRequestService(_uow.Object, new FakeClock(Now));
    }

    private static SubmitContactRequest Request(string? website = null) => new(null, "+994 50 1112233", website);

    [Fact]
    public async Task A_real_request_is_saved()
    {
        (await _service.SubmitAsync(Request(), default)).ShouldBeTrue();

        _repository.Verify(r => r.AddAsync(
            It.Is<ContactRequest>(c => c.Phone == "+994501112233"),
            It.IsAny<CancellationToken>()), Times.Once);
        _uow.Verify(u => u.SaveChangesAsync(It.IsAny<CancellationToken>()), Times.Once);
    }

    /// <summary>The hidden field is filled in only by bots. Nothing is written.</summary>
    [Fact]
    public async Task A_filled_honeypot_is_dropped_without_saving()
    {
        (await _service.SubmitAsync(Request(website: "http://spam.example"), default)).ShouldBeFalse();

        _repository.Verify(r => r.AddAsync(It.IsAny<ContactRequest>(), It.IsAny<CancellationToken>()), Times.Never);
        _uow.Verify(u => u.SaveChangesAsync(It.IsAny<CancellationToken>()), Times.Never);
    }

    [Fact]
    public async Task Updating_the_status_keeps_every_note()
    {
        var entity = ContactRequest.Create(null, "0501112233", Now);
        _repository.Setup(r => r.GetByIdAsync(7, It.IsAny<CancellationToken>())).ReturnsAsync(entity);

        var first = await _service.UpdateStatusAsync(7, LeadStatus.InProgress, "Called, demo on Friday", default);
        first.Status.ShouldBe(LeadStatus.InProgress);
        first.Notes.Single().Text.ShouldBe("Called, demo on Friday");

        var second = await _service.UpdateStatusAsync(7, LeadStatus.Closed, "Signed up", default);
        second.Status.ShouldBe(LeadStatus.Closed);
        second.Notes.Select(n => n.Status).ShouldBe([LeadStatus.InProgress, LeadStatus.Closed]);
        _uow.Verify(u => u.SaveChangesAsync(It.IsAny<CancellationToken>()), Times.Exactly(2));
    }

    [Fact]
    public async Task An_unknown_request_is_not_found()
        => await Should.ThrowAsync<NotFoundException>(() => _service.UpdateStatusAsync(99, LeadStatus.Closed, "note", default));
}

public sealed class SubmitContactRequestValidatorTests
{
    private readonly SubmitContactRequestValidator _validator = new();

    private bool Accepts(string? email, string? phone) => _validator.Validate(new SubmitContactRequest(email, phone, null)).IsValid;

    [Theory]
    [InlineData("mehdi@example.com", null)]
    [InlineData("  info@salon.az ", "")]
    [InlineData(null, "+994 55 2505832")]
    [InlineData("", "+90 532 1234567")]
    [InlineData("mehdi@example.com", "+994 50 1112233")]
    public void An_email_a_phone_or_both_are_accepted(string? email, string? phone)
        => Accepts(email, phone).ShouldBeTrue();

    [Theory]
    [InlineData(null, null)]
    [InlineData("  ", " ")]
    [InlineData("mehdi@", null)]
    [InlineData("@example.com", null)]
    [InlineData("mehdi@example", null)]
    [InlineData("me hdi@example.com", null)]
    [InlineData("a@b@example.com", null)]
    [InlineData("a@example..com", null)]
    [InlineData(null, "0552505832")]
    [InlineData(null, "+994 55 250583")]
    [InlineData(null, "+994 55 25058321")]
    [InlineData(null, "+1 23")]
    [InlineData(null, "+90 5321234567890123")]
    [InlineData(null, "+994 55 call me")]
    [InlineData("mehdi@example.com", "+994 55 250")]
    public void Anything_else_is_refused(string? email, string? phone)
        => Accepts(email, phone).ShouldBeFalse();

    [Fact]
    public void An_email_longer_than_the_column_is_refused()
        => Accepts(new string('a', ContactRequest.EmailMaxLength) + "@example.com", null).ShouldBeFalse();
}

public sealed class UpdateContactRequestStatusRequestValidatorTests
{
    private readonly UpdateContactRequestStatusRequestValidator _validator = new();

    private bool Accepts(LeadStatus status, string note)
        => _validator.Validate(new UpdateContactRequestStatusRequest(status, note)).IsValid;

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    public void A_missing_note_is_refused(string note)
        => Accepts(LeadStatus.Closed, note).ShouldBeFalse();

    [Fact]
    public void A_note_is_accepted()
        => Accepts(LeadStatus.InProgress, "Wants a callback").ShouldBeTrue();

    [Fact]
    public void An_unknown_status_is_refused()
        => Accepts((LeadStatus)9, "note").ShouldBeFalse();

    [Fact]
    public void An_over_long_note_is_refused()
        => Accepts(LeadStatus.Open, new string('a', ContactRequestNote.TextMaxLength + 1)).ShouldBeFalse();
}
