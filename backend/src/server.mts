import { createServer } from "node:http";
import { isValidCount } from "../../shared/tssrc/isValidCount.ts";
import { generateItems } from "./generateItem.mts";

const PORT: number = 3000;

const server = createServer((req, res) => {

    const url = new URL(
        req.url ?? "/",
        `http://localhost:${PORT}`
    );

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

    if(
        req.method === "GET" &&
        url.pathname === "/api/items"
    ) {
        const rawCount = url.searchParams.get("count");

        if(rawCount === null){
            res.writeHead(400, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                error: "Count is required"
            }))

            return;
        }

        const count: number = Number(rawCount);

        if(!isValidCount(count)){
            res.writeHead(400, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                error: "Invalid item count"
            }));

            return;
        }

        const items = generateItems(count);

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({ items }));

        return;
    }

    // Returns "Not Found when the request URL is not found "
    res.writeHead(404);
    res.end("Not Found");
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
});

