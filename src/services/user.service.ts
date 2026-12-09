import { userRepository } from "../repositories/user.repository.js";

export const userService = {
    async getAllUsers() {
        return userRepository.findAll();
    },

    async getUserById(id: number) {
        const user = await userRepository.findById(id);

        if (!user) {
            throw new Error("User not found");
        }

        return user;
    }
};