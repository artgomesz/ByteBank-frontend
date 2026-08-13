# ByteBank Frontend

Frontend React + TypeScript para o backend ByteBank em Spring Boot.

## Rodar

```bash
npm install
npm run dev
```

Abra `http://localhost:5173`.

O backend deve estar rodando em `http://localhost:8081`.

Se quiser mudar a URL, copie `.env.example` para `.env` e ajuste `VITE_API_URL`.

## CORS no Spring Boot

Permita `http://localhost:5173` no backend.
