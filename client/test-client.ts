import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

async function main() {

    const client = new Client({
        name: "my-mcp-client",
        version: "1.0.0"
    });

    const transport = new StdioClientTransport({
        command: process.execPath,
        args: ["dist/index.js"]
    });

    try {

        // Step 1: Connect to MCP server
        await client.connect(transport);

        // Step 2: Discover available tools
        const { tools } = await client.listTools();

        console.log("Available tools:", tools);

        // Step 3: Execute a particular tool
        const result = await client.callTool({
            name: "get_user_by_id",
            arguments: {
                id: 1
            }
        });

        console.log("Tool result:", result);

    } finally {
        await client.close();
    }
}

main().catch(console.error);