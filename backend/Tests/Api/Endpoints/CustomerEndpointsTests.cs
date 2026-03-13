using System;
using System.Net;
using System.Net.Http.Json;
using System.Threading.Tasks;
using Api;
using Application.Models;
using FluentAssertions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace Tests.Api.Endpoints
{
    public class CustomerEndpointsTests : IClassFixture<WebApplicationFactory<Program>>
    {
        private readonly HttpClient _client;

        public CustomerEndpointsTests(WebApplicationFactory<Program> factory)
        {
            _client = factory.WithWebHostBuilder(builder =>
            {
                // Run the host in a dedicated test environment so that Program.cs
                // can configure in-memory persistence for faster, isolated tests.
                builder.UseEnvironment("Test");
            }).CreateClient();
        }

        [Fact]
        public async Task CreateCustomer_ReturnsCreated_AndGetByIdReturnsIt()
        {
            // Arrange
            var request = new CreateCustomerRequest(
                "Jane",
                "Doe",
                "jane.doe@example.com",
                "555-1234",
                "data:image/png;base64,AAA");

            // Act
            var createResponse = await _client.PostAsJsonAsync("/api/customers", request);

            // Assert
            createResponse.StatusCode.Should().Be(HttpStatusCode.Created);

            var created = await createResponse.Content.ReadFromJsonAsync<CustomerDto>();
            created.Should().NotBeNull();
            created!.Id.Should().NotBeEmpty();
            created.FirstName.Should().Be(request.FirstName);
            created.LastName.Should().Be(request.LastName);
            created.Email.Should().Be(request.Email);

            // Act - get by id
            var getResponse = await _client.GetAsync($"/api/customers/{created.Id}");
            getResponse.StatusCode.Should().Be(HttpStatusCode.OK);

            var fetched = await getResponse.Content.ReadFromJsonAsync<CustomerDto>();
            fetched.Should().NotBeNull();
            fetched!.Id.Should().Be(created.Id);
        }

        [Fact]
        public async Task GetCustomerById_UnknownId_ReturnsNotFound()
        {
            var response = await _client.GetAsync($"/api/customers/{Guid.NewGuid()}");
            response.StatusCode.Should().Be(HttpStatusCode.NotFound);
        }
    }
}
