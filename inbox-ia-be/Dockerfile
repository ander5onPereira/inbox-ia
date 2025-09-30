# Etapa 1: Build Node
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Etapa 2: Runtime Node + Python
FROM python:3.10-slim

# instalar Node e dependências do sistema
RUN apt-get update && apt-get install -y \
  nodejs \
  npm \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copiar Node app
COPY --from=build /app /app

# Instalar dependências Node no runtime
RUN npm install --production

# Instalar dependências Python
RUN pip install nltk PyPDF2

# Baixar datasets necessários do nltk
RUN python -m nltk.downloader stopwords wordnet

EXPOSE 3000

CMD ["npm", "run", "dev"]
