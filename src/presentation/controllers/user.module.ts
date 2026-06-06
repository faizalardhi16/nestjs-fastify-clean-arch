import { Module, Controller, Get, Post, Put, Delete, Body, Param, Query } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { UserUseCases } from "../../application/use-cases/user.use-cases";
import { CreateUserDto, UpdateUserDto } from "../../application/dto/user.dto";
import { UserRepositoryImpl } from "../../infrastructure/repositories/user.repository.impl";
import { databaseProviders, DATABASE_SOURCE } from "../../infrastructure/database/typeorm.provider";
import { USER_REPOSITORY } from "../../domain/repositories/user.repository";

@ApiTags("Users")
@Controller("api/v1/users")
export class UserController {
  constructor(private uc: UserUseCases) {}

  @Get() list(@Query("skip") skip = 0, @Query("limit") limit = 100) { return this.uc.getUsers(+skip, +limit); }
  @Get(":id") get(@Param("id") id: string) { return this.uc.getUser(+id); }
  @Post() create(@Body() dto: CreateUserDto) { return this.uc.createUser(dto); }
  @Put(":id") update(@Param("id") id: string, @Body() dto: UpdateUserDto) { return this.uc.updateUser(+id, dto); }
  @Delete(":id") delete(@Param("id") id: string) { return this.uc.deleteUser(+id); }
}

@Module({
  controllers: [UserController],
  providers: [...databaseProviders, UserRepositoryImpl, UserUseCases, {
    provide: USER_REPOSITORY,
    useExisting: UserRepositoryImpl,
  }],
})
export class UserModule {}
