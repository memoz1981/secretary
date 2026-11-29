# Deployment

sekretar.az runs on Azure, built and released by two pipelines kept apart on purpose:

| Pipeline | File | Runs | Does |
|---|---|---|---|
| `sekretar-build` | `pipelines/build.yml` | every PR (branch policy) and every push to `main` | build, test, and keep `api`, `web` and `sql` as artifacts |
| `sekretar-release` | `pipelines/release.yml` | **only by hand** | deploy one chosen build of `main`, as built |

A merge therefore ships nothing. Releasing is choosing a build and clicking Run; rolling back is
the same with an older build. Only builds of `main` can be released — the release checks.

| Piece | Azure resource | Region |
|---|---|---|
| API | App Service `sekretar-prod` — Linux, B1, .NET 10 | Austria East |
| Database | Azure SQL `sql-sekretar-prod` / `secretary` — Basic | Austria East |
| Frontend | Static Web App `sekretar-web` — Free | East US 2 (served from the global edge) |
| Logs | Application Insights, created with the web app | Austria East |
| DNS | DNS zone `sekretar.az` | global |

Addresses: the frontend at `https://sekretar.az` (and `www`), the API at `https://api.sekretar.az`,
both with free managed certificates. DNS for `sekretar.az` is the Azure DNS zone of that name —
the registrar, smarthost.az, points the domain at its four name servers. The default
`*.azurewebsites.net` and `*.azurestaticapps.net` addresses keep working beside them.

All of it is in resource group `rg-sekretar-prod`. Austria East and East US 2 are where a new
Pay-As-You-Go subscription was allowed to create SQL and Static Web Apps; Germany West Central
and West Europe refused both.

## Configuration

Production settings live in the App Service's **Environment variables**, never in a file in the
publish output — `appsettings.Production.json` is excluded from publish for that reason. Names use
`__` for each level: `ConnectionStrings__Default`, `Jwt__SigningKey`, `OpenAiRealtime__ApiKey`,
`AgentProviders__OpenAi__ApiKey`, `GeminiLive__AiStudio__ApiKey`, `Cors__AllowedOrigins__0..n`.

The frontend's API address is not a runtime setting: Vite inlines `VITE_API_BASE_URL` at build
time, so it is `apiBaseUrl` in `pipelines/build.yml` and changing it means a new build.

## One-time setup in Azure DevOps

1. **Hosted build minutes.** Granted with billing: Organization settings → Billing linked to the
   subscription gives private projects 1,800 free minutes a month on Microsoft-hosted agents.
2. **Service connection** `sekretar-azure`: Project settings → Service connections → New → Azure
   Resource Manager → Workload identity federation (automatic), scoped to `rg-sekretar-prod`.
3. **Both pipelines**, from Pipelines → New pipeline → Azure Repos Git → Existing YAML file, then
   renamed to exactly `sekretar-build` and `sekretar-release` — the release finds the build by that
   name.
4. **Secret variable** `SWA_DEPLOYMENT_TOKEN` on `sekretar-release`: Static Web App → Overview →
   Manage deployment token, pasted with "Keep this value secret" ticked.
5. **Environment** `production` is created by the first release. Approvals, if wanted, are added
   there, not in the YAML.
6. **Build validation** on `main`: Project settings → Repositories → Policies → `main` → Build
   validation → `sekretar-build`. That is what makes a PR run the build; the YAML's trigger covers
   only `main`.

## Database changes

Manual, by choice. Each build publishes `sql/migrations.sql`, an idempotent script of every
migration — safe to run whatever the database already has — and neither pipeline touches the
database; the app does not migrate itself on startup either. Before releasing a build that carries
a migration, download its `sql` artifact and execute it in SSMS against `secretary`.

A new database has no accounts and the app creates none outside Development, so the first platform
admin is inserted by hand, with a password hashed the way `Pbkdf2PasswordHasher` does it.
