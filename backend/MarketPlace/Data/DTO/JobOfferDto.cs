using System.ComponentModel.DataAnnotations;

namespace MarketPlace.Data.DTO
{
    public class JobOfferDto : IValidatableObject
    {
        [Required]
        public int JobId { get; set; }

        [Required]
        public int ContractorId { get; set; }

        [Required]
        [Range(0.01, double.MaxValue)]
        public decimal OfferPrice { get; set; }

        public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
        {
           yield break;
        }
    }
}
