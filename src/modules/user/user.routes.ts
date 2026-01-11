import { Router } from "express";
import { UserController } from "./user.controller";

const router = Router();
const controller = new UserController();

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Obtener usuario por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario encontrado
 */

router.get("/:id", controller.getUser);

export default router;