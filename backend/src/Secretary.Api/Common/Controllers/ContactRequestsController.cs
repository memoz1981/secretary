using Secretary.Api.RateLimiting;
using Secretary.Application.Dtos;
using Secretary.Application.Services;
using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace Secretary.Api.Controllers;

/// <summary>"Request a demo" from the landing page. Anyone may send one; only the platform admin
/// reads them.</summary>
[ApiController]
[Route("api/contact-requests")]
public sealed class ContactRequestsController : ControllerBase
{
    private readonly ContactRequestService _service;
    private readonly IValidator<SubmitContactRequest> _validator;
    private readonly IValidator<UpdateContactRequestStatusRequest> _statusValidator;

    public ContactRequestsController(
        ContactRequestService service,
        IValidator<SubmitContactRequest> validator,
        IValidator<UpdateContactRequestStatusRequest> statusValidator)
    {
        _service = service;
        _validator = validator;
        _statusValidator = statusValidator;
    }

    /// <summary>202 whether it was saved or caught by the honeypot — the answer must not tell a
    /// bot which one happened.</summary>
    [HttpPost]
    [AllowAnonymous]
    [EnableRateLimiting(ContactRateLimiting.Policy)]
    public async Task<IActionResult> Submit(SubmitContactRequest request, CancellationToken cancellationToken)
    {
        await _validator.ValidateAndThrowAsync(request, cancellationToken);
        await _service.SubmitAsync(request, cancellationToken);
        return Accepted();
    }

    [HttpGet]
    [Authorize(Roles = "PlatformAdmin")]
    public async Task<ActionResult<IReadOnlyList<ContactRequestResponse>>> List(CancellationToken cancellationToken)
        => Ok(await _service.ListAsync(cancellationToken));

    [HttpPut("{id:int}/status")]
    [Authorize(Roles = "PlatformAdmin")]
    public async Task<ActionResult<ContactRequestResponse>> UpdateStatus(
        [FromRoute] int id, UpdateContactRequestStatusRequest request, CancellationToken cancellationToken)
    {
        await _statusValidator.ValidateAndThrowAsync(request, cancellationToken);
        return Ok(await _service.UpdateStatusAsync(id, request.Status, request.Note, cancellationToken));
    }
}
