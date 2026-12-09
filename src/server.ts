import { McpServer } from "@modelcontextprotocol/server";
import { registerTools } from "./tools/index";

export function createServer(): McpServer {

    const server = new McpServer({
        name: "user-mcp-server",
        version: "1.0.0"
    });

    registerTools(server);

    return server;
}