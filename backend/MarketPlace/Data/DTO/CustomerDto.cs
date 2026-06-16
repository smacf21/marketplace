using System.ComponentModel.DataAnnotations;

namespace MarketPlace.Data.DTO
{
    public class CustomerDto : IValidatableObject
    {
        [Required]
        [StringLength(100)]
        public string FirstName { get; set; } = string.Empty;

        [Required]
        [StringLength(100)]
        public string LastName { get; set; } = string.Empty;

        public IEnumerable<ValidationResult> Validate(
            ValidationContext validationContext)
        {
            var firstName = FirstName?.Trim();
            var lastName = LastName?.Trim();

            if (string.IsNullOrWhiteSpace(firstName))
                yield return new ValidationResult("First name cannot be empty or spaces only.", [nameof(FirstName)]);

            if (string.IsNullOrWhiteSpace(lastName))
                yield return new ValidationResult("Last name cannot be empty or spaces only.", [nameof(LastName)]);

            if (!string.IsNullOrWhiteSpace(firstName) &&
                !string.IsNullOrWhiteSpace(lastName) &&
                firstName.Equals(lastName, StringComparison.OrdinalIgnoreCase))
            {
                yield return new ValidationResult("First name and last name cannot be the same.", [nameof(FirstName), nameof(LastName)]);
            }
        }
    }
}