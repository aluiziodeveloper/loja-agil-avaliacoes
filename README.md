# Loja Ágil · Avaliações

Código do curso gratuito **DDD e Clean Architecture na prática com NestJS**, no YouTube.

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

| Tag       | Aula                                     | Estado do código                                                                                   |
| --------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `inicio`  | antes da aula 3                          | NestJS, Fastify e Vitest configurados, sem domínio                                                 |
| `aula-03` | 3 · Primeiro value object com TDD        | `DomainError` e o value object `Rating` (RN-A1)                                                    |
| `aula-04` | 4 · ReviewComment e o fim dos primitivos | O value object `ReviewComment` (RN-A2)                                                             |
| `aula-05` | 5 · O agregado Review                    | O agregado `Review`, com a moderação (RN-A4)                                                       |
| `aula-06` | 6 · Caso de uso e porta                  | A porta `ReviewRepository`, o repositório em memória e o caso de uso `SubmitReviewUseCase` (RN-A3) |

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
