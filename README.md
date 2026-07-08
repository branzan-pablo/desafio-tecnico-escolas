# Cadastro de Escolas e Turmas

Aplicativo móvel (Android e iOS) para centralizar o cadastro de escolas públicas e das turmas de cada escola. A ideia é substituir o controle manual em planilhas por um app com CRUD completo, busca, layout responsivo e um back-end simulado que roda dentro do próprio aplicativo.

O app foi construído com React Native e Expo, seguindo uma arquitetura modular por features e boas práticas de tipagem, validação e organização.

## Funcionalidades

Acesso:

- O app abre em uma tela de login. Enquanto não há sessão, todas as rotas redirecionam para `/login`; após entrar, o usuário vai para a lista de escolas. A sessão é persistida, então o app já abre autenticado nas próximas vezes.
- O back-end simulado aceita uma única conta de demonstração (também exibida na própria tela de login):

  - E-mail: `secretaria@rede.gov.br`
  - Senha: `rede2026`

Escolas:

- Listagem com nome, endereço e quantidade de turmas.
- Cadastro (nome e endereço obrigatórios).
- Edição e exclusão (a exclusão remove também as turmas da escola).

Turmas:

- Listagem das turmas de uma escola.
- Cadastro com nome, turno e ano letivo.
- Edição e exclusão.

Diferenciais:

- Busca e filtro de escolas (por nome ou endereço) e de turmas (por nome), com debounce.
- Layout responsivo: a lista de escolas vira grade de duas ou três colunas em telas maiores (tablet).
- Componentização e hooks personalizados por feature.
- Persistência offline: os dados sobrevivem ao fechar e reabrir o app.
- Testes unitários com Jest.
- Design Patterns aplicados (Repository, Adapter e Factory).
- ESLint e Prettier configurados, TypeScript em modo estrito.

## Stack e versões

| Ferramenta            | Versão                        |
| --------------------- | ----------------------------- |
| Node                  | 22.15 (desenvolvimento)       |
| Expo SDK              | 57.0.4                        |
| React                 | 19.2.3                        |
| React Native          | 0.86.0                        |
| TypeScript            | 6 (strict)                    |
| Expo Router           | 57                            |
| Gluestack UI          | 5 (NativeWind 5 / Tailwind 4) |
| Zustand               | 5                             |
| MSW                   | 2.14                          |
| react-hook-form + zod | 7 + 4                         |
| AsyncStorage          | 2.2                           |
| Jest                  | 29                            |

As versões exatas de todas as dependências estão no `package.json`.

## Requisitos

- Node 20.19.4 ou superior (recomendado Node 22 LTS). O projeto foi desenvolvido com Node 22.15.
- npm.
- Para rodar no celular: o aplicativo Expo Go. Para rodar em emulador: Android Studio (emulador Android) ou Xcode (simulador iOS).

## Instalação e execução

```bash
npm install
npx expo start
```

Com o Metro no ar, você pode:

- Ler o QR Code com o app Expo Go (Android ou iOS).
- Pressionar `a` para abrir no emulador Android, `i` no simulador iOS ou `w` no navegador.

Não há nada para configurar no back-end: o mock sobe automaticamente em ambiente de desenvolvimento.

Scripts disponíveis:

```bash
npm run typecheck   # checagem de tipos (tsc)
npm run lint        # ESLint
npm run format      # Prettier (escrita)
npm test            # testes unitários (Jest)
```

## Back-end simulado (MSW)

O aplicativo não depende de nenhum servidor externo. Ele usa o Mock Service Worker (`msw/native`) para interceptar as próprias chamadas HTTP e responder com dados em memória. O mock é iniciado apenas em desenvolvimento, a partir do layout raiz, e o app espera essa inicialização antes de renderizar as telas.

Endpoints simulados:

| Método | Rota                   | Descrição                                      |
| ------ | ---------------------- | ---------------------------------------------- |
| POST   | `/session`             | Autentica a conta de demonstração (login).     |
| GET    | `/schools`             | Lista as escolas, cada uma com `classesCount`. |
| GET    | `/schools/:id`         | Retorna uma escola.                            |
| POST   | `/schools`             | Cria uma escola.                               |
| PUT    | `/schools/:id`         | Atualiza uma escola.                           |
| DELETE | `/schools/:id`         | Remove a escola e, em cascata, suas turmas.    |
| GET    | `/schools/:id/classes` | Lista as turmas de uma escola.                 |
| GET    | `/classes?schoolId=`   | Lista turmas, com filtro opcional por escola.  |
| POST   | `/classes`             | Cria uma turma (valida se a escola existe).    |
| PUT    | `/classes/:id`         | Atualiza uma turma.                            |
| DELETE | `/classes/:id`         | Remove uma turma.                              |

Persistência: o banco em memória do mock é salvo no AsyncStorage a cada alteração e restaurado quando o app abre. Assim, escolas e turmas cadastradas continuam lá depois de fechar e reabrir o aplicativo, comportando-se como um back-end durável.

