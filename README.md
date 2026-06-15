# estudamais-ms-sessions

Microsservico de sessoes de estudo do Estuda+, responsavel pelo CRUD de sessoes (tema, duracao, nota e indice de eficiencia).

## Stack

- Node.js + TypeScript + Express
- MongoDB + Mongoose
- Zod (validacao)
- Swagger UI (`/docs`)

## Arquitetura

Vertical Slice + Clean Architecture:

```
src/
├── server.ts
├── shared/
│   ├── types/result.ts
│   ├── middleware/errorHandler.ts
│   ├── infra/database.ts
│   └── config/swagger.ts
└── features/
    └── sessions/
        ├── sessions.types.ts       domain
        ├── sessions.domain.ts      funcoes puras (efficiency index)
        ├── sessions.schema.ts      validacao Zod
        ├── sessions.model.ts       schema Mongoose
        ├── sessions.repository.ts  ISessionRepository + MongoSessionRepository
        ├── sessions.service.ts     use cases
        └── sessions.routes.ts      controllers HTTP
```

## Variaveis de Ambiente

```
PORT=4001
MONGODB_URI=mongodb://localhost:27017/estudamais_sessions
FRONTEND_ORIGIN=http://localhost:5173
```

## Rodando

```bash
npm install
npm run dev
```

## Endpoints

| Metodo | Path | Descricao |
|--------|------|-----------|
| POST | `/api/sessions` | Cria sessao |
| GET | `/api/sessions?userId=` | Lista sessoes do usuario |
| GET | `/api/sessions/:id` | Busca sessao por id |
| PATCH | `/api/sessions/:id` | Atualiza sessao |
| DELETE | `/api/sessions/:id` | Remove sessao |
| GET | `/health` | Health check |
| GET | `/docs` | Swagger UI |

## Docker

```bash
docker build -t estudamais-ms-sessions .
docker run -p 4001:4001 --env-file .env estudamais-ms-sessions
```

## Equipe

Fernando Chociai  
Gabriel Coltre  
João Marcelo  
João Vitor Franzedo Carmo  
Leander Hallu  

PUCPR — Projeto PJBL 2026
