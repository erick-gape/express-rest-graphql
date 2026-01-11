import { Request, Response } from "express";
import { UserService } from "./user.service";

const service = new UserService();

export class UserController {
  async getUser(req: Request, res: Response) {
    const id = String(req.params.id);

    if (!id) {
      return res.status(400).json({
        message: "ID is required",
      });
    }

    const user = await service.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(user);
  }
}
