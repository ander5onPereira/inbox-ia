<h1 align="center">
  Desafio Técnico – Desenvolvimento
</h1>

<br>

<p align="center">
  <img alt="Inbox-ia" src=".github/aplication.png" width="100%">
</p>

## ✨ Tecnologias

Esse projeto foi desenvolvido com as seguintes tecnologias:

- [React JS](https://pt-br.reactjs.org/)
- [Typescript](https://www.typescriptlang.org/)
- [Tailwindcss](https://tailwindcss.com/)
- [Docker](https://www.docker.com/)
- [python](https://www.python.org/)
- [NodeJs](https://nodejs.org/pt)

## 💻 Projeto

Aplicação foi desenvolvida como Desafio Técnico no mes de Outubro de 2025.

## 📚 Descrição

Estamos criando uma **solução digital para uma grande empresa** do setor financeiro que lida com um **alto volume de emails diariamente**. Esses emails podem ser mensagens solicitando um status atual sobre uma requisição em andamento, compartilhando algum arquivo ou até mesmo mensagens improdutivas, como desejo de feliz natal ou perguntas não relevantes.

Nosso **objetivo é automatizar a leitura e classificação desses emails** e sugerir classificações e respostas automáticas de acordo com o teor de cada email recebido, **liberando tempo da equipe** para que não seja mais necessário ter uma pessoa fazendo esse trabalho manualmente.

## 🚀 Modo executar os projetos

Acesse o diretorio do diretorio do projeto

Crie o arquivo:

> .env

```json
  API_URL=
  MODEL_OPENAI=
  OPENAI_API_KEY=

  DISCORD_TOKEN=
  DISCORD_ID_CHANNEL=
  DISCORD_ID_CHANNEL_LOG=

  VITE_API_KEY=

  PORT=
```

> chaves extras é as do discord, ele é utilizado para realizar um pequeno monitoramento via bot do discord.

> Estou utilizando a api de ia da openrouter, ela utiliza da mesma lib da openai.

Após criado o arquivo .env, basta executar algum dos comandos abaixo:

Para iniciar o projeto, basta executar o seguinte comando:

```bash
docker-compose up --build
```

Após o primeito build pode ser executado mais rapidamente usando comando:

```bash
docker-compose up -d
```

Para parar o projeto, basta executar o seguinte comando:

```bash
docker-compose stop
```

Para excluir o ambiente do docker, basta executar o seguinte comando:

```bash
docker-compose down
```

## Árvore de pastas

```bash
inbox-ia-be/
├─ .vscode/
│  └─ settings.json
├─ src/
│  ├─ controllers/
│  │  └─ start.controller.ts
│  ├─ middleware/
│  │  ├─ apiKeyAuth.ts
│  │  ├─ errorHandler.ts
│  │  ├─ errorNotFound.ts
│  │  └─ upload.ts
│  ├─ routes/
│  │  └─ start.routes.ts
│  ├─ services/
│  │  └─ start.service.ts
│  ├─ utils/
│  │  ├─ AppError.ts
│  │  ├─ DiscordClient.ts
│  │  ├─ env.ts
│  │  ├─ nlp_preprocess.py
│  │  └─ requirements.txt
│  ├─ app.ts
│  └─ server.ts
├─ uploads/
├─ .env
├─ .env.example
├─ .gitignore
├─ docker-compose.yml
├─ Dockerfile
├─ package-lock.json
├─ package.json
├─ README.md
└─ tsconfig.json

```
