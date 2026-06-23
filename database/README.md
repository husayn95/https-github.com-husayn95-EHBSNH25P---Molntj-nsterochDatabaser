# Database plan

The course allows one Azure SQL database resource per person to save money.
This project uses that compromise, but separates the microservices with schemas.

- `identity` is owned by Identity Service.
- `learning` is owned by Learning Service.
- `assessment` is owned by Assessment Service.

Important rule:

No table in one schema has a foreign key to a table in another schema.

Example:

`assessment.Assignments.CourseId` stores the course id, but it does not have a direct foreign key to `learning.Courses`.
If Assessment needs course details, it should ask Learning Service through an API or use an event.

