using System.Net;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.RateLimiting;

namespace Secretary.Api.RateLimiting;

/// <summary>The landing page's contact form is the one write anybody can make without signing
/// in, so it is the one a bot will find. Two limits:
///
///   per address — a person sends one request, maybe two after a typo; five an hour is plenty;
///   in total     — a backstop for a bot rotating addresses, so the table cannot be flooded
///                  faster than the admin can notice.
///
/// Together with the honeypot field (see SubmitContactRequest) that is enough for a form like
/// this. A captcha would stop more, and would also stop some of the people it is for.</summary>
public static class ContactRateLimiting
{
    public const string Policy = "contact";

    public const int PerAddressPerHour = 5;
    public const int TotalPerHour = 60;

    public static IServiceCollection AddContactRateLimiting(this IServiceCollection services)
        => services.AddRateLimiter(options =>
        {
            options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
            options.AddPolicy(Policy, context => RateLimitPartition.GetFixedWindowLimiter(
                ClientAddress(context),
                _ => Window(PerAddressPerHour)));

            // Only the contact endpoint is counted: every other request falls into one
            // partition with no limiter.
            options.GlobalLimiter = PartitionedRateLimiter.Create<HttpContext, string>(context =>
                context.GetEndpoint()?.Metadata.GetMetadata<EnableRateLimitingAttribute>()?.PolicyName == Policy
                    ? RateLimitPartition.GetFixedWindowLimiter("contact-total", _ => Window(TotalPerHour))
                    : RateLimitPartition.GetNoLimiter("unlimited"));
        });

    /// <summary>Who is asking. Behind Azure App Service the connection comes from its front end,
    /// which appends the visitor's address to X-Forwarded-For — so the last entry is the one the
    /// platform wrote, and the earlier ones are whatever the client claimed. With no header (local
    /// dev) the connection's own address is the visitor.</summary>
    public static string ClientAddress(HttpContext context)
    {
        var forwarded = context.Request.Headers["X-Forwarded-For"].ToString();
        if (!string.IsNullOrWhiteSpace(forwarded))
        {
            var last = forwarded.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries).LastOrDefault();
            if (last is not null)
            {
                return StripPort(last);
            }
        }

        return context.Connection.RemoteIpAddress?.ToString() ?? "unknown";
    }

    /// <summary>App Service writes "203.0.113.7:51234". An IPv6 address has colons of its own, so
    /// the port is only removed when what is left parses as an address.</summary>
    private static string StripPort(string value)
    {
        if (IPAddress.TryParse(value, out var plain))
        {
            return plain.ToString();
        }

        if (IPEndPoint.TryParse(value, out var endpoint))
        {
            return endpoint.Address.ToString();
        }

        return value;
    }

    private static FixedWindowRateLimiterOptions Window(int permits) => new()
    {
        PermitLimit = permits,
        Window = TimeSpan.FromHours(1),
        QueueLimit = 0,
    };
}
