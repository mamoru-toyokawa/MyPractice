import { createServer } from "node:http";

const PORT = 3000;

const server = createServer((req, res) => {
    const url = new URL(
        req.url ?? "/",
        "http://localhost"
    );

    if(
        req.method === "GET" &&
        url.pathname === "/api/health"
    )
})