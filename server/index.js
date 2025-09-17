const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();

app.use(cors());

const movies = JSON.parse(fs.readFileSync("server/movies_metadata.json"));

// List all movies (basic info)
app.get("/api/movies", (req, res) => {
  const simplified = movies.map((m) => ({
    id: m.id,
    title: m.title,
    tagline: m.tagline,
    vote_average: m.vote_average,
  }));
  res.json(simplified);
});

// Get single movie by ID (full details)
app.get("/api/movies/:id", (req, res) => {
  const movie = movies.find((m) => String(m.id) === req.params.id);
  if (movie) {
    res.json(movie);
  } else {
    res.status(404).json({ error: "Movie not found" });
  }
});

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});
