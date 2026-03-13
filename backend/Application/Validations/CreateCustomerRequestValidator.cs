using FluentValidation;
using Application.Models;

namespace Application.Validations
{
    public class CreateCustomerRequestValidator : AbstractValidator<CreateCustomerRequest>
    {
        public CreateCustomerRequestValidator()
        {
            RuleFor(x => x.FirstName)
                .NotEmpty().WithMessage("First name is required.")
                .MaximumLength(100);

            RuleFor(x => x.LastName)
                .NotEmpty().WithMessage("Last name is required.")
                .MaximumLength(100);

            RuleFor(x => x.Email)
                .NotEmpty().WithMessage("A valid email is required.")
                .EmailAddress().WithMessage("A valid email is required.")
                .MaximumLength(200);

            RuleFor(x => x.PhoneNumber)
                .NotEmpty().WithMessage("A valid phone number is required.")
                .MinimumLength(7).WithMessage("A valid phone number is required.")
                .MaximumLength(50);
        }
    }
}
