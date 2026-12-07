
const API_BASE_URL =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
        ? "http://localhost:3001/api"
        : "https://skills-swap-api-landyn.onrender.com/api";

async function fetchSkills() {
    try {
        const response = await fetch(`${API_BASE_URL}/skills`);

        if (!response.ok) {
            throw new Error("Failed to fetch skills");
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching skills:", error);
        throw error;
    }
}

async function createSkill(skillData) {
    try {
        const response = await fetch(`${API_BASE_URL}/skills`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(skillData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Failed to create skill");
        }

        return await response.json();
    } catch (error) {
        console.error("Error creating skill:", error);
        throw error;
    }
}

window.apiService = { fetchSkills, createSkill };
