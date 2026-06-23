# Enkel guide

## Vad finns i projektet?

Projektet har en frontend och tre backend-tjänster.

```text
frontend/
backend/
  Shiko.Identity.Api/
  Shiko.Learning.Api/
  Shiko.Assessment.Api/
```

## Varför tre tjänster?

### Identity

Denna tjänst tar hand om användare.

Exempel:

- student
- lärare
- admin
- login
- profil

### Learning

Denna tjänst tar hand om själva lärandet.

Exempel:

- kurser
- lektioner
- kursdetaljer
- kalender
- schemalagda lektionsdagar

### Assessment

Denna tjänst tar hand om resultat och uppgifter.

Exempel:

- assignments
- submissions
- feedback
- betyg
- progress

## Varför är koden enkel?

Första versionen använder listor i koden i stället för databas.
Det är inte slutmålet, men det gör det lättare att förstå API:erna och microservice-indelningen.

Nästa steg kan vara att lägga till:

- Entity Framework Core
- Azure SQL
- separata schemas: `identity`, `learning`, `assessment`
- JWT-login
- Azure Service Bus events
- SignalR för live-notiser

## Hur pratar frontend med backend?

Frontend använder REST-anrop:

- `GET /users/me`
- `GET /courses`
- `GET /calendar`
- `GET /assignments`
- `GET /progress/student/{studentId}`

Det är enklast att börja med REST eftersom det är lätt att visa och testa.

