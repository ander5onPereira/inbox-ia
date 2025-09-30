import {
  API_URL,
  DISCORD_ID_CHANNEL,
  DISCORD_ID_CHANNEL_LOG,
  MODEL_OPENAI,
  OPENAI_API_KEY,
} from '../utils/env';
import { spawn } from 'child_process';
import { Request, Response } from 'express';
import fs from 'fs';
import OpenAI from 'openai';
import path from 'path';
import { StartService } from '../services/start.service';
import { AppError } from '../utils/AppError';
import { sendDiscordMessage } from '../utils/DiscordClient';

const openai = new OpenAI({
  baseURL: API_URL,
  apiKey: OPENAI_API_KEY,
});

const startService = new StartService();
export const getStart = async (_: Request, res: Response) => {
  try {
    const start = await startService.getAll();
    return res.json(start);
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ message: err.message });
    } else {
      throw new AppError('Erro na API.', 500, 'API_FETCH_ERROR');
    }
  }
};
export const postErrorFE = async (req: Request, res: Response) => {
  try {
    const body = req.body;
    if (!!DISCORD_ID_CHANNEL && typeof DISCORD_ID_CHANNEL === 'string') {
      void sendDiscordMessage(
        DISCORD_ID_CHANNEL,
        `📲 Erro Front End\n\`\`\`json\n${JSON.stringify(
          body,
          null,
          2
        )}\n\`\`\``
      );
    }
    return res.status(201).json({ message: 'OK' });
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({ message: err.message });
    } else {
      throw new AppError('Erro na API.', 500, 'API_FETCH_ERROR');
    }
  }
};
export const postStart = async (req: Request, res: Response) => {
  const filePath = req.file ? req.file.path : null;
  try {
    if (
      !!DISCORD_ID_CHANNEL_LOG &&
      typeof DISCORD_ID_CHANNEL_LOG === 'string'
    ) {
      void sendDiscordMessage(
        DISCORD_ID_CHANNEL_LOG,
        `🔛 INFO-LOG - ${new Date().toLocaleString('pt-BR', {
          timeZone: 'America/Sao_Paulo',
        })}`
      );
    }
    const { emailText } = req.body;

    const scriptPath = path.join(__dirname, '../utils/nlp_preprocess.py');

    const python = spawn('python3', [scriptPath], {
      cwd: process.cwd(),
    });
    let output = '';

    python.stdout.on('data', (data) => (output += data.toString()));
    python.stderr.on('data', (data) =>
      console.error('Python error:', data.toString())
    );

    python.on('close', async () => {
      let result;
      try {
        result = JSON.parse(output);
      } catch (err) {
        console.error('Erro ao parsear JSON do Python:', err);
        return res
          .status(500)
          .json({ error: 'Erro no processamento do Python' });
      }

      const cleanText = result.clean_text;

      try {
        const aiResponse = await openai.chat.completions.create({
          model: MODEL_OPENAI || '',
          messages: [
            {
              role: 'system',
              content:
                "Você é um assistente inteligente especializado em classificar emails corporativos para uma grande empresa do setor financeiro. Seu objetivo é analisar cada email recebido e determinar se ele é PRODUTIVO (mensagens que requerem ação, atualização de status, envio de documentos ou respostas relevantes) ou IMPRODUTIVO (mensagens como cumprimentos, felicitações, perguntas irrelevantes ou conteúdo que não exige ação).Para cada email, forneça apenas a classificação (PRODUTIVO ou IMPRODUTIVO), uma breve explicação de 1-2 linhas e uma possivel indicando por que a mensagem se encaixa naquela categoria e de uma possivel mensagem de resposta para o email. Seja claro, objetivo e profissional. Me de o retorno em json com as chaves obrigatoriamente 'category', 'message' e 'response'.",
            },
            { role: 'user', content: cleanText },
          ],
          max_tokens: 150,
        });

        const classification = aiResponse.choices[0].message?.content || '';
        const result = JSON.parse(classification);

        if (filePath) fs.unlink(filePath, (err) => err && console.error(err));
        return res.status(200).json(result);
      } catch (err) {
        if (filePath) fs.unlink(filePath, (err) => err && console.error(err));
        console.error('Erro ao chamar a IA:', err);
        res.status(500).json({ error: 'Erro ao processar a IA' });
      }
    });

    python.stdin.write(
      JSON.stringify({ text: emailText, file_path: filePath })
    );
    python.stdin.end();
  } catch (err) {
    console.error('Erro geral:', err);
    if (filePath) fs.unlink(filePath, (err) => err && console.error(err));
    res.status(500).json({ error: 'Erro geral' });
  }
};
