# Week Quote

Week Quote er en enkel nettside for sitater (quotes), laget som et ukesprosjekt for å lære hvordan frontend og backend snakker sammen.

## Hva kan du gjøre?

- Se **dagens quote** (den endrer seg etter hvilken dag i måneden det er)
- Få en **tilfeldig quote**
- Vise **alle quotes**
- **Finne** en quote med id
- **Legge til** en ny quote med tekst og forfatter
- **Slette** en quote med id

Alle quotes lagres i `backend/data.json`. Den fungerer som en liten database, så quotes du legger til er der fortsatt når serveren starter på nytt.

## Teknologi

- **Backend:** Node.js og Express
- **Frontend:** HTML, CSS og vanlig JavaScript (`fetch`)
- **Database:** en JSON-fil (`data.json`) som leses og skrives med `fs`

## Slik starter du prosjektet

1. Installer pakkene:
   ```
   npm install
   ```
2. Start serveren (fra prosjektmappen):
   ```
   npm run dev
   ```
3. Åpne [http://localhost:3000](http://localhost:3000) i nettleseren.

## Mappestruktur

```
week-quote/
├── backend/
│   ├── index.js     # serveren og alle routes
│   └── data.json    # alle quotes ("databasen")
├── frontend/
│   ├── index.html   # nettsiden
│   ├── css/         # stilen
│   └── js/app.js    # knappene og fetch mot serveren
└── package.json
```

## API (routes)

| Metode | Adresse | Hva den gjør |
|---|---|---|
| GET | `/quotes` | Henter alle quotes |
| GET | `/quotes/:id` | Henter én quote |
| POST | `/quotes` | Legger til en quote (`{ "text": "...", "author": "..." }`) |
| DELETE | `/quotes/:id` | Sletter en quote |
| GET | `/quote-of-the-day` | Henter dagens quote |
| GET | `/random-quote` | Henter en tilfeldig quote |
