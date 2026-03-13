using System;
using System.Linq;
using Application.Models;
using Application.Services;
using Api.Filters;
using Api.Mapping;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;

namespace Api.Endpoints
{
    public static class CustomerEndpoints
    {
        public static WebApplication MapCustomerEndpoints(this WebApplication app)
        {
            app.MapPost("/api/customers", async (CreateCustomerRequest request, ICustomerService customerService) =>
            {
                var created = await customerService.CreateCustomerAsync(request);
                return Results.Created($"/api/customers/{created.Id}", created.ToDto());
            })
            .WithName("CreateCustomer");

            app.MapGet("/api/customers", async (ICustomerService customerService) =>
            {
                var customers = await customerService.GetAllCustomersAsync();
                return Results.Ok(customers.Select(c => c.ToDto()));
            })
            .WithName("GetCustomers");

            app.MapGet("/api/customers/{id:guid}", async (Guid id, ICustomerService customerService) =>
            {
                var customer = await customerService.GetCustomerByIdAsync(id);
                return Results.Ok(customer?.ToDto());
            })
            .WithName("GetCustomerById")
            .AddEndpointFilter<CustomerIdNotFoundFilter>();

            return app;
        }
    }
}
