# NestJS Fastify Clean Architecture

Base project for **NestJS + Fastify** with **Clean Architecture** and configurable database support.

## Architecture
```
src/
├── domain/           # Entities, Repository interfaces
├── application/      # Use cases, DTOs (class-validator)
├── infrastructure/   # Database (TypeORM/Mongoose), Repository implementations
└── presentation/     # Controllers, Guards, Interceptors
```

## Quick Start
```bash
git clone https://github.com/faizalardhi16/nestjs-fastify-clean-arch.git
cd nestjs-fastify-clean-arch
cp .env.example .env
npm install
npm run start:dev
```

## Endpoints
| Method | Path | Description |
|--------|------|-------------|
| GET | /health | Health check |
| GET | /api/v1/users | List users |
| GET | /api/v1/users/:id | Get user |
| POST | /api/v1/users | Create user |
| PUT | /api/v1/users/:id | Update user |
| DELETE | /api/v1/users/:id | Delete user |
| GET | /docs | Swagger documentation |

## Docker
```bash
docker compose up -d
```

## License: MIT
