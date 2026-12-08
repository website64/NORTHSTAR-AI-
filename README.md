# Northstar — AI Learning Workspace

Responsive website starter for desktop, tablet, and mobile browsers.

## Run locally
Requires Node.js 20+.

```bash
npm install
cp .env.example .env
npm start
```
Open http://localhost:3000. Without a key the interface runs in demo mode. To enable live AI, put a valid API key in `.env` on the server and restart. Never place API keys in frontend code or commit `.env`.

## Included
- Overview dashboard
- AI assistant UI with demo fallback and a live server-side OpenAI Responses API endpoint
- Sample library and article cards with search
- Learning paths and progress UI
- Professional project brief workspace
- Responsive mobile navigation

## Important limitations
This is a starter, not a production service. It has no user accounts, database, cloud sync, file-content ingestion, RAG citations, organization tenancy, or production-grade privacy controls. Uploaded resource names are stored only in the browser; files are not uploaded or indexed.

Before launch, add secure authentication, database and private object storage, document parsing and malware scanning, retrieval with source citations, authorization checks, privacy/retention controls, monitoring, backups, abuse prevention, accessibility and security testing. Use only public-domain, licensed, or user-authorized books and articles. Do not upload copyrighted books without permission. Do not put confidential employer/client data into an unreviewed deployment.

## API
- `GET /api/health`
- `POST /api/chat` with JSON `{ "message": "..." }`
The model is configurable through `OPENAI_MODEL`.
