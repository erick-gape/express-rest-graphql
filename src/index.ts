import express from "express";
import { Server } from "./app/Server";
import { allowDomain } from "./middlewares/domain.middleware";
import userRoutes from "./modules/user/user.routes";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger/swagger";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { typeDefs, resolvers } from "./graphql/schema";
import { RequestHandler } from "express";

async function bootstrap() {
  const server = Server.getInstance();

  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await apolloServer.start();

  server.app.use(express.json());

  server.app.use(allowDomain);
  server.app.use("/users", userRoutes);

  server.app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  server.app.use(
    "/graphql",
    express.json(),
    expressMiddleware(apolloServer, {
      context: async ({ req }) => ({ req }),
    }) as unknown as RequestHandler
  );
  
  server.app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
  });
}

bootstrap();
