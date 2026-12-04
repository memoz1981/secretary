using System.Net;
using Secretary.Api.RateLimiting;
using Microsoft.AspNetCore.Http;
using Shouldly;
using Xunit;

namespace Secretary.Api.Tests.RateLimiting;

/// <summary>Which address the contact form's limit is counted against.</summary>
public sealed class ContactRateLimitingTests
{
    private static HttpContext Context(string? forwardedFor, string remote = "10.0.0.1")
    {
        var context = new DefaultHttpContext();
        context.Connection.RemoteIpAddress = IPAddress.Parse(remote);
        if (forwardedFor is not null)
        {
            context.Request.Headers["X-Forwarded-For"] = forwardedFor;
        }

        return context;
    }

    [Fact]
    public void Without_a_proxy_the_connection_is_the_visitor()
        => ContactRateLimiting.ClientAddress(Context(null)).ShouldBe("10.0.0.1");

    [Fact]
    public void Behind_App_Service_the_port_is_dropped()
        => ContactRateLimiting.ClientAddress(Context("203.0.113.7:51234")).ShouldBe("203.0.113.7");

    /// <summary>A client can write anything in the header; App Service appends the real address
    /// last. Taking the first entry would let a bot pick a new identity per request.</summary>
    [Fact]
    public void Only_the_entry_the_platform_appended_counts()
        => ContactRateLimiting.ClientAddress(Context("1.1.1.1, 203.0.113.7:51234")).ShouldBe("203.0.113.7");

    [Fact]
    public void An_IPv6_address_keeps_its_colons()
        => ContactRateLimiting.ClientAddress(Context("2001:db8::1")).ShouldBe("2001:db8::1");

    [Fact]
    public void A_bracketed_IPv6_address_with_a_port_loses_only_the_port()
        => ContactRateLimiting.ClientAddress(Context("[2001:db8::1]:443")).ShouldBe("2001:db8::1");
}
