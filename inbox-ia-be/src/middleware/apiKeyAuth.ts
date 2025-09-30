import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';
import { VITE_API_KEY } from '../utils/env';


export const apiKeyAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const apiKey = req.headers['x-api-key'];
  const secret =VITE_API_KEY ;
  
  if (!apiKey || typeof apiKey !== 'string') {
    return next(new AppError('API Key não fornecida.', 401, 'API_KEY_MISSING'));
  }

  if (!secret) {
    return next(
      new AppError('Tenant não encontrado.', 403, 'X_API_KEY_NOT_FOUND')
    );
  }

  if (secret!==apiKey) {
    return next(
      new AppError('API Key invalida.', 401, 'X_API_KEY_NOT_FOUND')
    );
  }

  next();
};
