using System;
using System.Threading.Tasks;
using Application.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;

namespace Api.Filters
{
    /// <summary>
    /// Endpoint filter that ensures a customer exists when an id parameter is present.
    /// If the customer does not exist, it short-circuits with a 404 response.
    /// </summary>
    public sealed class CustomerIdNotFoundFilter : IEndpointFilter
    {
        private readonly ICustomerService _customerService;

        public CustomerIdNotFoundFilter(ICustomerService customerService)
        {
            _customerService = customerService;
        }

        public async ValueTask<object?> InvokeAsync(EndpointFilterInvocationContext context, EndpointFilterDelegate next)
        {
            var routeValues = context.HttpContext.GetRouteData().Values;
            if (routeValues.TryGetValue("id", out var idValue) && Guid.TryParse(idValue?.ToString(), out var id))
            {
                var customer = await _customerService.GetCustomerByIdAsync(id);
                if (customer is null)
                {
                    return Results.NotFound(new { error = "Customer not found." });
                }
            }

            return await next(context);
        }
    }
}
