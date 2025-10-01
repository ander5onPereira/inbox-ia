# ======================
# Etapa 1: Base Node + Python
# ======================
FROM python:3.10-slim AS base

# instalar Node.js no container Python
RUN apt-get update && apt-get install -y \
  curl \
  gnupg \
  build-essential \
  && curl -fsSL https://deb.nodesource.com/setup_18.x | bash - \
  && apt-get install -y nodejs \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# instalar dependências Python
RUN pip install --no-cache-dir nltk PyPDF2 \
  && python -m nltk.downloader stopwords wordnet


# ======================
# Etapa 2: Desenvolvimento
# ======================
FROM base AS dev

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
