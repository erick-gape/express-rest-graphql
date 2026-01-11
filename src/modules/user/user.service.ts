import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class UserService {
  async findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  }
}
