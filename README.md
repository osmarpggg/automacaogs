# IPTV SaaS Manager

Plataforma SaaS para gestão completa de clientes IPTV/streaming com dashboard dark premium.

## Stack

- Next.js + TypeScript
- TailwindCSS
- Prisma + PostgreSQL
- NextAuth

## Início rápido

1. Copie `.env.example` para `.env`
2. Instale dependências: `npm install`
3. Gere Prisma Client: `npm run prisma:generate`
4. Execute migrations: `npm run prisma:migrate`
5. Rode seed: `npm run seed`
6. Suba app: `npm run dev`

## Módulos implementados

- Autenticação por credenciais
- CRUD API de clientes
- CRUD API de planos
- Assinaturas e renovação rápida
- Métricas de dashboard
- Estrutura de páginas SaaS responsiva (dashboard, clientes, planos, assinaturas, financeiro, relatórios, configurações)
- Base para automação de mensagens WhatsApp
