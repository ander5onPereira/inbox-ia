import { Request, Response, NextFunction } from 'express';

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  const status = err.statusCode || 500;
  const message = err.message || 'Erro interno do servidor';
  const code = err.code || 'INTERNAL_SERVER_ERROR';

  res.status(status).json({
    status,
    error: getStatusText(status),
    message,
    code,
    timestamp: new Date().toISOString(),
    path: req.originalUrl,
  });
}

function getStatusText(status: number) {
  const statusMap: { [key: number]: string } = {
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    404: 'Not Found',
    409: 'Conflict',
    422: 'Unprocessable Entity',
    500: 'Internal Server Error'
  };
  return statusMap[status] || 'Error';
}
