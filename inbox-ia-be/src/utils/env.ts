import dotenv from 'dotenv';

dotenv.config();

export const PORT = process.env.PORT || 3000;
export const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
export const VITE_API_KEY = process.env.VITE_API_KEY;
export const API_URL= process.env.API_URL;
export const MODEL_OPENAI= process.env.MODEL_OPENAI;
export const DISCORD_TOKEN= process.env.DISCORD_TOKEN;
export const DISCORD_ID_CHANNEL= process.env.DISCORD_ID_CHANNEL;
export const DISCORD_ID_CHANNEL_LOG= process.env.DISCORD_ID_CHANNEL_LOG;
