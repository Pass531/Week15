const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Staatilised failid (CSS, JS, pildid)
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  const jsonTee = path.join(__dirname, "data", "cv.json");
  const cvAndmed = JSON.parse(fs.readFileSync(jsonTee, "utf-8"));

  res.render("index", { cv: cvAndmed });
});

app.listen(PORT, () => {
  console.log(`Server töötab: http://localhost:${PORT}`);
});
