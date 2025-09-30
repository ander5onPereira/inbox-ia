import { Request, Response, NextFunction } from "express";

export function notFoundHandler(req: Request, res: Response, next: NextFunction) {
  const error: any = new Error("Rota não encontrada");
  error.statusCode = 404;
  error.code = "NOT_FOUND";
  next(error); 
}