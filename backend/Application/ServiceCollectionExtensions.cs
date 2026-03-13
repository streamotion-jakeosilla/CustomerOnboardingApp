using Application.Validations;
using FluentValidation;
using Microsoft.Extensions.DependencyInjection;

namespace Application
{
    public static class ServiceCollectionExtensions
    {
        public static IServiceCollection AddApplicationServices(this IServiceCollection services)
        {
            services.AddScoped<Services.ICustomerService, Services.CustomerService>();

            // Register validators from this assembly so the host can wire them up.
            services.AddValidatorsFromAssemblyContaining<CreateCustomerRequestValidator>();

            return services;
        }
    }
}
