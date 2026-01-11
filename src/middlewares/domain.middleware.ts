import { Request, Response, NextFunction } from "express";

export function allowDomain(req: Request, res: Response, next: NextFunction) {

  // Permitir swagger siempre
  if (req.path.startsWith("/docs")) {
    return next();
  }

  const origin = req.headers.origin;

  if (!origin || !origin.includes("example.com")) {
    return res.status(403).json({ message: "Forbidden domain" });
  }

  next();
}
