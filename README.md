# Simple Job Portal 

## Concept
### Database
Used Database: SQLite (default)

For simplicity reason it's assumed, that only addresses in Germany are being processed. 

```mermaid
erDiagram
    COMPANIES ||--o{ USERS : ""
    COMPANIES ||--o{ JOB_OFFERS : ""
    USERS ||--o{ JOB_OFFERS : ""
    ADDRESSES ||--o{ COMPANIES : ""

    COMPANIES {
        int id PK
        string name UK
        text profile
        int address_id FK
    }
    
    ADDRESSES {
        int id PK
        string street
        string street_number
        string postal_code
        string city
    }

    USERS {
        int id PK
        string username UK
        string first_name
        string last_name
        text profile
        int company_id FK
        string role
    }

    JOB_OFFERS {
        int id PK
        string title
        text description
        date due_to
        string location
        int company_id FK
        int created_by FK
        string employment_type
    }
```

## Task
- [ ] Concept
  - [x] ERD
  - [ ] UML CLASS Diagram
  - [ ] Permission Matrix
- [x] Installation
- [ ] Application
  - [ ] Create Tables incl. relations
  - [ ] Create Controller
  - [ ] Create Routing
- [ ] Views
  - [ ] Create / Update Form
  - [ ] Overview 
  - [ ] Details
  
