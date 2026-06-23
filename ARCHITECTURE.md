# Arkitektur och krav

## Val av microservices

Projektet har tre huvudmoduler som microservices:

1. Identity Service
2. Learning Service
3. Assessment Service

Det finns också en liten Notification Service. Den räknas inte som en av de tre huvudmodulerna,
utan används för att visa SignalR och realtidsnotiser.

## 1. Identity Service

Ansvar:

- användare
- roller
- login
- profiler

Varför separat?

Användare och roller används av hela systemet. Därför ska denna tjänst äga den datan själv.

Schema i databasen:

- `identity`

## 2. Learning Service

Ansvar:

- kurser
- lektioner
- kursdetaljer
- kalender
- schemalagda lektionsdagar

Varför separat?

Detta är kärnan i LMS-systemet. Figma-designen har Course List, Course Details och Calendar,
så detta blir en naturlig egen tjänst.

Schema i databasen:

- `learning`

## 3. Assessment Service

Ansvar:

- assignments
- submissions
- feedback
- betyg
- progression

Varför separat?

Uppgifter och resultat ändras ofta och har andra regler än kurser. Därför passar det som en egen tjänst.

Schema i databasen:

- `assessment`

## Kommunikation

### REST

Frontend använder REST för att hämta data från tjänsterna.

Exempel:

- `GET /users/me`
- `GET /courses`
- `GET /calendar`
- `GET /assignments`
- `GET /progress/student/{studentId}`

REST passar här eftersom det är enkelt, tydligt och lätt att testa.

### gRPC

gRPC är inte implementerat i denna enkla version, men det kan användas senare för snabb intern kommunikation.

Exempel:

Assessment Service kan fråga Learning Service om en kurs fortfarande finns innan en assignment skapas.

Motivering:

gRPC passar bäst när backend-tjänster behöver prata snabbt med varandra och när man vill ha tydliga kontrakt.

### Service Bus

Projektet har enkla integration events via `/events`.

Exempel:

- `LessonScheduled`
- `AssignmentSubmitted`

I en riktig Azure-version skulle dessa events skickas till Azure Service Bus.
I denna skolversion sparas de i en enkel lista så att idén syns utan att koden blir för svår.

Motivering:

Service Bus passar när en tjänst ska meddela andra tjänster utan att vänta på svar.

### SignalR

Notification Service använder SignalR hub:

- `/hubs/notifications`

Den används för realtidsnotiser, till exempel:

- live class startar snart
- ny feedback från lärare
- ny notis till student

Motivering:

SignalR passar när användaren ska se något direkt utan att uppdatera sidan.

## Databas

Kursen tillåter en Azure SQL database per person för att spara pengar.
Projektet följer den kompromissen.

Samma databasresurs kan användas, men data separeras med schemas:

- `identity`
- `learning`
- `assessment`

Det finns inga foreign keys mellan tjänsternas schemas.

Exempel:

`assessment.Assignments.CourseId` pekar på en kurs-id, men har ingen direkt foreign key till `learning.Courses`.
Assessment ska i stället fråga Learning via API eller lyssna på events.

SQL-script finns här:

- `database/azure-sql-schema.sql`

## Cloud-plan

Kostnadsmedveten publicering:

- Frontend: Vercel eller Cloudflare Pages
- Backend: Azure App Service eller Azure Container Apps
- Databas: en Azure SQL Database
- Events: Azure Service Bus, om budgeten räcker
- Realtime: SignalR i Notification Service

Eftersom Azure for Students har begränsade resurser är detta en rimlig plan.
Det är inte den perfekta företagslösningen, men den visar rätt tänk för microservices inom kursens budget.

