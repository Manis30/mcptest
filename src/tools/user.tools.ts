import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { userService } from "../services/user.service.js";

export function registerUserTools(server: McpServer) {

    // Tool 1: Get all users
    server.registerTool(
        "get_all_users",
        {
            description: "Retrieve all registered users",
            inputSchema: z.object({})
        },
        async () => {
            const users = await userService.getAllUsers();

            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify(users)
                    }
                ]
            };
        }
    );

    // Tool 2: Get a specific user
    server.registerTool(
        "get_user_by_id",
        {
            description: "Retrieve a specific user by their ID",

            inputSchema: z.object({
                id: z.number().int().positive()
                    .describe("The unique ID of the user")
            })
        },
        async ({ id }) => {
            const user = await userService.getUserById(id);

            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify(user)
                    }
                ]
            };
        }
    );
}