## Arquitetura

O código é organizado por features (domínios), com uma camada compartilhada e uma camada de mock separadas:

```
src/
  app/                      # Rotas (Expo Router). Telas finas que orquestram UI e hooks.
    _layout.tsx             # Provider do Gluestack, boot do mock em dev e guarda de sessão (login).
    index.tsx               # Redireciona para /schools.
    login.tsx               # Tela de login (acesso à rede).
    schools/
      index.tsx             # Lista de escolas.
      [schoolId].tsx        # Detalhe da escola e suas turmas.
  features/
    auth/                   # Domínio de autenticação (login, sessão persistida)
    schools/                # Domínio de escolas
      schools.types.ts      # Modelos de domínio
      schools.schema.ts     # Schemas zod (formulário e resposta da API)
      schools.mapper.ts     # Adapter: DTO da API para o modelo de domínio
      schools.repository.ts # Repository: acesso a dados
      schools.store.ts      # Estado (Zustand)
      use-schools.ts        # Hook da feature
      school-card.tsx
      school-form-sheet.tsx
    classes/                # Domínio de turmas (mesma estrutura)
  shared/
    components/             # ScreenContainer, ScreenHeader, SearchBar, EmptyState, etc.
    hooks/                  # use-debounce, use-responsive-columns
    lib/http.ts             # Wrapper tipado de fetch
  mocks/
    db.ts                   # Banco relacional em memória (factory)
    handlers.ts             # Handlers MSW
    server.ts               # setupServer
    database.ts             # Instância + init
    persistence.ts          # Leitura e escrita no AsyncStorage
    polyfills.ts            # Polyfills do MSW para o Hermes
    start.ts                # Sobe o mock (polyfills + server + restauração do banco)
components/ui/              # Componentes do Gluestack UI (gerados pelo CLI)
```

Design Patterns:

- Repository (`*.repository.ts`): concentra o acesso a dados. Trocar o mock por uma API real muda apenas esses arquivos e a base URL em `src/shared/lib/http.ts`.
- Adapter (`*.mapper.ts`): converte e valida (com zod) a resposta da API para o modelo de domínio, isolando o app da forma de transporte.
- Factory (`src/mocks/db.ts`): `createDatabase()` cria instâncias isoladas do banco, o que também facilita os testes.

Fluxo de dados: as telas usam hooks (`useSchools`, `useClasses`), que leem do store Zustand. O store chama o repository, que fala com o MSW. O MSW é a fonte durável (persistida no AsyncStorage) e o store funciona como cache em memória. As listas recarregam ao ganhar foco, então a contagem de turmas de cada escola fica sempre atualizada.

## Decisões técnicas

Algumas escolhas não estavam definidas no enunciado. Registro aqui as principais, com a justificativa:

- Versão do Gluestack UI: o desafio pede "Gluestack UI" sem fixar versão. Usei a linha atual (v5, sobre NativeWind 5 e Tailwind 4), que é a instalada pelo CLI e a alinhada ao Expo SDK 57. Ela ainda está em alpha, então alguns componentes gerados têm pequenos problemas de tipagem que não afetam o runtime; esses arquivos foram anotados com `@ts-nocheck` e a pasta `components/ui` fica fora do lint, por ser código gerado.
- Estado e persistência offline: em vez de persistir o store do cliente, optei por deixar o MSW como fonte durável (salvando o banco em memória no AsyncStorage) e usar o Zustand como cache. Isso evita divergência entre a lista de escolas e as turmas de cada escola, mantendo tudo consistente após reiniciar o app.
- Turno e ano letivo: turno é um enum (Manhã, Tarde, Noite, Integral), comum na rede pública. Ano letivo é um inteiro validado para um intervalo plausível (2000 a 2100).
- Rotas: desativei o `typedRoutes` do Expo Router para não depender dos tipos de rota gerados durante o desenvolvimento, usando navegação por caminho simples.
- Testes: os testes de lógica rodam com Jest em ambiente Node e transform Babel. O preset `jest-expo` tem um problema de runtime no SDK atual (inicialização do fetch global do Expo), então essa configuração enxuta mantém os testes rápidos e estáveis.

## Testes

Os testes cobrem a lógica de negócio, que é onde estão as regras importantes:

- Banco em memória: CRUD, exclusão em cascata, restauração a partir de um snapshot e notificação de mudanças.
- Schemas zod: validação dos formulários de escola e de turma.
- Mappers: conversão e validação das respostas da API.

```bash
npm test
```

## Qualidade

- TypeScript em modo estrito, com `noUncheckedIndexedAccess`, `noImplicitReturns` e `noFallthroughCasesInSwitch`.
- ESLint (config do Expo) e Prettier.
- Alias de importação `@/` apontando para `src`.

## Rodando no dispositivo

O caminho mais simples para ver o app funcionando é o Expo Go: rode `npx expo start` e leia o QR Code. Também é possível usar um emulador Android ou simulador iOS com `npm run android` ou `npm run ios`.
