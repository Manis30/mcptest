import { startStdio } from "./transports/stdio";

startStdio().catch(error => {
    console.error("MCP server failed:", error);
    process.exit(1);
});