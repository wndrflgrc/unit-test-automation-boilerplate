"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserServiceImpl = void 0;
class UserServiceImpl {
    constructor() {
        this.users = new Map();
        this.nextId = 1;
    }
    async getUser(id) {
        const user = this.users.get(id);
        if (!user) {
            throw new Error(`User ${id} not found`);
        }
        return user;
    }
    async createUser(name, email) {
        if (!name || !email) {
            throw new Error('Name and email are required');
        }
        const user = {
            id: String(this.nextId++),
            name,
            email,
        };
        this.users.set(user.id, user);
        return user;
    }
    async updateUser(id, data) {
        const user = await this.getUser(id);
        const updated = { ...user, ...data, id };
        this.users.set(id, updated);
        return updated;
    }
    async deleteUser(id) {
        const exists = this.users.has(id);
        if (!exists) {
            throw new Error(`User ${id} not found`);
        }
        this.users.delete(id);
    }
}
exports.UserServiceImpl = UserServiceImpl;
