import type { McpServer } from "@modelcontextprotocol/server";
import { registerUserTools } from "./user.tools";

export function registerTools(server: McpServer) {
    registerUserTools(server);
}