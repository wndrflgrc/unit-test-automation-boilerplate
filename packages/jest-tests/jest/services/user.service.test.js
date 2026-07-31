"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_service_1 = require("../services/user.service");
describe('UserService', () => {
    let userService;
    beforeEach(() => {
        userService = new user_service_1.UserServiceImpl();
    });
    describe('createUser', () => {
        it('should create a user with valid data', async () => {
            const user = await userService.createUser('John Doe', 'john@example.com');
            expect(user).toHaveProperty('id');
            expect(user.name).toBe('John Doe');
            expect(user.email).toBe('john@example.com');
        });
        it('should throw error when name is missing', async () => {
            await expect(userService.createUser('', 'john@example.com')).rejects.toThrow('Name and email are required');
        });
        it('should throw error when email is missing', async () => {
            await expect(userService.createUser('John Doe', '')).rejects.toThrow('Name and email are required');
        });
        it('should auto-increment user IDs', async () => {
            const user1 = await userService.createUser('User 1', 'user1@example.com');
            const user2 = await userService.createUser('User 2', 'user2@example.com');
            expect(Number(user2.id)).toBeGreaterThan(Number(user1.id));
        });
    });
    describe('getUser', () => {
        it('should retrieve a user by ID', async () => {
            const created = await userService.createUser('Jane Doe', 'jane@example.com');
            const retrieved = await userService.getUser(created.id);
            expect(retrieved).toEqual(created);
        });
        it('should throw error when user not found', async () => {
            await expect(userService.getUser('nonexistent')).rejects.toThrow('User nonexistent not found');
        });
    });
    describe('updateUser', () => {
        it('should update user data', async () => {
            const user = await userService.createUser('Old Name', 'old@example.com');
            const updated = await userService.updateUser(user.id, {
                name: 'New Name',
                email: 'new@example.com',
            });
            expect(updated.name).toBe('New Name');
            expect(updated.email).toBe('new@example.com');
            expect(updated.id).toBe(user.id);
        });
        it('should throw error when updating nonexistent user', async () => {
            await expect(userService.updateUser('nonexistent', { name: 'Test' })).rejects.toThrow('User nonexistent not found');
        });
    });
    describe('deleteUser', () => {
        it('should delete a user', async () => {
            const user = await userService.createUser('To Delete', 'delete@example.com');
            await userService.deleteUser(user.id);
            await expect(userService.getUser(user.id)).rejects.toThrow('User');
        });
        it('should throw error when deleting nonexistent user', async () => {
            await expect(userService.deleteUser('nonexistent')).rejects.toThrow('User nonexistent not found');
        });
    });
});
