-- Shiko LMS database script for Azure SQL
-- One shared Azure SQL database resource is used to save student credits.
-- Each microservice still owns its own schema and tables.
-- There are no foreign keys between schemas.

CREATE SCHEMA identity;
GO

CREATE SCHEMA learning;
GO

CREATE SCHEMA assessment;
GO

CREATE TABLE identity.Users
(
    Id NVARCHAR(50) NOT NULL PRIMARY KEY,
    FullName NVARCHAR(120) NOT NULL,
    Role NVARCHAR(40) NOT NULL,
    Email NVARCHAR(160) NOT NULL,
    Program NVARCHAR(120) NOT NULL
);
GO

CREATE TABLE learning.Courses
(
    Id NVARCHAR(50) NOT NULL PRIMARY KEY,
    Title NVARCHAR(160) NOT NULL,
    Description NVARCHAR(500) NOT NULL,
    TeacherName NVARCHAR(120) NOT NULL,
    ProgressPercent INT NOT NULL,
    Status NVARCHAR(40) NOT NULL
);
GO

CREATE TABLE learning.Lessons
(
    Id NVARCHAR(50) NOT NULL PRIMARY KEY,
    CourseId NVARCHAR(50) NOT NULL,
    Title NVARCHAR(160) NOT NULL,
    StartsAt DATETIME2 NOT NULL,
    DurationMinutes INT NOT NULL,
    Location NVARCHAR(80) NOT NULL
);
GO

CREATE TABLE assessment.Assignments
(
    Id NVARCHAR(50) NOT NULL PRIMARY KEY,
    CourseId NVARCHAR(50) NOT NULL,
    Title NVARCHAR(160) NOT NULL,
    DueDate DATETIME2 NOT NULL,
    MaxScore INT NOT NULL
);
GO

CREATE TABLE assessment.Submissions
(
    Id NVARCHAR(50) NOT NULL PRIMARY KEY,
    AssignmentId NVARCHAR(50) NOT NULL,
    StudentId NVARCHAR(50) NOT NULL,
    Status NVARCHAR(40) NOT NULL,
    Score INT NULL,
    Feedback NVARCHAR(500) NULL
);
GO

-- Simple seed data for demo.
INSERT INTO identity.Users (Id, FullName, Role, Email, Program)
VALUES
('u-1001', 'Amina Yusuf', 'Student', 'amina@student.shiko.dev', 'Product Design'),
('u-2001', 'Erik Lind', 'Teacher', 'erik@teacher.shiko.dev', 'Frontend Development'),
('u-3001', 'Nora Admin', 'Admin', 'nora@admin.shiko.dev', 'Operations');
GO

INSERT INTO learning.Courses (Id, Title, Description, TeacherName, ProgressPercent, Status)
VALUES
('c-101', 'UI/UX Design Fundamentals', 'Learn design systems, wireframes and prototypes.', 'Erik Lind', 68, 'In Progress'),
('c-102', 'ASP.NET Core Web API', 'Build REST APIs for distributed systems.', 'Nora Admin', 42, 'In Progress'),
('c-103', 'Cloud Deployment with Azure', 'Deploy services with cost-aware Azure choices.', 'Erik Lind', 15, 'Upcoming');
GO

INSERT INTO learning.Lessons (Id, CourseId, Title, StartsAt, DurationMinutes, Location)
VALUES
('l-1001', 'c-101', 'Design tokens and components', DATEADD(day, 1, SYSDATETIME()), 90, 'Online'),
('l-1002', 'c-102', 'Minimal APIs and service boundaries', DATEADD(day, 2, SYSDATETIME()), 120, 'Classroom'),
('l-1003', 'c-103', 'Azure SQL schemas per service', DATEADD(day, 4, SYSDATETIME()), 90, 'Online');
GO

INSERT INTO assessment.Assignments (Id, CourseId, Title, DueDate, MaxScore)
VALUES
('a-101', 'c-101', 'Create a component library', DATEADD(day, 3, SYSDATETIME()), 100),
('a-102', 'c-102', 'Build a REST endpoint', DATEADD(day, 5, SYSDATETIME()), 100),
('a-103', 'c-103', 'Write an Azure cost plan', DATEADD(day, 7, SYSDATETIME()), 50);
GO

INSERT INTO assessment.Submissions (Id, AssignmentId, StudentId, Status, Score, Feedback)
VALUES
('s-1001', 'a-101', 'u-1001', 'Submitted', 86, 'Good structure and clear naming.');
GO

