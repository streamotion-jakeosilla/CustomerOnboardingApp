using Application.Models;
using Domain.Entities;

namespace Api.Mapping
{
    public static class CustomerMappingExtensions
    {
        public static CustomerDto ToDto(this Customer customer)
        {
            return new CustomerDto(
                customer.Id,
                customer.FirstName,
                customer.LastName,
                customer.Email,
                customer.PhoneNumber,
                customer.DateCreated,
                customer.SignatureBase64);
        }
    }
}
