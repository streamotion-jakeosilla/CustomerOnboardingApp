namespace Application.Models
{
    public readonly record struct CreateCustomerRequest(
        string FirstName,
        string LastName,
        string Email,
        string PhoneNumber,
        string? SignatureBase64);
}
