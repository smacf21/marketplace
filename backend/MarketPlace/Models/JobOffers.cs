using MarketPlace.Data.Enums;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MarketPlace.Models
{
    public class JobOffers
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int Id { get; set; }

        [Required]
        public int JobId { get; set; }

        [ForeignKey("JobId")]
        public Jobs Job { get; set; }

        [Required]
        public int ContractorId { get; set; }

        [ForeignKey("ContractorId")]
        public Contractors Contractor { get; set; }

        [Required]
        [Range(0.01, double.MaxValue)]
        public decimal OfferPrice { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public JobOfferStatus Status { get; set; } = JobOfferStatus.Pending;


    }
}
