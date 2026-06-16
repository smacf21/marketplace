using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MarketPlace.Migrations
{
    /// <inheritdoc />
    public partial class UpdateModels_v1 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsAccepted",
                table: "JobOffers");

            migrationBuilder.AddColumn<int>(
                name: "Status",
                table: "JobOffers",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Status",
                table: "JobOffers");

            migrationBuilder.AddColumn<bool>(
                name: "IsAccepted",
                table: "JobOffers",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }
    }
}
