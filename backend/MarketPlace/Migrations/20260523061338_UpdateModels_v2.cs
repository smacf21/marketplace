using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MarketPlace.Migrations
{
    /// <inheritdoc />
    public partial class UpdateModels_v2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_JobOffers_Contractors_ContractorId",
                table: "JobOffers");

            migrationBuilder.DropForeignKey(
                name: "FK_JobOffers_Jobs_JobId",
                table: "JobOffers");

            migrationBuilder.AddForeignKey(
                name: "FK_JobOffers_Contractors_ContractorId",
                table: "JobOffers",
                column: "ContractorId",
                principalTable: "Contractors",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_JobOffers_Jobs_JobId",
                table: "JobOffers",
                column: "JobId",
                principalTable: "Jobs",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_JobOffers_Contractors_ContractorId",
                table: "JobOffers");

            migrationBuilder.DropForeignKey(
                name: "FK_JobOffers_Jobs_JobId",
                table: "JobOffers");

            migrationBuilder.AddForeignKey(
                name: "FK_JobOffers_Contractors_ContractorId",
                table: "JobOffers",
                column: "ContractorId",
                principalTable: "Contractors",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_JobOffers_Jobs_JobId",
                table: "JobOffers",
                column: "JobId",
                principalTable: "Jobs",
                principalColumn: "Id");
        }
    }
}
