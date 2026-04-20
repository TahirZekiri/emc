# EMC Labs 1 & 2 - Accommodation Rental API

Spring Boot REST API for managing rental accommodations.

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

Open `src/main/resources/application.properties` and update if your credentials differ:

```properties
spring.datasource.username=postgres
spring.datasource.password=postgres
```

### 3. Run the application

```bash
mvn spring-boot:run
```

Flyway automatically runs all migrations (V1–V6) on first startup:
- **V1** — creates tables (countries, hosts, accommodations)
- **V2** — inserts initial data
- **V3** — adds `available_rooms` column
- **V4** — creates `activity_log` table
- **V5** — creates `accommodation_summary` database view
- **V6** — creates `accommodation_stats` materialized view

## Swagger UI

```
http://localhost:8080/swagger-ui.html
```

## API Reference

### Accommodations `/api/accommodations`

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Paginated list with filters (see below) |
| GET | `/{id}` | Get by ID — uses EntityGraph (single SQL join) |
| GET | `/projections/short` | Short projection: id, name, category, numRooms, availableRooms |
| GET | `/projections/detailed` | Detailed projection: + host name/surname and country |
| POST | `/` | Add new accommodation |
| PUT | `/{id}` | Update accommodation |
| DELETE | `/{id}` | Delete (only if condition = BAD) |
| PATCH | `/{id}/rent` | Rent one room — fires events, writes activity log |

#### Paginated list query params

| Param | Type | Description |
|-------|------|-------------|
| `category` | enum | ROOM, HOUSE, FLAT, APARTMENT, HOTEL, MOTEL |
| `hostId` | Long | Filter by host |
| `countryId` | Long | Filter by host's country |
| `minRooms` | Integer | Minimum total rooms |
| `maxRooms` | Integer | Maximum total rooms |
| `hasAvailableRooms` | Boolean | `true` = only show where availableRooms > 0 |
| `page` | Integer | Page number (0-based, default 0) |
| `size` | Integer | Page size (default 10) |
| `sort` | String | e.g. `name,asc` or `createdAt,desc` |

#### Example POST body

```json
{
  "name": "Ohrid Lake View Room",
  "category": "ROOM",
  "hostId": 1,
  "numRooms": 2,
  "condition": "GOOD"
}
```

Valid `category` values: `ROOM`, `HOUSE`, `FLAT`, `APARTMENT`, `HOTEL`, `MOTEL`  
Valid `condition` values: `GOOD`, `BAD` (optional on create, defaults to `GOOD`)

### Hosts `/api/hosts`

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | List all |
| GET | `/{id}` | Get by ID |
| POST | `/` | Create |
| PUT | `/{id}` | Update |
| DELETE | `/{id}` | Delete |

### Countries `/api/countries`

Same CRUD as hosts.

### Views `/api/accommodation-views`

| Method | Path | Description |
|--------|------|-------------|
| GET | `/summary` | Reads from DB view — id, name, category, rooms, host full name, country |
| GET | `/stats` | Reads from materialized view — stats per category (total count, total/avg rooms) |

The materialized view refreshes automatically every 60 seconds (configurable via `app.materialized-view.refresh-interval-ms` in `application.properties`).

### Activity Log `/api/activity-log`

| Method | Path | Description |
|--------|------|-------------|
| GET | `/?page=0&size=20` | Paginated log of all rental events |

Every `PATCH /{id}/rent` call writes to the log:
- `RENTED` — always
- `FULLY_OCCUPIED` — additionally, if `availableRooms` drops to 0

## Key architectural concepts demonstrated

| Concept | Where |
|---------|-------|
| Layered architecture | model → repository → service (interface+impl) → web |
| Pagination + filtering | `GET /api/accommodations` via `Specification` + `Pageable` |
| Interface projections | `AccommodationShortProjection`, `AccommodationDetailedProjection` |
| EntityGraph (N+1 avoidance) | `GET /api/accommodations/{id}` |
| Database View | `/api/accommodation-views/summary` |
| Materialized View | `/api/accommodation-views/stats` |
| Scheduled refresh | `MaterializedViewRefreshScheduler` every 60s |
| Spring Events | `AccommodationRentedEvent`, `AccommodationFullyOccupiedEvent` |
| Event Listener | `AccommodationEventListener` → writes to `activity_log` |
| DTO validation | `@NotBlank`, `@NotNull`, `@Min` on all request DTOs |
| Exception handling | `@RestControllerAdvice` → 404 / 400 / 409 responses |
