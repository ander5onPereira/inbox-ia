import { NextFunction, Request, Response } from 'express';
import { sendDiscordMessage } from '../utils/DiscordClient';
import { DISCORD_ID_CHANNEL } from '../utils/env';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  const status = err.statusCode || 500;
  const message = err.message || 'Erro interno do servidor';
  const code = err.code || 'INTERNAL_SERVER_ERROR';


  const erroResponse = {
    status,
    error: getStatusText(status),
    message,
    code,
    timestamp: new Date().toISOString(),
    path: req.originalUrl,
  }
  if (!!DISCORD_ID_CHANNEL && typeof DISCORD_ID_CHANNEL === 'string') {
    void sendDiscordMessage(
      DISCORD_ID_CHANNEL,
      `❌ Erro na API\n\`\`\`json\n${JSON.stringify(erroResponse, null, 2)}\n\`\`\``
    );
  }

  res.status(status).json(erroResponse);
}

function getStatusText(status: number) {
  const statusMap: { [key: number]: string } = {
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    404: 'Not Found',
    409: 'Conflict',
    422: 'Unprocessable Entity',
    500: 'Internal Server Error',
  };
  return statusMap[status] || 'Error';
}
