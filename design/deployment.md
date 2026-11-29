# Deployment

sekretar.az runs on Azure. `azure-pipelines.yml` builds and tests every run, and deploys only from
`main`.

| Piece | Azure resource | Region |
|---|---|---|
| API | App Service `sekretar-prod` — Linux, B1, .NET 10 | Austria East |
| Database | Azure SQL `sql-sekretar-prod` / `secretary` — Basic | Austria East |
| Frontend | Static Web App `sekretar-web` — Free | East US 2 (served from the global edge) |
| Logs | Application Insights, created with the web app | Austria East |

All of it is in resource group `rg-sekretar-prod`. Austria East and East US 2 are where a new
Pay-As-You-Go subscription was allowed to create SQL and Static Web Apps; Germany West Central
and West Europe refused both.

## Configuration

Production settings live in the App Service's **Environment variables**, never in a file in the
publish output — `appsettings.Production.json` is excluded from publish for that reason. Names use
`__` for each level: `ConnectionStrings__Default`, `Jwt__SigningKey`, `OpenAiRealtime__ApiKey`,
`AgentProviders__OpenAi__ApiKey`, `GeminiLive__AiStudio__ApiKey`, `Cors__AllowedOrigins__0..n`.

The frontend's API address is not a runtime setting: Vite inlines `VITE_API_BASE_URL` at build
time, so it is `apiBaseUrl` in the pipeline and changing it means a new build.

## One-time setup in Azure DevOps

1. **Hosted build minutes.** A new organisation has none until Microsoft grants the free tier —
   request it at https://aka.ms/azpipelines-parallelism-request (a few business days).
2. **Service connection** `sekretar-azure`: Project settings → Service connections → New → Azure
   Resource Manager → Workload identity federation (automatic), scoped to `rg-sekretar-prod`.
3. **Secret variable** `SWA_DEPLOYMENT_TOKEN`: Static Web App → Overview → Manage deployment
   token, pasted into the pipeline's Variables with "Keep this value secret" ticked.
4. **Environment** `production` is created by the first deploying run. Approvals, if wanted, are
   added there, not in the YAML.
5. **Build validation** on `main`: Project settings → Repositories → Policies → `main` → Build
   validation → this pipeline. That is what makes a PR run the build; the YAML's trigger covers
   only `main`.

## Database changes

Each build publishes `sql/migrations.sql`, an idempotent script of every migration — safe to run
whatever the database already has. Applying it is manual for now, and the app does not migrate
itself on startup. Because a merge to `main` deploys straight away, a PR that adds a migration
has its script applied **before merging**: take `sql` from the PR's validation run, execute it in
SSMS against `secretary`, then complete the PR.

A new database has no accounts and the app creates none outside Development, so the first platform
admin is inserted by hand, with a password hashed the way `Pbkdf2PasswordHasher` does it.
