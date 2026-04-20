# EMC Lab 1 - Accommodation Rental API

Spring Boot REST API for managing rental accommodations, built with PostgreSQL and Flyway.

## Prerequisites

- Java 21
- Maven
- PostgreSQL (running locally on port 5432)

## Setup

### 1. Create the database

Connect to PostgreSQL and run:

```sql
CREATE DATABASE emc_db;
```

### 2. Configure credentials (if needed)

Open `src/main/resources/application.properties` and update if your PostgreSQL credentials differ from the defaults:

```properties
spring.datasource.username=postgres
spring.datasource.password=postgres
```

### 3. Run the application

```bash
mvn spring-boot:run
```

Flyway will automatically create the tables and insert initial data on first startup.

## Swagger UI

Once the app is running, open your browser and go to:

```
http://localhost:8080/swagger-ui.html
```

All API endpoints are documented and executable from there.

## API Overview

| Resource | Base URL |
|----------|----------|
| Accommodations | `/api/accommodations` |
| Hosts | `/api/hosts` |
| Countries | `/api/countries` |

### Accommodation endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/accommodations` | List all accommodations |
| GET | `/api/accommodations/{id}` | Get accommodation by ID |
| POST | `/api/accommodations` | Add new accommodation |
| PUT | `/api/accommodations/{id}` | Update accommodation |
| DELETE | `/api/accommodations/{id}` | Delete (only allowed if condition is BAD) |
| PATCH | `/api/accommodations/{id}/rent` | Mark accommodation as rented |

### Example POST body for accommodation

```json
{
  "name": "Ohrid Lake View Room",
  "category": "ROOM",
  "hostId": 1,
  "numRooms": 2,
  "condition": "GOOD"
}
```

Valid values for `category`: `ROOM`, `HOUSE`, `FLAT`, `APARTMENT`, `HOTEL`, `MOTEL`  
Valid values for `condition`: `GOOD`, `BAD` (optional on create, defaults to `GOOD`)

## Notes

- Deleting an accommodation is only allowed if its `condition` is `BAD`.
- Marking as rented will return `409 Conflict` if the accommodation is already rented.
- Initial data (8 countries, 5 hosts, 8 accommodations) is loaded automatically via Flyway migration `V2`.
