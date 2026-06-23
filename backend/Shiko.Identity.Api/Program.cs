var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();

app.UseCors();

// Enkel demodata. I nästa version kan detta ersättas med Entity Framework och Azure SQL.
var users = new List<UserProfile>
{
    new("u-1001", "Amina Yusuf", "Student", "amina@student.shiko.dev", "Product Design"),
    new("u-2001", "Erik Lind", "Teacher", "erik@teacher.shiko.dev", "Frontend Development"),
    new("u-3001", "Nora Admin", "Admin", "nora@admin.shiko.dev", "Operations")
};

app.MapGet("/", () => Results.Ok(new ServiceInfo("Identity Service", "identity", "Users, roles, login and profiles")));

app.MapPost("/auth/login", (LoginRequest request) =>
{
    // Detta är en förenklad login för demo. Riktig lösenordskontroll läggs till senare.
    var user = users.FirstOrDefault(x => x.Email.Equals(request.Email, StringComparison.OrdinalIgnoreCase));

    if (user is null)
    {
        return Results.Unauthorized();
    }

    var token = Convert.ToBase64String(Guid.NewGuid().ToByteArray());
    return Results.Ok(new LoginResponse(token, user));
});

app.MapGet("/users/me", () => Results.Ok(users[0]));

app.MapGet("/users", () => Results.Ok(users));

app.MapGet("/users/{id}", (string id) =>
{
    var user = users.FirstOrDefault(x => x.Id == id);
    return user is null ? Results.NotFound() : Results.Ok(user);
});

app.Run();

public record ServiceInfo(string Name, string Schema, string Responsibility);
public record LoginRequest(string Email, string Password);
public record LoginResponse(string AccessToken, UserProfile User);
public record UserProfile(string Id, string FullName, string Role, string Email, string Program);
