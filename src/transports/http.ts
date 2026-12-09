import { createMcpHandler } from "@modelcontextprotocol/server";
import { createMcpExpressApp } from "@modelcontextprotocol/express";
import { toNodeHandler } from "@modelcontextprotocol/node";

import { createServer } from "../server.js";

const app = createMcpExpressApp();

const handler = createMcpHandler(createServer);

const nodeHandler = toNodeHandler(handler);

app.all("/mcp", (req, res) => {
    void nodeHandler(req, res, req.body);
});

const PORT = Number(process.env.PORT || 3000);

app.listen(PORT, "127.0.0.1", () => {
    console.log(`MCP server running on port ${PORT}`);
});