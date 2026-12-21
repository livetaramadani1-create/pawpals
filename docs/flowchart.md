# Flowchart – Algoritmi i shfaqjes së kafshëve

```mermaid
flowchart TD
    A([FILLIM]) --> B[Lexo kafshet nga localStorage]
    B --> C{A ekziston lista?}
    C -- Jo --> D[Perdor kafshet fillestare]
    C -- Po --> E[Perdor listen e ruajtur]
    D --> F[Lexo kerkimin dhe filtrin]
    E --> F
    F --> G[Vendos numeruesin ne zero]
    G --> H{Ka ende kafshe ne liste?}
    H -- Po --> I[Lexo kafshen tjeter]
    I --> J{Perputhet emri dhe lloji?}
    J -- Po --> K[Shfaq kartelen dhe rrit numeruesin]
    J -- Jo --> H
    K --> H
    H -- Jo --> L{Numeruesi eshte zero?}
    L -- Po --> M[Shfaq mesazhin pa rezultate]
    L -- Jo --> N[Perfundo shfaqjen]
    M --> O([FUND])
    N --> O
```

Skedari burimor: [`flowchart.mmd`](flowchart.mmd).
