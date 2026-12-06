
const db = require("./database");

// Repository Pattern: keeps database operations separate from API routes.
const skillRepository = {
    getAll() {
        return db.prepare(
            "SELECT * FROM skills ORDER BY id DESC"
        ).all();
    },

    create(skill) {
        const result = db.prepare(`
            INSERT INTO skills (title, category, price, description, provider)
            VALUES (?, ?, ?, ?, ?)
        `).run(
            skill.title,
            skill.category,
            skill.price,
            skill.description,
            skill.provider
        );

        return db.prepare(
            "SELECT * FROM skills WHERE id = ?"
        ).get(result.lastInsertRowid);
    }
};

module.exports = skillRepository;
