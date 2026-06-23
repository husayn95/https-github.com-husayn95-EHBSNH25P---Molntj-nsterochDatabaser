# Shiko LMS - Microservices

Detta är en enkel startlösning för ett LMS baserat på Figma-designen "Shiko - Learning Management System".
Designen innehåller bland annat Dashboard, Course List, Course Details, Calendar, Live Class,
Profile, Team, Settings, Help Center samt inloggning/verifiering.

Koden är medvetet lätt. Den använder listor med demodata i API:erna så att microservice-idén är lätt att förstå.
Det finns också ett SQL-script som visar hur databasen kan skapas i Azure SQL.

Läs även:

- `ARCHITECTURE.md`
- `database/README.md`
- `database/azure-sql-schema.sql`

## Valda microservices

### 1. Identity Service

Ansvarar för användare, roller, inloggning och profiler.

- Roller: Student, Teacher, Admin
- Äger data om konto, profil och behörighet
- Schema i Azure SQL: `identity`
- Exempel på endpoints:
  - `POST /auth/login`
  - `GET /users/me`
  - `GET /users`

### 2. Learning Service

Ansvarar för kurser, lektioner, kursdetaljer och kalender/schemalagda lektionsdagar.

- Matchar Figma-vyerna Course List, Course Details och Calendar
- Äger data om kurser, moduler, lektioner och lektionsschema
- Schema i Azure SQL: `learning`
- Exempel på endpoints:
  - `GET /courses`
  - `GET /courses/{id}`
  - `GET /calendar`
  - `POST /lessons`

### 3. Assessment Service

Ansvarar för uppgifter, inlämningar, feedback, betyg och progression.

### Notification Service

En liten extra tjänst för SignalR-notiser.
Den används för att visa realtid, till exempel Live Class och feedback.

## Enkel förklaring till läraren

Vi har valt tre tjänster eftersom de har tydliga egna ansvarsområden:

- Identity vet vem användaren är.
- Learning vet vilka kurser och lektioner som finns.
- Assessment vet vilka uppgifter, inlämningar och resultat som finns.

Tjänsterna ska inte läsa direkt i varandras tabeller. Om Assessment behöver veta något om en kurs
ska den fråga Learning via ett API eller lyssna på ett event. Det är detta som gör uppdelningen mer
lik microservices, även om vi i kursen kan spara pengar genom att använda samma Azure SQL-resurs.

- Matchar dashboardens progresskort och kursdetaljernas uppgiftsdelar
- Äger data om assignments, submissions, feedback och progress
- Schema i Azure SQL: `assessment`
- Exempel på endpoints:
  - `GET /assignments`
  - `POST /submissions`
  - `GET /progress/student/{studentId}`

## Kommunikation mellan tjänster

- REST används mellan frontend och backend eftersom det är enkelt, tydligt och passar CRUD-flöden.
- gRPC kan användas internt när en tjänst behöver snabb synkron data från en annan tjänst.
- Service Bus passar för händelser som inte behöver hanteras direkt, till exempel `LessonScheduled`,
  `AssignmentSubmitted` och `SubmissionGraded`.
- SignalR passar för realtid, till exempel Live Class-status, nya notiser och feedback från lärare.

I projektet finns:

- REST endpoints i alla huvudtjänster.
- `/events` i Learning och Assessment som visar Service Bus-tanken.
- SignalR hub i Notification Service: `/hubs/notifications`.

## Kostnadsmedveten Azure-plan

- Frontend: Vercel eller Cloudflare Pages, eftersom Azure Static Web Apps kan vara begränsat i Azure for Students.
- Backend: Azure App Service, en liten plan för demo, eller Azure Container Apps om kursen vill träna containers.
- Databas: en Azure SQL Database per person. Tjänsterna kan dela samma databasresurs i kursen,
  men datan separeras med schemas: `identity`, `learning`, `assessment`.
- Viktigt: inga direkta foreign keys mellan tjänsternas tabeller. Tjänster kopplas via API eller events.

## Kör lokalt

Enklast på Windows:

```bash
start-all.cmd
```

När du är klar kan du stoppa lokala processer med:

```bash
stop-all.cmd
```

Vill du öppna backend-projekten i Visual Studio:

```bash
open-in-visual-studio.cmd
```

Backend-tjänsterna är vanliga ASP.NET Core Web API-projekt.

```bash
dotnet run --project backend/Shiko.Identity.Api
dotnet run --project backend/Shiko.Learning.Api
dotnet run --project backend/Shiko.Assessment.Api
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Som standard pratar frontend med dessa lokala API:er:

- Identity: `http://localhost:5101`
- Learning: `http://localhost:5102`
- Assessment: `http://localhost:5103`
- Notification: `http://localhost:5104`
