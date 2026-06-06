import { Provider } from "@nestjs/common";
import { DataSource } from "typeorm";
import { User } from "../../domain/entities/user.entity";

export const DATABASE_SOURCE = "DATABASE_SOURCE";

export const databaseProviders: Provider[] = [
  {
    provide: DATABASE_SOURCE,
    useFactory: async (config: any) => {
      if (config.type === "mongodb") {
        return null; // Use mongoose for MongoDB
      }
      const ds = new DataSource({
        type: config.type as any,
        host: config.host,
        port: config.port,
        username: config.username,
        password: config.password,
        database: config.database,
        entities: [User],
        synchronize: true,
      });
      await ds.initialize();
      console.log(`Connected to ${config.type}`);
      return ds;
    },
    inject: ["DATABASE_CONFIG"],
  },
];
