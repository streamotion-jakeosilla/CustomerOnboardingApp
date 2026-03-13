using System.IO;
using System.Linq;
using Application;
using Infrastructure;
using Infrastructure.Data;
using Api.Endpoints;

var builder = WebApplication.CreateBuilder(args);

// Configure persistence
var databaseFile = Path.Combine(builder.Environment.ContentRootPath, "customer.db");
var connectionString = $"Data Source={databaseFile}";

if (builder.Environment.IsEnvironment("Test"))
{
    builder.Services.AddInfrastructureServicesInMemory("TestCustomerDb");
}
else
{
    builder.Services.AddInfrastructureServices(connectionString);
}

builder.Services.AddApplicationServices();

builder.Services.AddEndpointsApiExplorer();

// Swagger/OpenAPI is only enabled in non-test environments to avoid runtime
// dependency issues during automated API tests.
if (builder.Environment.IsDevelopment())
{
    builder.Services.AddSwaggerGen();
}

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});

var app = builder.Build();

// Ensure database is created on first run
using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    dbContext.Database.EnsureCreated();
}

// Basic request logging
app.Use(async (context, next) =>
{
    var logger = app.Logger;
    logger.LogInformation("Handling {Method} {Path}", context.Request.Method, context.Request.Path);
    await next();
    logger.LogInformation("Finished {Method} {Path} with {StatusCode}", context.Request.Method, context.Request.Path, context.Response.StatusCode);
});

app.UseExceptionHandler(errorApp =>
{
    errorApp.Run(async context =>
    {
        context.Response.ContentType = "application/json";

        var feature = context.Features.Get<Microsoft.AspNetCore.Diagnostics.IExceptionHandlerFeature>();

        if (feature?.Error is FluentValidation.ValidationException validationEx)
        {
            context.Response.StatusCode = Microsoft.AspNetCore.Http.StatusCodes.Status400BadRequest;
            await context.Response.WriteAsJsonAsync(new
            {
                errors = validationEx.Errors.Select(e => new { e.PropertyName, e.ErrorMessage })
            });
            return;
        }

        if (feature?.Error is ArgumentException argEx)
        {
            context.Response.StatusCode = Microsoft.AspNetCore.Http.StatusCodes.Status400BadRequest;
            await context.Response.WriteAsJsonAsync(new { error = argEx.Message });
            return;
        }

        context.Response.StatusCode = Microsoft.AspNetCore.Http.StatusCodes.Status500InternalServerError;
        await context.Response.WriteAsJsonAsync(new { error = "An unexpected error occurred." });
    });
});

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors();
app.UseRouting();

app.MapCustomerEndpoints();

app.Run();

public partial class Program { }
