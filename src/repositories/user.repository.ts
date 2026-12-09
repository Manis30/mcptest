import type { User } from "../types/user.types.js";

const users: User[] = [
    {
        id: 1,
        name: "Arun",
        email: "arun@example.com",
        role: "TRAINER"
    },
    {
        id: 2,
        name: "Kumar",
        email: "kumar@example.com",
        role: "TRAINEE"
    }
];

export const userRepository = {
    async findAll(): Promise<User[]> {
        return users;
    },

    async findById(id: number): Promise<User | null> {
        return users.find(user => user.id === id) ?? null;
    }
};