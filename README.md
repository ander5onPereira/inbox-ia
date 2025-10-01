<h1 align="center">
  Desafio Técnico – Desenvolvimento
</h1>

<br>

<p align="center">
  <img alt="inbox-ia" src=".github/aplication.png" width="100%">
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

## 📝 Requisitos do projeto

**1. Interface Web (HTML)**

**Formulário de Upload:**

- Permitir o upload de arquivos de email em formatos .txt ou .pdf ou a inserção direta de texto de emails.
- Botão para enviar o documento/email para processamento.

**Exibição dos Resultados:**

- Mostrar a categoria atribuída ao email (Produtivo ou Improdutivo).
- Exibir a resposta automática sugerida pelo sistema.

**2. Backend em Python**

**Leitura e Processamento:**

- Desenvolver um script em Python que leia o conteúdo dos emails enviados.
- Utilizar técnicas de processamento de linguagem natural (NLP) para pré-processar o texto (remoção de stop words, stemming/lemmatização, etc.).

**Classificação e Resposta:**

- Implementar um algoritmo de classificação que categorize o conteúdo em **Produtivo** ou **Improdutivo**.
- Utilizar uma API de AI (como Hugging Face Transformers, OpenAI GPT, ou outra de sua preferência) para:

**Classificação:**

- Determinar a categoria do email.

**Geração de Resposta:**

- Sugerir uma resposta automática adequada à categoria identificada.

**Integração com a Interface Web:**

- Conectar o backend com a interface HTML para receber entradas e exibir resultados.

**3. Hospedagem na Nuvem**

**Deploy da Aplicação:**

- Hospedar a aplicação web em uma plataforma de nuvem gratuita (como Heroku, Vercel, AWS Free Tier, Google Cloud Platform, etc.) e disponibilizar um link online e funcional para que o time da AutoU ou usuários externos possam acessar e testar o funcionamento da solução.
- Fornecer o link para a aplicação hospedada junto com a submissão do desafio.

## 💻 Desafios

- Backend: foi solicitado o utilizar da python para NLP preprocessando o input de dados, meu pouco conhecimento nessa linguagem é sempre um desafio pra min, utilizei da assistencia da ia para me auxiliar nessa parte do desenvolvimento.

- Deploy: para não precisar usar outro server de hospedagem para deixar o projeto publico descido utilizar uma VPS a qual já tenho, lá utilizo apenas o linux, com gerencia mento do PM2 e ngix, não tive grande dificuldade em fazer o deploy mas sim entender o que seria necessario para roda o script python na vps.

## 🚀 Modo executar os projetos

- Clone o repositório

- [Frontend](https://github.com/ander5onPereira/inbox-ia/tree/main/inbox-ia-fe/README.md)

- [Backend](https://github.com/ander5onPereira/inbox-ia/tree/main/inbox-ia-be/README.md)

## 📄 Arquivos

- `inbox-ia-fe` -> diretorio com o frontend
- `inbox-ia-be` -> diretorio com o backend (com NodeJS)

## Diagrama do projeto

<p align="center">
  <img alt="inbox-ia-diagrama" src=".github/diagrama.png" width="40%">
</p>
