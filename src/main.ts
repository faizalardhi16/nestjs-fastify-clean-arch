import { NestFactory } from "@nestjs/core";
import { FastifyAdapter, NestFastifyApplication } from "@nestjs/platform-fastify";
import { ValidationPipe } from "@nestjs/common";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  // CORS
  app.enableCors({ origin: true, credentials: true });

  // Validation
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Swagger
  const config = new DocumentBuilder()
    .setTitle("NestJS Fastify Clean Architecture")
    .setDescription("Base API")
    .setVersion("1.0.0")
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("docs", app, document);

  await app.listen(process.env.APP_PORT || 3000, "0.0.0.0");
  console.log(`Server running on http://0.0.0.0:${process.env.APP_PORT || 3000}`);
  console.log(`Swagger docs at http://0.0.0.0:${process.env.APP_PORT || 3000}/docs`);
}
bootstrap();
