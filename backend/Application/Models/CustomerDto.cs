namespace Application.Models
{
    public readonly record struct CustomerDto(
        Guid Id,
        string FirstName,
        string LastName,
        string Email,
        string PhoneNumber,
        DateTime DateCreated,
        string? SignatureBase64);
}
