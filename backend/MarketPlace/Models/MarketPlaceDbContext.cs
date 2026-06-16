using Microsoft.EntityFrameworkCore;
using System;

namespace MarketPlace.Models
{
    public class MarketPlaceDbContext : DbContext
    {
        public MarketPlaceDbContext(DbContextOptions<MarketPlaceDbContext> options)
                : base(options)
        {
        }

        public DbSet<Customers> Customers { get; set; }
        public DbSet<Contractors> Contractors { get; set; }
        public DbSet<Jobs> Jobs { get; set; }
        public DbSet<JobOffers> JobOffers { get; set; }


        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<JobOffers>()
                .HasOne<Jobs>()
                .WithMany()
                .HasForeignKey(o => o.JobId);

            modelBuilder.Entity<Jobs>()
                .HasOne(j => j.Customer)
                .WithMany()
                .HasForeignKey(j => j.CustomerId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<JobOffers>()
                .HasOne(o => o.Job)
                .WithMany()
                .HasForeignKey(o => o.JobId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<JobOffers>()
                .HasOne(j => j.Job)
                .WithMany()
                .HasForeignKey(j => j.JobId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<JobOffers>()
                .HasOne(j => j.Contractor)
                .WithMany()
                .HasForeignKey(j => j.ContractorId)
                .OnDelete(DeleteBehavior.Restrict);

            base.OnModelCreating(modelBuilder);
        }
    }
}
