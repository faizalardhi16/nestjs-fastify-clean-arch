import { Module, Global } from "@nestjs/common";
import * as dotenv from "dotenv";
dotenv.config();

@Global()
@Module({
  providers: [
    {
      provide: "DATABASE_CONFIG",
      useValue: {
        type: process.env.DATABASE_TYPE || "mysql",
        host: process.env.DB_HOST || "localhost",
        port: parseInt(process.env.DB_PORT || "3306"),
        username: process.env.DB_USER || "root",
        password: process.env.DB_PASSWORD || "root",
        database: process.env.DB_NAME || "app_db",
        mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017",
        mongoDbName: process.env.MONGO_DB_NAME || "app_db",
      },
    },
  ],
  exports: ["DATABASE_CONFIG"],
})
export class ConfigModule {}
