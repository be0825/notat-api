# Notat-API

Et enkelt REST API bygget med **Node.js og Express** for å opprette, organisere, søke, oppdatere og slette notater.

API-et er ment som et læringsprosjekt og bruker **in-memory lagring** (data forsvinner når serveren restartes).

---

### Forutsetninger

- Node.js v18+ (anbefalt)
- npm

---

### Installere avhengigheter

```bash
npm install
```

---

### Kjøre prosjektet

#### Produksjon

```bash
npm start
```

#### Utvikling (med auto-restart)

Bruk **nodemon**:

```bash
npm run dev
```

`package.json` scripts:

```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

Serveren starter som standard på:

```
http://localhost:3000
```

---

## Miljøvariabler

Prosjektet krever ingen miljøvariabler for å kjøre, men støtter følgende valgfrie:

| Variabel | Beskrivelse             | Default |
| -------- | ----------------------- | ------- |
| PORT     | Port serveren kjører på | 3000    |

---

## API-endepunkter

Alle endepunkter bruker **JSON**.

### Headers (for alle POST/PATCH)

```
Content-Type: application/json
```

---

### Opprett notat

**POST** `/notes`

Oppretter et nytt notat.

**Body (JSON):**

```json
{
  "title": "Handleliste",
  "content": "Melk og brød",
  "category": "Hjem",
  "tags": ["mat", "hverdag"]
}
```

**Respons:** `201 Created`

---

### Liste / søke / sortere notater

**GET** `/notes`

Lister alle notater.

#### Query-parametere (valgfritt):

| Parameter | Beskrivelse                                      |
| --------- | ------------------------------------------------ |
| `q`       | Søker i `title`, `content` og `category`         |
| `sort`    | `asc` (eldste først) eller `desc` (nyeste først) |

**Eksempel:**

```
GET /notes?q=jobb&sort=desc
```

**Respons:** `200 OK`

---

### Delvis oppdatere notat

**PATCH** `/notes/:id`

Oppdaterer ett eller flere felt i et eksisterende notat.

**Body (JSON – valgfri kombinasjon):**

```json
{
  "content": "Oppdatert innhold",
  "category": "Skole"
}
```

**Respons:** `200 OK`

---

### Slette notat

**DELETE** `/notes/:id`

Sletter et notat basert på ID.

**Respons:** `204 No Content`

---

## Datamodell (eksempel)

```json
{
  "id": "uuid",
  "title": "Eksempel",
  "content": "Notatinnhold",
  "category": "Generelt",
  "tags": ["tag1", "tag2"],
  "createdAt": "2026-01-02T18:30:00.000Z",
  "updatedAt": "2026-01-02T18:30:00.000Z"
}
```

---

## Testing

Opprettet notat med curl slik:

curl -X POST http://localhost:3000/notes \
 -H "Content-Type: application/json" \
 -d '{
"title": "Handleliste",
"content": "Melk, brød og ost",
"category": "Hjem",
"tags": ["mat", "hverdag"]
}'

Resultat: {"id":"baa4394e-2b91-4eff-bcab-83f8364f4af7","title":"Handleliste","content":"Melk, brød og ost","category":"Hjem","tags":["mat","hverdag"],"createdAt":"2026-01-04T16:48:41.810Z","updatedAt":"2026-01-04T16:48:41.810Z"}

Eksempel 2:

curl -X POST http://localhost:3000/notes \
 -H "Content-Type: application/json" \
 -d '{
"title": "Eksamen",
"content": "Les Node og Express",
"category": "Skole"
}'

Hente alle notater:

curl http://localhost:3000/notes

Søke i notater:

curl "http://localhost:3000/notes?q=skole"

Nyeste først:

curl "http://localhost:3000/notes?sort=desc"

Kombinert søk + sortering

curl "http://localhost:3000/notes?q=node&sort=asc"

Delvis oppdatering:

curl -X PATCH http://localhost:3000/notes/PUTT-INN-ID-HER \
 -H "Content-Type: application/json" \
 -d '{
"content": "Oppdatert notatinnhold",
"category": "Backend"
}'

Oppdatere kun ett felt:

curl -X PATCH http://localhost:3000/notes/PUTT-INN-ID-HER \
 -H "Content-Type: application/json" \
 -d '{
"title": "Ny tittel"
}'

Slette et notat:

curl -X DELETE http://localhost:3000/notes/PUTT-INN-ID-HER
