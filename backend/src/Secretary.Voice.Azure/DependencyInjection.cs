using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Secretary.Domain.Enums;
using Secretary.Voice.Abstractions;

namespace Secretary.Voice.Azure;

public static class AzureVoiceServiceCollectionExtensions
{
    public static IServiceCollection AddAzureVoiceLive(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<VoiceLiveOptions>(configuration.GetSection(VoiceLiveOptions.SectionName));

        // Transient: a fresh session per live call, never reused across calls.
        services.AddTransient<VoiceLiveRealtimeSession>();

        // Per request: the live-call endpoint writes the caller's choice, the session reads it.
        services.AddScoped<VoiceLiveCallChoice>();

        // Scoped, like the other providers' factories: the session depends on the request-scoped
        // toolset.
        services.AddScoped<IRealtimeSessionFactory, VoiceLiveSessionFactory>();

        return services;
    }
}

public sealed class VoiceLiveSessionFactory : IRealtimeSessionFactory
{
    private readonly IServiceProvider _services;

    public VoiceLiveSessionFactory(IServiceProvider services) => _services = services;

    public bool CanServe(CallPipeline pipeline) => pipeline == CallPipeline.AzureVoiceLive;

    public IRealtimeSession Create() => _services.GetRequiredService<VoiceLiveRealtimeSession>();
}
