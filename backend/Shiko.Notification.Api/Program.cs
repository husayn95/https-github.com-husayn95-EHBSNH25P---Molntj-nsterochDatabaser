using Microsoft.AspNetCore.SignalR;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

builder.Services.AddSignalR();

var app = builder.Build();

app.UseCors();

var notifications = new List<NotificationMessage>
{
    new("n-1001", "Live class starts soon", "Design tokens and components starts at 09:00.", DateTime.UtcNow)
};

app.MapGet("/", () => Results.Ok(new ServiceInfo("Notification Service", "realtime", "SignalR notifications for live class and feedback")));

app.MapGet("/notifications", () => Results.Ok(notifications.OrderByDescending(x => x.CreatedAt)));

app.MapPost("/notifications", async (CreateNotificationRequest request, IHubContext<NotificationHub> hub) =>
{
    var notification = new NotificationMessage(
        $"n-{Random.Shared.Next(2000, 9999)}",
        request.Title,
        request.Message,
        DateTime.UtcNow);

    notifications.Add(notification);

    // In a real system this can be triggered by Azure Service Bus events.
    await hub.Clients.All.SendAsync("notificationReceived", notification);

    return Results.Created($"/notifications/{notification.Id}", notification);
});

app.MapHub<NotificationHub>("/hubs/notifications");

app.Run();

public class NotificationHub : Hub
{
}

public record ServiceInfo(string Name, string Schema, string Responsibility);
public record NotificationMessage(string Id, string Title, string Message, DateTime CreatedAt);
public record CreateNotificationRequest(string Title, string Message);

