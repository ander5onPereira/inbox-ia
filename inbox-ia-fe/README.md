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
  VITE_API_URL=
  VITE_API_KEY=
```

- VITE_API_URL: URL da API
- VITE_API_KEY: Chave da API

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
inbox-ia-fe/
├─ .github/
│  └─ aplication.png
├─ .vscode/
│  └─ settings.json
├─ public/
│  └─ logo.svg
├─ src/
│  ├─ assets/
│  ├─ components/
│  │  ├─ ui/
│  │  │  ├─ button.tsx
│  │  │  ├─ dialog.tsx
│  │  │  ├─ input.tsx
│  │  │  └─ textarea.tsx
│  │  ├─ descriptionDialog.tsx
│  │  └─ errorBoundary.tsx
│  ├─ hooks/
│  │  └─ useForm.tsx
│  ├─ lib/
│  │  └─ utils.ts
│  ├─ pages/
│  │  └─ App.tsx
│  ├─ styles/
│  │  └─ index.css
│  ├─ utils/
│  │  └─ notifications/
│  │     └─ index.tsx
│  ├─ main.tsx
│  └─ vite-env.d.ts
├─ .env
├─ .env.example
├─ .gitignore
├─ 404.html
├─ components.json
├─ docker-compose.yml
├─ Dockerfile.dev
├─ Dockerfile.prod
├─ eslint.config.js
├─ index.html
├─ nginx.conf
├─ package-lock.json
├─ package.json
├─ README.md
├─ tsconfig.app.json
├─ tsconfig.json
├─ tsconfig.node.json
└─ vite.config.ts

```
