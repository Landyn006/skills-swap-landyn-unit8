
const Database = require("better-sqlite3");
const path = require("path");

// Use an isolated database during tests.
const dbPath = process.env.DB_PATH || path.join(__dirname, "skillswap.db");

const db = new Database(dbPath);

// Create the skills table if it does not already exist.
db.exec(`
    CREATE TABLE IF NOT EXISTS skills (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        price REAL NOT NULL CHECK(price >= 0),
        description TEXT NOT NULL,
        provider TEXT DEFAULT 'Skill Swap member',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

module.exports = db;
