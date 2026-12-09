import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createServer } from "../server.js";

export async function startStdio() {
    await serveStdio(createServer);
}