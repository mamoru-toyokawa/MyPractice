import { createServer } from "node:http";
import { stringify } from "node:querystring";
import type { Item } from "../../shared/tssrc/types.js"

const PORT: number = 3000;

const server = createServer((req, res) => {
    if(
        req.method === "GET" &&
        req.url === "/api/health"
    ) {
        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            status: "ok" 
        }));

        return;
    };

    res.writeHead(400);
    res.end("Not Found");
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
});

const item: Item = {
    id: "item-1",
    name: "Chicken",
    quantity: 20
}