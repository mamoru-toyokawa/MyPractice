import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ origin: "http://localhost:5174" }));

app.get("/api/items", (req,res) => {
    res.json({
        items: [
            { id: 1, name: "Apple"},
            { id: 2, name: "Orage"}
        ]
    });
});

app.get("/api/http-error", (req, res) => {
    res.status(500).json({
        error: "Simulated server error"
    });
});

app.get("api/array", (req, res) => {
    
})

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

