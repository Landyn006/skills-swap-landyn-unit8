
const express = require("express");
const cors = require("cors");
const skillRepository = require("./skillRepository");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.json({ message: "Skill Swap API is running!" });
});

// Retrieve all skills using the Repository Pattern
app.get("/api/skills", (req, res, next) => {
    try {
        const skills = skillRepository.getAll();
        res.json(skills);
    } catch (error) {
        next(error);
    }
});

// Add a new skill using the Repository Pattern
app.post("/api/skills", (req, res, next) => {
    try {
        const { title, category, price, description, provider } = req.body;

        // Validate required information
        if (
            typeof title !== "string" || !title.trim() ||
            typeof category !== "string" || !category.trim() ||
            typeof description !== "string" || !description.trim() ||
            price === undefined || price === null ||
            !Number.isFinite(Number(price)) || Number(price) < 0
        ) {
            return res.status(400).json({
                error: "Please provide a title, category, valid price, and description."
            });
        }

        const newSkill = skillRepository.create({
            title: title.trim(),
            category: category.trim(),
            price: Number(price),
            description: description.trim(),
            provider:
                typeof provider === "string" && provider.trim()
                    ? provider.trim()
                    : "Skill Swap member"
        });

        res.status(201).json(newSkill);
    } catch (error) {
        next(error);
    }
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({ error: "Route not found." });
});

// Centralized error handling
app.use((error, req, res, next) => {
    console.error("API error:", error);

    res.status(500).json({
        error: "An unexpected server error occurred."
    });
});

// Start server
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Skill Swap API running on port ${PORT}`);
    });
}

module.exports = app;
