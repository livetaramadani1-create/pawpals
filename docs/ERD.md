# ERD – Diagrami i databazës

```mermaid
 erDiagram
    USERS ||--o{ ADOPTION_REQUESTS : submits
    ANIMALS ||--o{ ADOPTION_REQUESTS : receives
    USERS ||--o{ FAVORITES : saves
    ANIMALS ||--o{ FAVORITES : is_saved

    USERS {
        INT user_id PK
        VARCHAR full_name
        VARCHAR email UK
        VARCHAR phone
        VARCHAR role
        TIMESTAMP created_at
    }
    ANIMALS {
        INT animal_id PK
        VARCHAR name
        VARCHAR species
        SMALLINT age_years
        VARCHAR sex
        VARCHAR status
        VARCHAR description
        VARCHAR photo_url
        TIMESTAMP created_at
    }
    ADOPTION_REQUESTS {
        INT request_id PK
        INT animal_id FK
        INT user_id FK
        VARCHAR message
        VARCHAR status
        TIMESTAMP created_at
    }
    FAVORITES {
        INT user_id PK, FK
        INT animal_id PK, FK
        TIMESTAMP created_at
    }
```

Skedari burimor i veçantë: [`ERD.mmd`](ERD.mmd). Modeli ka katër tabela, lidhjet 1:N dhe lidhjen N:M përmes `FAVORITES`.
