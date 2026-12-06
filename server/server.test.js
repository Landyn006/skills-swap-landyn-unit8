
process.env.DB_PATH = ":memory:";

const request = require("supertest");
const app = require("./server");
const db = require("./database");

describe("Skill Swap API", () => {
    beforeEach(() => {
        db.prepare("DELETE FROM skills").run();
    });

    afterAll(() => {
        db.close();
    });

    test("GET / returns API health message", async () => {
        const response = await request(app).get("/");

        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Skill Swap API is running!");
    });

    test("GET /api/skills returns all skills", async () => {
        db.prepare(`
            INSERT INTO skills (title, category, price, description)
            VALUES (?, ?, ?, ?)
        `).run("Python Tutoring", "Programming", 20, "Learn Python");

        const response = await request(app).get("/api/skills");

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].title).toBe("Python Tutoring");
    });

    test("POST /api/skills creates a new skill", async () => {
        const response = await request(app)
            .post("/api/skills")
            .send({
                title: "Guitar Lessons",
                category: "Music",
                price: 15,
                description: "Learn guitar basics"
            });

        expect(response.status).toBe(201);
        expect(response.body.title).toBe("Guitar Lessons");
        expect(response.body.id).toBeDefined();
    });

    test("POST /api/skills rejects missing information", async () => {
        const response = await request(app)
            .post("/api/skills")
            .send({ title: "Incomplete Skill" });

        expect(response.status).toBe(400);
        expect(response.body.error).toBeDefined();
    });

    test("POST /api/skills rejects negative prices", async () => {
        const response = await request(app)
            .post("/api/skills")
            .send({
                title: "Guitar Lessons",
                category: "Music",
                price: -10,
                description: "Learn guitar"
            });

        expect(response.status).toBe(400);
    });

    test("Unknown routes return 404", async () => {
        const response = await request(app).get("/api/unknown");

        expect(response.status).toBe(404);
        expect(response.body.error).toBe("Route not found.");
    });
});
