import { UserService } from "../modules/user/user.service";

const service = new UserService();

export const typeDefs = `#graphql
  type User {
    id: String
    name: String
  }

  type Query {
    user(id: String!): User
  }
`;

export const resolvers = {
  Query: {
    user: async (_: any, args: { id: string }) => {
      return service.findById(args.id);
    },
  },
};
