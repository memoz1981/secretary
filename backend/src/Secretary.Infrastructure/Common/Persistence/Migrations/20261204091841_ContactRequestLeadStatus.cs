using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Secretary.Infrastructure.Common.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class ContactRequestLeadStatus : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // The UPDATEs go through EXEC so they compile when they run: the idempotent script is
            // one batch, and LeadStatus and NewStatus do not exist yet when it is parsed.
            //
            // Add the status first and fill it from HandledAt, so a request already handled
            // arrives Closed rather than Open. Only then drop HandledAt.
            migrationBuilder.AddColumn<int>(
                name: "LeadStatus",
                table: "ContactRequests",
                type: "int",
                nullable: false,
                defaultValue: 1);

            migrationBuilder.Sql(
                "EXEC(N'UPDATE [ContactRequests] SET [LeadStatus] = CASE WHEN [HandledAt] IS NULL THEN 1 ELSE 3 END;');");

            migrationBuilder.DropColumn(
                name: "HandledAt",
                table: "ContactRequests");

            // A note's Action was 1 = handled, 2 = reopened; it is now the status the note left
            // the request in: handled is Closed (3), reopened is Open (1).
            migrationBuilder.RenameColumn(
                name: "Action",
                table: "ContactRequestNotes",
                newName: "NewStatus");

            migrationBuilder.Sql(
                "EXEC(N'UPDATE [ContactRequestNotes] SET [NewStatus] = CASE [NewStatus] WHEN 1 THEN 3 ELSE 1 END;');");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "LeadStatus",
                table: "ContactRequests");

            migrationBuilder.RenameColumn(
                name: "NewStatus",
                table: "ContactRequestNotes",
                newName: "Action");

            migrationBuilder.AddColumn<DateTime>(
                name: "HandledAt",
                table: "ContactRequests",
                type: "datetime2",
                nullable: true);
        }
    }
}
