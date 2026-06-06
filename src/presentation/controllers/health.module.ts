import { Module, Controller, Get } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";

@ApiTags("Health")
@Controller("health")
export class HealthController {
  @Get()
  check() {
    return { status: "healthy", service: "nestjs-fastify-clean-arch", version: "1.0.0" };
  }
}

@Module({ controllers: [HealthController] })
export class HealthModule {}
