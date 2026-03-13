using System;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;
using Application.Interfaces;
using Application.Models;
using Application.Services;
using Application.Validations;
using FluentAssertions;
using Moq;
using Xunit;

namespace Tests.Application.Services
{
    public class CustomerServiceTests
    {
        [Fact]
        public async Task CreateCustomerAsync_ValidRequest_CreatesCustomer()
        {
            // Arrange
            var request = new CreateCustomerRequest(
                "Jane",
                "Doe",
                "jane.doe@example.com",
                "555-1234",
                "data:image/png;base64,AAA");

            var repositoryMock = new Mock<ICustomerRepository>();
            repositoryMock
                .Setup(x => x.AddAsync(It.IsAny<Domain.Entities.Customer>()))
                .ReturnsAsync((Domain.Entities.Customer c) => c);

            var validator = new CreateCustomerRequestValidator();
            var loggerMock = new Mock<ILogger<CustomerService>>();
            var service = new CustomerService(repositoryMock.Object, validator, loggerMock.Object);

            // Act
            var result = await service.CreateCustomerAsync(request);

            // Assert
            result.Should().NotBeNull();
            result.FirstName.Should().Be(request.FirstName);
            result.LastName.Should().Be(request.LastName);
            result.Email.Should().Be(request.Email);
            repositoryMock.Verify(x => x.AddAsync(It.IsAny<Domain.Entities.Customer>()), Times.Once);
        }

        [Theory]
        [InlineData("", "Doe", "jane.doe@example.com", "555", "First name is required.")]
        [InlineData("Jane", "", "jane.doe@example.com", "555", "Last name is required.")]
        [InlineData("Jane", "Doe", "not-an-email", "555", "A valid email is required.")]
        [InlineData("Jane", "Doe", "jane.doe@example.com", "", "A valid phone number is required.")]
        public async Task CreateCustomerAsync_InvalidRequest_Throws(string firstName, string lastName, string email, string phone, string expectedMessage)
        {
            // Arrange
            var request = new CreateCustomerRequest(
                firstName,
                lastName,
                email,
                phone,
                null);

            var repositoryMock = new Mock<ICustomerRepository>();
            var validator = new CreateCustomerRequestValidator();
            var loggerMock = new Mock<Microsoft.Extensions.Logging.ILogger<CustomerService>>();
            var service = new CustomerService(repositoryMock.Object, validator, loggerMock.Object);

            // Act
            Func<Task> act = () => service.CreateCustomerAsync(request);

            // Assert
            await act.Should().ThrowAsync<FluentValidation.ValidationException>().WithMessage($"*{expectedMessage}*");
            repositoryMock.Verify(x => x.AddAsync(It.IsAny<Domain.Entities.Customer>()), Times.Never);
        }
    }
}
