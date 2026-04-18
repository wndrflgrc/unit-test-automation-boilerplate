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

export class UserServiceImpl implements UserService {
  private users: Map<string, User> = new Map();
  private nextId: number = 1;

  async getUser(id: string): Promise<User> {
    const user = this.users.get(id);
    if (!user) {
      throw new Error(`User ${id} not found`);
    }
    return user;
  }

  async createUser(name: string, email: string): Promise<User> {
    if (!name || !email) {
      throw new Error('Name and email are required');
    }

    const user: User = {
      id: String(this.nextId++),
      name,
      email,
    };

    this.users.set(user.id, user);
    return user;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User> {
    const user = await this.getUser(id);
    const updated = { ...user, ...data, id };
    this.users.set(id, updated);
    return updated;
  }

  async deleteUser(id: string): Promise<void> {
    const exists = this.users.has(id);
    if (!exists) {
      throw new Error(`User ${id} not found`);
    }
    this.users.delete(id);
  }
}
