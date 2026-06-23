var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();

app.UseCors();

// Learning Service äger kurser och lektioner.
// Första versionen använder listor så att API:t är lätt att förstå.
var courses = new List<Course>
{
    new("c-101", "UI/UX Design Fundamentals", "Learn design systems, wireframes and prototypes.", "Erik Lind", 68, "In Progress"),
    new("c-102", "ASP.NET Core Web API", "Build REST APIs for distributed systems.", "Nora Admin", 42, "In Progress"),
    new("c-103", "Cloud Deployment with Azure", "Deploy services with cost-aware Azure choices.", "Erik Lind", 15, "Upcoming")
};

var lessons = new List<Lesson>
{
    new("l-1001", "c-101", "Design tokens and components", DateTime.Today.AddDays(1).AddHours(9), 90, "Online"),
    new("l-1002", "c-102", "Minimal APIs and service boundaries", DateTime.Today.AddDays(2).AddHours(13), 120, "Classroom"),
    new("l-1003", "c-103", "Azure SQL schemas per service", DateTime.Today.AddDays(4).AddHours(10), 90, "Online")
};

var events = new List<IntegrationEvent>();

app.MapGet("/", () => Results.Ok(new ServiceInfo("Learning Service", "learning", "Courses, lessons and scheduled class days")));

app.MapGet("/courses", () => Results.Ok(courses));

app.MapGet("/courses/{id}", (string id) =>
{
    var course = courses.FirstOrDefault(x => x.Id == id);
    if (course is null)
    {
        return Results.NotFound();
    }

    var courseLessons = lessons.Where(x => x.CourseId == id).ToList();
    return Results.Ok(new CourseDetails(course, courseLessons));
});

app.MapGet("/calendar", () => Results.Ok(lessons.OrderBy(x => x.StartsAt)));

app.MapGet("/events", () => Results.Ok(events.OrderByDescending(x => x.CreatedAt)));

app.MapPost("/lessons", (CreateLessonRequest request) =>
{
    // Skapar en ny schemalagd lektion i minnet.
    var lesson = new Lesson(
        $"l-{Random.Shared.Next(2000, 9999)}",
        request.CourseId,
        request.Title,
        request.StartsAt,
        request.DurationMinutes,
        request.Location);

    lessons.Add(lesson);
    events.Add(new IntegrationEvent(
        $"evt-{Random.Shared.Next(2000, 9999)}",
        "LessonScheduled",
        $"Lesson '{lesson.Title}' was scheduled for course {lesson.CourseId}.",
        DateTime.UtcNow));

    return Results.Created($"/lessons/{lesson.Id}", lesson);
});

app.Run();

public record ServiceInfo(string Name, string Schema, string Responsibility);
public record Course(string Id, string Title, string Description, string TeacherName, int ProgressPercent, string Status);
public record Lesson(string Id, string CourseId, string Title, DateTime StartsAt, int DurationMinutes, string Location);
public record CourseDetails(Course Course, IReadOnlyCollection<Lesson> Lessons);
public record CreateLessonRequest(string CourseId, string Title, DateTime StartsAt, int DurationMinutes, string Location);
public record IntegrationEvent(string Id, string Type, string Message, DateTime CreatedAt);
