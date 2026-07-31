export interface User {
    id: string;
    name: string;
    email: string;
}
export interface UserService {
    getUser(id: string): Promise<User>;
    createUser(name: string, email: string): Promise<User>;
    updateUser(id: string, data: Partial<User>): Promise<User>;
    deleteUser(id: string): Promise<void>;
}
export declare class UserServiceImpl implements UserService {
    private users;
    private nextId;
    getUser(id: string): Promise<User>;
    createUser(name: string, email: string): Promise<User>;
    updateUser(id: string, data: Partial<User>): Promise<User>;
    deleteUser(id: string): Promise<void>;
}
