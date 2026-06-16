using MarketPlace.Data.Enums;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MarketPlace.Models
{
    public class Jobs
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int Id { get; set; }
        
        [Required]
        public DateTime StartDate { get; set; }

        [Required]
        public DateTime DueDate { get; set; }

        [Required]
        [Range(0.01, double.MaxValue)]
        public decimal Budget { get; set; }

        [Required]
        public string Description { get; set; }

        [StringLength(150)]
        public string? AcceptedBy { get; set; }

        public JobStatus Status { get; set; } = JobStatus.Open;

        #region Relationship
        [Required]
        public int CustomerId { get; set; }
        [ForeignKey("CustomerId")]
        public Customers Customer { get; set; }

        #endregion
    }

}
