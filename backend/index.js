const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Fetch all records ordered by newest first
app.get("/api/items", (req, res) => {
  try {
    const items = db
      .prepare("SELECT * FROM items ORDER BY datetime(created_at) DESC, id DESC")
      .all();
    res.json(items);
  } catch (err) {
    console.error("Error fetching items:", err);
    res.status(500).json({ error: "Failed to fetch items" });
  }
});

// Create a new record
app.post("/api/items", (req, res) => {
  const { title, category, subcategory, steps, author } = req.body || {};

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Field 'title' is required and must be a non-empty string." });
  }

  try {
    const stmt = db.prepare(`
      INSERT INTO items (title, category, subcategory, steps, author)
      VALUES (?, ?, ?, ?, ?)
    `);

    const info = stmt.run(
      title.trim(),
      typeof category === "string" && category.trim() ? category.trim() : "Tech",
      typeof subcategory === "string" && subcategory.trim() ? subcategory.trim() : "Computers",
      typeof steps === "string" ? steps.trim() : "",
      typeof author === "string" && author.trim() ? author.trim() : "Community Member"
    );

    const created = db.prepare("SELECT * FROM items WHERE id = ?").get(info.lastInsertRowid);
    res.status(201).json(created);
  } catch (err) {
    console.error("Error creating item:", err);
    res.status(500).json({ error: "Failed to create item" });
  }
});

// Delete a record by ID
app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid item ID." });
  }

  try {
    const info = db.prepare("DELETE FROM items WHERE id = ?").run(id);
    if (info.changes === 0) {
      return res.status(404).json({ error: "Item not found." });
    }
    res.json({ deleted: true, id });
  } catch (err) {
    console.error("Error deleting item:", err);
    res.status(500).json({ error: "Failed to delete item" });
  }
});

app.listen(PORT, () => {
  console.log(`FixShare backend server running on http://localhost:${PORT}`);
});
