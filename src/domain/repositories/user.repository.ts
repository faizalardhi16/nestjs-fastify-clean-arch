import { User } from "../entities/user.entity";

export interface IUserRepository {
  findAll(skip?: number, limit?: number): Promise<User[]>;
  findById(id: number): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(user: Partial<User>): Promise<User>;
  update(id: number, data: Partial<User>): Promise<User | null>;
  delete(id: number): Promise<boolean>;
}

export const USER_REPOSITORY = "IUserRepository";
