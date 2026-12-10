# Simple Job Portal 

## Concept
### Database
Used Database: SQLite (default)

```mermaid

erDiagram
    COMPANIES ||--o{ USERS : employs
    COMPANIES ||--o{ JOB_OFFERS : publishes
    USERS ||--o{ JOB_OFFERS : creates
    ADDRESSES o|--o{ COMPANIES : has

    COMPANIES {
        bigint id PK
        varchar name UK
        text profile "nullable"
        bigint address_id FK "nullable"
        timestamp created_at
        timestamp updated_at
    }

    ADDRESSES {
        bigint id PK
        varchar street
        varchar city
        varchar street_number
        varchar postal_code "max 5"
        timestamp created_at
        timestamp updated_at
    }

    USERS {
        bigint id PK
        varchar username UK
        varchar first_name "nullable"
        varchar last_name "nullable"
        text profile "nullable"
        varchar email UK
        timestamp email_verified_at "nullable"
        varchar password
        varchar role "default employee"
        varchar remember_token "nullable"
        bigint company_id "nullable"
        timestamp created_at
        timestamp updated_at
    }

    JOB_OFFERS {
        bigint id PK
        varchar title
        text description
        date due_to
        varchar location "nullable"
        bigint company_id FK
        bigint user_id FK
        timestamp created_at
        timestamp updated_at
    }

```

## Tech Stack
- Laravel 13.45
- PHP 8.3
- React
- shadcn/ui

## Comments
### Learnings
- Basics of Laravel
- Basics of PHP
- Basic routing
- Using React with Laravel
- The importance of consistency in naming conventions in Laravel
- MVC architecture
### Struggles
- Implementing CRUD functionality and working with routes
- Maintaining consistency
- Keeping track of all files
- Using Git consistently
### Use of AI
Used AI for frontend design, explanations, and debugging.

