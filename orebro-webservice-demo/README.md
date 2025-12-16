# Ørebro demo (Web Service)

Dette er en enkel demo for testing med flere veiledere samtidig.

## Lokal kjøring
```bash
npm install
npm run dev
```
- Frontend: http://localhost:5173
- Backend: http://localhost:3000 (proxy via Vite for /api)

## Render (Web Service)
- Build command: `npm install && npm run build`
- Start command: `npm run start`
- Env (valgfritt):
  - `CHATAI_API_KEY`
  - `CHATAI_BASE_URL`
  - `CHATAI_MODEL`

## Demo-lagring
Submissions lagres i RAM på serveren (resett ved restart).
