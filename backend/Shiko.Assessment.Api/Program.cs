var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();

app.UseCors();

// Assessment Service äger uppgifter, inlämningar och progress.
// Dessa listor ersätts senare av tabeller i schema "assessment".
var assignments = new List<AssignmentItem>
{
    new("a-101", "c-101", "Create a component library", DateTime.Today.AddDays(3), 100),
    new("a-102", "c-102", "Build a REST endpoint", DateTime.Today.AddDays(5), 100),
    new("a-103", "c-103", "Write an Azure cost plan", DateTime.Today.AddDays(7), 50)
};

var submissions = new List<Submission>
{
    new("s-1001", "a-101", "u-1001", "Submitted", 86, "Good structure and clear naming.")
};

var events = new List<IntegrationEvent>();

app.MapGet("/", () => Results.Ok(new ServiceInfo("Assessment Service", "assessment", "Assignments, submissions, feedback and progress")));

app.MapGet("/assignments", () => Results.Ok(assignments.OrderBy(x => x.DueDate)));

app.MapGet("/submissions", () => Results.Ok(submissions));

app.MapGet("/events", () => Results.Ok(events.OrderByDescending(x => x.CreatedAt)));

app.MapPost("/submissions", (CreateSubmissionRequest request) =>
{
    // Skapar en enkel inlämning utan filuppladdning i första versionen.
    var submission = new Submission(
        $"s-{Random.Shared.Next(2000, 9999)}",
        request.AssignmentId,
        request.StudentId,
        "Submitted",
        null,
        null);

    submissions.Add(submission);
    events.Add(new IntegrationEvent(
        $"evt-{Random.Shared.Next(2000, 9999)}",
        "AssignmentSubmitted",
        $"Student {submission.StudentId} submitted assignment {submission.AssignmentId}.",
        DateTime.UtcNow));

    return Results.Created($"/submissions/{submission.Id}", submission);
});

app.MapGet("/progress/student/{studentId}", (string studentId) =>
{
    var studentSubmissions = submissions.Where(x => x.StudentId == studentId).ToList();
    var graded = studentSubmissions.Where(x => x.Score.HasValue).ToList();
    var average = graded.Count == 0 ? 0 : (int)Math.Round(graded.Average(x => x.Score!.Value));

    return Results.Ok(new StudentProgress(studentId, assignments.Count, studentSubmissions.Count, average));
});

app.Run();

public record ServiceInfo(string Name, string Schema, string Responsibility);
public record AssignmentItem(string Id, string CourseId, string Title, DateTime DueDate, int MaxScore);
public record Submission(string Id, string AssignmentId, string StudentId, string Status, int? Score, string? Feedback);
public record CreateSubmissionRequest(string AssignmentId, string StudentId);
public record StudentProgress(string StudentId, int TotalAssignments, int SubmittedAssignments, int AverageScore);
public record IntegrationEvent(string Id, string Type, string Message, DateTime CreatedAt);
