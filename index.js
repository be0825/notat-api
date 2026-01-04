import express from "express";
import { v4 as uuid } from "uuid"; // samme som const { v4: uuid } = require("uuid");

const app = express();
app.use(express.json());
const PORT = 3000;
let notes = [];

//tester at jeg klarer å sette opp en server
app.get("/test", (req, res) => {
  //handler. run this function when the route is requested
  res.status(200).send("text to send for testing");
});

// opprette notat (POST)

app.post("/notes", (req, res) => {
  const { title, content, category, tags = [] } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title og content er påkrevd" });
  }

  const newNote = {
    id: uuid(),
    title,
    content,
    category,
    tags,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

// Liste, søk og sortering

app.get("/notes", (req, res) => {
  const { q, sort = "desc" } = req.query;

  let result = [...notes];

  // Søk
  if (q) {
    const query = q.toLowerCase();
    result = result.filter(
      (note) =>
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query) ||
        note.category?.toLowerCase().includes(query)
    );
  }

  // Sortering
  result.sort((a, b) =>
    sort === "asc"
      ? new Date(a.createdAt) - new Date(b.createdAt)
      : new Date(b.createdAt) - new Date(a.createdAt)
  );

  res.json(result);
});

// Delvis oppdatering (PATCH)
// PATCH /notes/:id

app.patch("/notes/:id", (req, res) => {
  const note = notes.find((n) => n.id === req.params.id);

  if (!note) {
    return res.status(404).json({ error: "Notat ikke funnet" });
  }

  const allowedFields = ["title", "content", "category", "tags"];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      note[field] = req.body[field];
    }
  });

  note.updatedAt = new Date();
  res.json(note);
});

// slette notat
// DELETE /notes/:id

app.delete("/notes/:id", (req, res) => {
  const index = notes.findIndex((n) => n.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: "Notat ikke funnet" });
  }

  notes.splice(index, 1);
  res.status(204).end();
});

// starte serveren

app.listen(PORT, () =>
  console.log(`Serveren er live på http://localhost:${PORT}`)
);
