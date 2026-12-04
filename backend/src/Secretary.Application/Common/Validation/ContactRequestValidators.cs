using Secretary.Application.Dtos;
using Secretary.Domain.Entities;
using FluentValidation;

namespace Secretary.Application.Validation;

/// <summary>The same rules the landing page checks before sending, so a request that gets past
/// the form also gets past here.</summary>
public sealed class SubmitContactRequestValidator : AbstractValidator<SubmitContactRequest>
{
    /// <summary>E.164 allows at most 15 digits, country code included. Fewer than 7 is not a
    /// phone number anywhere.</summary>
    private const int MinPhoneDigits = 7;
    private const int MaxPhoneDigits = 15;

    /// <summary>An Azerbaijani number is +994, a two-digit operator code and seven digits.</summary>
    private const string AzerbaijanCode = "994";
    private const int AzerbaijanDigits = 12;

    public SubmitContactRequestValidator()
    {
        RuleFor(x => x)
            .Must(x => !string.IsNullOrWhiteSpace(x.Email) || !string.IsNullOrWhiteSpace(x.Phone))
            .WithName("Contact")
            .WithMessage("Enter an email address or a phone number.");

        RuleFor(x => x.Email)
            .MaximumLength(ContactRequest.EmailMaxLength)
            .Must(e => BeAnEmail(e!.Trim())).WithMessage("Enter a valid email address.")
            .When(x => !string.IsNullOrWhiteSpace(x.Email));

        RuleFor(x => x.Phone)
            .MaximumLength(ContactRequest.PhoneMaxLength)
            .Must(p => BeAPhoneNumber(p!.Trim())).WithMessage("Enter a valid phone number.")
            .When(x => !string.IsNullOrWhiteSpace(x.Phone));
    }

    /// <summary>One '@', something before it, a dotted domain after it, no spaces. Loose on
    /// purpose: the admin reads it, and nothing sends mail to it.</summary>
    private static bool BeAnEmail(string value)
    {
        var parts = value.Split('@');
        return parts.Length == 2
            && parts[0].Length > 0
            && parts[1].Contains('.')
            && !parts[1].StartsWith('.')
            && !parts[1].EndsWith('.')
            && !parts[1].Contains("..")
            && !value.Any(char.IsWhiteSpace);
    }

    /// <summary>International form only: a leading '+', then digits and spaces. The form always
    /// sends the country code, so a number without one did not come from it.</summary>
    private static bool BeAPhoneNumber(string value)
    {
        if (!value.StartsWith('+') || value[1..].Any(c => !(char.IsDigit(c) || c == ' ')))
        {
            return false;
        }

        var digits = new string(value.Where(char.IsDigit).ToArray());
        if (digits.StartsWith(AzerbaijanCode, StringComparison.Ordinal))
        {
            return digits.Length == AzerbaijanDigits;
        }

        return digits.Length is >= MinPhoneDigits and <= MaxPhoneDigits;
    }
}

public sealed class UpdateContactRequestStatusRequestValidator : AbstractValidator<UpdateContactRequestStatusRequest>
{
    public UpdateContactRequestStatusRequestValidator()
    {
        RuleFor(x => x.Status).IsInEnum();

        RuleFor(x => x.Note)
            .Must(n => !string.IsNullOrWhiteSpace(n)).WithMessage("Write a note.")
            .Must(n => n is null || n.Trim().Length <= ContactRequestNote.TextMaxLength)
            .WithMessage($"A note is at most {ContactRequestNote.TextMaxLength} characters.");
    }
}
