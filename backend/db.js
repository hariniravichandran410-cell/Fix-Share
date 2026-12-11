const path = require("path");
const Database = require("better-sqlite3");

const dbPath = path.join(__dirname, "database.sqlite");
const db = new Database(dbPath);

// Enable WAL mode for better concurrency
db.pragma("journal_mode = WAL");

// Create initial table tailored to FixShare's data model
db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT DEFAULT 'Tech',
    subcategory TEXT DEFAULT 'Computers',
    steps TEXT DEFAULT '',
    author TEXT DEFAULT 'Community Member',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Seed 2 sample rows if the table is empty
const countRow = db.prepare("SELECT COUNT(*) AS count FROM items").get();
if (countRow.count === 0) {
  const insert = db.prepare(`
    INSERT INTO items (title, category, subcategory, steps, author)
    VALUES (@title, @category, @subcategory, @steps, @author)
  `);

  const seedItems = [
    {
      title: "Fix Windows 11 Wi-Fi Disconnecting Randomly",
      category: "Tech",
      subcategory: "Computers",
      steps: "1. Open Device Manager. 2. Expand Network adapters. 3. Right-click Wi-Fi adapter -> Properties -> Power Management. 4. Uncheck 'Allow the computer to turn off this device to save power'.",
      author: "Arjun K."
    },
    {
      title: "Resolve AC Water Leakage Inside Room",
      category: "Home Appliances",
      subcategory: "AC",
      steps: "1. Turn off AC power at the breaker. 2. Remove and clean the indoor air filter. 3. Flush the clogged drain pipe using a wet/dry vacuum or warm water.",
      author: "Priya S."
    }
  ];

  const insertMany = db.transaction((rows) => {
    for (const row of rows) {
      insert.run(row);
    }
  });

  insertMany(seedItems);
}

module.exports = db;
