# Loja Ágil · Avaliações

Código do curso gratuito **DDD e Clean Architecture na prática com NestJS**, no [canal do YouTube](https://www.youtube.com/@JorgeAluizioconexnetworks).

Quer levar este projeto para produção, com Prisma, eventos entre contextos, autenticação, testes end-to-end e deploy? Isso está no curso completo, [NestJS Avançado: DDD, Clean Architecture e TDD](https://www.udemy.com/course/nodejs-avancado-com-clean-architecture-nestjs-typescript/?referralCode=A5171B9985865DF65942), na Udemy.

Neste repositório, você constrói com TDD o contexto **Avaliações** da Loja Ágil: clientes dão nota e comentário aos produtos, e o operador modera. O domínio não depende do NestJS; o framework fica só na borda.

## Como usar

Cada aula prática tem uma tag. Para começar do zero, use a tag `inicio`:

```bash
git clone https://github.com/aluiziodeveloper/loja-agil-avaliacoes
cd loja-agil-avaliacoes
git switch --detach inicio
npm install
npm test
```

| Tag       | Aula                                     | Estado do código                                                                                    |
| --------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `inicio`  | antes da aula 3                          | NestJS, Fastify e Vitest configurados, sem domínio                                                  |
| `aula-03` | 3 · Primeiro value object com TDD        | `DomainError` e o value object `Rating` (RN-A1)                                                     |
| `aula-04` | 4 · ReviewComment e o fim dos primitivos | O value object `ReviewComment` (RN-A2)                                                              |
| `aula-05` | 5 · O agregado Review                    | O agregado `Review`, com a moderação (RN-A4)                                                        |
| `aula-06` | 6 · Caso de uso e porta                  | A porta `ReviewRepository`, o repositório em memória e o caso de uso `SubmitReviewUseCase` (RN-A3)  |
| `aula-07` | 7 · Plugando no NestJS                   | O módulo `ReviewsModule`, a rota `POST /products/:productId/reviews` e o filtro de erros de negócio |

## Experimente a API

Com a API no ar (`npm run start:dev`), avalie um produto:

```bash
curl -i -X POST http://localhost:3000/products/019a6b7e-8c4d-7f3a-9b2e-5d1c0a4e7f61/reviews \
  -H 'content-type: application/json' \
  -d '{"customerId":"019a6b7f-0b1e-7c55-8d0a-3f6e2b9c4d12","rating":5,"comment":"A caneca chegou bem embalada."}'
```

A resposta é `201 Created`, com a avaliação pendente. Repita o mesmo comando: a resposta vira `409 Conflict`, porque um cliente avalia cada produto uma única vez. As avaliações ficam em memória e somem quando a API reinicia.

## Requisitos

- Node.js 26 (a versão está no `.nvmrc`)
- Git

## Comandos

| Comando              | O que faz                                                                 |
| -------------------- | ------------------------------------------------------------------------- |
| `npm test`           | Roda os testes de unidade com o Vitest                                    |
| `npm run test:watch` | Roda os testes a cada arquivo salvo                                       |
| `npm run verify`     | Formato, lint, tipos, testes com cobertura e build: o mesmo que a CI roda |
| `npm run start:dev`  | Sobe a API em `http://localhost:3000`, reiniciando a cada mudança         |

## Licença

[MIT](LICENSE)
