using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace Infrastructure
{
    public static class ServiceCollectionExtensions
    {
        public static IServiceCollection AddInfrastructureServices(this IServiceCollection services, string connectionString)
        {
            services.AddDbContext<Data.AppDbContext>(options =>
                options.UseSqlite(connectionString));

            services.AddScoped<Application.Interfaces.ICustomerRepository, Repositories.CustomerRepository>();

            return services;
        }

        public static IServiceCollection AddInfrastructureServicesInMemory(this IServiceCollection services, string databaseName = "TestDb")
        {
            services.AddDbContext<Data.AppDbContext>(options =>
                options.UseInMemoryDatabase(databaseName));

            services.AddScoped<Application.Interfaces.ICustomerRepository, Repositories.CustomerRepository>();

            return services;
        }
    }
}
