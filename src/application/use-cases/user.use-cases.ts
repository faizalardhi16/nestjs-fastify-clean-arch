import { Inject, Injectable, ConflictException, NotFoundException } from "@nestjs/common";
import { IUserRepository, USER_REPOSITORY } from "../../domain/repositories/user.repository";
import { CreateUserDto, UpdateUserDto } from "../dto/user.dto";

@Injectable()
export class UserUseCases {
  constructor(@Inject(USER_REPOSITORY) private repo: IUserRepository) {}

  async getUsers(skip = 0, limit = 100) { return this.repo.findAll(skip, limit); }
  async getUser(id: number) {
    const user = await this.repo.findById(id);
    if (!user) throw new NotFoundException("User not found");
    return user;
  }
  async createUser(dto: CreateUserDto) {
    const existing = await this.repo.findByEmail(dto.email);
    if (existing) throw new ConflictException("Email already exists");
    return this.repo.create({ ...dto, isActive: true });
  }
  async updateUser(id: number, dto: UpdateUserDto) {
    const user = await this.repo.update(id, dto);
    if (!user) throw new NotFoundException("User not found");
    return user;
  }
  async deleteUser(id: number) {
    const deleted = await this.repo.delete(id);
    if (!deleted) throw new NotFoundException("User not found");
  }
}
