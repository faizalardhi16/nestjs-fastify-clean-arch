import { Module } from "@nestjs/common";
import { ConfigModule } from "./infrastructure/database/config.module";
import { HealthModule } from "./presentation/controllers/health.module";
import { UserModule } from "./presentation/controllers/user.module";

@Module({
  imports: [ConfigModule, HealthModule, UserModule],
})
export class AppModule {}
