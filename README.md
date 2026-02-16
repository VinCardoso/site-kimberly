# Kimberly Barreto Advocacia - Site Institucional

Site institucional do escritório Kimberly Barreto Advocacia, especializado em Direito de Família e Sucessões.

## Stack

- **Frontend:** Next.js 16 (App Router, TypeScript, Tailwind CSS)
- **CMS:** Strapi 5
- **Banco de dados:** PostgreSQL 16
- **Hospedagem:** Docker (Hetzner/Portainer)

## Desenvolvimento

### Pré-requisitos

- Node.js 20+
- Docker e Docker Compose
- npm

### 1. Subir PostgreSQL e Strapi

```bash
# A partir da raiz do projeto
docker compose up -d postgres

# Aguardar Postgres iniciar, depois:
cd strapi
npm install
npm run develop
```

Na primeira execução do Strapi, acesse http://localhost:1337/admin e crie o primeiro usuário administrador.

### 2. Configurar permissões no Strapi

Em Settings > Users & Permissions > Roles > Public, habilite `find` e `findOne` para:
- Global, Home, About, Contact, Area, Differential, Article, Category

### 3. Rodar o Next.js

```bash
cd nextjs
npm install
cp .env.local.example .env.local  # se existir
npm run dev
```

Acesse http://localhost:3000

### Variáveis de ambiente

Copie `.env.example` para `.env` na raiz e preencha as variáveis. Para o Next.js, crie `nextjs/.env.local`:

```
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_WHATSAPP=5511999999999
NEXT_PUBLIC_GA_MEASUREMENT_ID=  # opcional
```

## Produção (Docker)

```bash
# Build e subir todos os serviços
docker compose up -d

# Ou apenas Postgres + Strapi
docker compose up -d postgres strapi
```

Para produção, configure:

- `NEXT_PUBLIC_STRAPI_URL` com a URL pública do Strapi (ex: https://cms.dominio.com.br)
- `NEXT_PUBLIC_SITE_URL` com a URL do site (ex: https://kimberlybarreto.com.br)
- Secrets do Strapi (APP_KEYS, ADMIN_JWT_SECRET, etc.) com valores únicos

## Estrutura

```
site/
├── docker-compose.yml      # Orquestração
├── strapi/                 # CMS
├── nextjs/                 # Frontend
├── instrucoes/             # Documentação do projeto
└── arquivos base/          # Logos
```

## Formulário de contato

O formulário de contato valida e envia via API. Para envio real por e-mail, integre Resend, SendGrid ou Nodemailer em `nextjs/src/app/api/contact/route.ts`.
