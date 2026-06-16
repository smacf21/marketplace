using System.ComponentModel.DataAnnotations;

namespace MarketPlace.Data.DTO
{

    public class CreateJobDto : IValidatableObject
    {
        [Required]
        public DateTime StartDate { get; set; }

        [Required]
        public DateTime DueDate { get; set; }

        [Required]
        [Range(0.01, 9999999)]
        public decimal Budget { get; set; }

        [Required]
        [MaxLength(500)]
        public string Description { get; set; }

        [Required]
        public int CustomerId { get; set; }

        public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
        {
            if (StartDate > DueDate)
            {
                yield return new ValidationResult(
                    "StartDate cannot be later than DueDate",
                    new[] { nameof(StartDate), nameof(DueDate) }
                );
            }

            if (StartDate < DateTime.Today)
            {
                yield return new ValidationResult(
                    "StartDate cannot be in the past",
                    new[] { nameof(StartDate) }
                );
            }
        }
    }
}
