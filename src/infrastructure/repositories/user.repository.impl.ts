import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";
import { DATABASE_SOURCE } from "../database/typeorm.provider";
import { IUserRepository } from "../../domain/repositories/user.repository";
import { User } from "../../domain/entities/user.entity";

@Injectable()
export class UserRepositoryImpl implements IUserRepository {
  private repo;
  constructor(@Inject(DATABASE_SOURCE) private ds: DataSource) {
    if (ds) this.repo = ds.getRepository(User);
  }

  async findAll(skip = 0, limit = 100) { return this.repo?.find({ skip, limit }) || []; }
  async findById(id: number) { return this.repo?.findOneBy({ id }) || null; }
  async findByEmail(email: string) { return this.repo?.findOneBy({ email }) || null; }
  async create(data: Partial<User>) { return this.repo?.save(this.repo.create(data)); }
  async update(id: number, data: Partial<User>) {
    await this.repo?.update(id, data);
    return this.findById(id);
  }
  async delete(id: number) {
    const result = await this.repo?.delete(id);
    return (result?.affected || 0) > 0;
  }
}
