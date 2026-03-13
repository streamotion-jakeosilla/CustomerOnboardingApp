using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Application.Interfaces;
using Application.Models;
using Domain.Entities;
using FluentValidation;
using Microsoft.Extensions.Logging;

namespace Application.Services
{
    public interface ICustomerService
    {
        Task<Customer> CreateCustomerAsync(CreateCustomerRequest request);
        Task<Customer?> GetCustomerByIdAsync(Guid id);
        Task<IReadOnlyList<Customer>> GetAllCustomersAsync();
    }

    public class CustomerService : ICustomerService
    {
        private readonly ICustomerRepository _repository;
        private readonly IValidator<CreateCustomerRequest> _validator;
        private readonly ILogger<CustomerService> _logger;

        public CustomerService(
            ICustomerRepository repository,
            IValidator<CreateCustomerRequest> validator,
            ILogger<CustomerService> logger)
        {
            _repository = repository;
            _validator = validator;
            _logger = logger;
        }

        public async Task<Customer> CreateCustomerAsync(CreateCustomerRequest request)
        {
            var validationResult = await _validator.ValidateAsync(request);
            if (!validationResult.IsValid)
            {
                _logger.LogWarning("Validation failed when creating customer: {Errors}",
                    validationResult.Errors.Select(e => e.ErrorMessage));

                throw new ValidationException(validationResult.Errors);
            }

            var entity = new Customer
            {
                Id = Guid.NewGuid(),
                FirstName = request.FirstName.Trim(),
                LastName = request.LastName.Trim(),
                Email = request.Email.Trim(),
                PhoneNumber = request.PhoneNumber.Trim(),
                SignatureBase64 = request.SignatureBase64,
                DateCreated = DateTime.UtcNow
            };

            var saved = await _repository.AddAsync(entity);

            _logger.LogInformation("Created customer {CustomerId} ({Email})", saved.Id, saved.Email);

            return saved;
        }

        public async Task<Customer?> GetCustomerByIdAsync(Guid id)
        {
            if (id == Guid.Empty) return null;

            return await _repository.GetByIdAsync(id);
        }

        public async Task<IReadOnlyList<Customer>> GetAllCustomersAsync()
        {
            return await _repository.GetAllAsync();
        }

    }
}
