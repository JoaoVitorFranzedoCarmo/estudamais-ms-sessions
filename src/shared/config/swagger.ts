export const swaggerSpec = {
  openapi: "3.0.0",
  info: {
    title: "Estuda+ - Microsservico de Sessoes",
    version: "1.0.0",
    description: "CRUD de sessoes de estudo (MongoDB + Mongoose)"
  },
  servers: [{ url: "/" }],
  paths: {
    "/api/sessions": {
      post: {
        summary: "Cria uma sessao de estudo",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateSession" }
            }
          }
        },
        responses: {
          "201": { description: "Sessao criada" },
          "400": { description: "Dados invalidos" }
        }
      },
      get: {
        summary: "Lista sessoes de um usuario",
        parameters: [
          {
            name: "userId",
            in: "query",
            required: true,
            schema: { type: "string" }
          }
        ],
        responses: {
          "200": { description: "Lista de sessoes" }
        }
      }
    },
    "/api/sessions/{id}": {
      get: {
        summary: "Busca sessao por id",
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } }
        ],
        responses: {
          "200": { description: "Sessao encontrada" },
          "404": { description: "Sessao nao encontrada" }
        }
      },
      patch: {
        summary: "Atualiza sessao",
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/UpdateSession" }
            }
          }
        },
        responses: {
          "200": { description: "Sessao atualizada" },
          "404": { description: "Sessao nao encontrada" }
        }
      },
      delete: {
        summary: "Remove sessao",
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } }
        ],
        responses: {
          "204": { description: "Sessao removida" },
          "404": { description: "Sessao nao encontrada" }
        }
      }
    }
  },
  components: {
    schemas: {
      CreateSession: {
        type: "object",
        required: ["userId", "theme", "durationMinutes"],
        properties: {
          userId: { type: "string" },
          theme: { type: "string" },
          durationMinutes: { type: "number" },
          score: { type: "number" }
        }
      },
      UpdateSession: {
        type: "object",
        properties: {
          theme: { type: "string" },
          durationMinutes: { type: "number" },
          score: { type: "number" }
        }
      }
    }
  }
};
