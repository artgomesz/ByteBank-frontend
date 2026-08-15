# 🏦 ByteBank Frontend

Interface web do **ByteBank**, criada para consumir e demonstrar as funcionalidades da API REST desenvolvida em Java + Spring Boot.

<img width="1901" height="947" alt="image" src="https://github.com/user-attachments/assets/92633bd2-e0fa-4463-be33-701d262c1205" />


---

## 💻 Sobre

O frontend fornece uma interface para as principais operações disponíveis na ByteBank API.

```text
React + TypeScript
        ↓
      HTTP
        ↓
Spring Boot REST API
        ↓
      MySQL
```

---

## ✨ Funcionalidades

- Criar conta
- Selecionar conta por ID
- Visualizar saldo
- Realizar depósito
- Realizar saque
- Transferir entre contas
- Consultar histórico de movimentações
- Listar contas cadastradas
- Exibir mensagens de erro retornadas pela API
- Interface responsiva

---

## 🛠️ Tecnologias

- React
- TypeScript
- Vite
- CSS
- Fetch API
- Lucide React

---

## 🔌 Integração com a API

Por padrão, o frontend utiliza:

```text
http://localhost:8081
```

A URL pode ser configurada através da variável:

```env
VITE_API_URL=http://localhost:8081
```

As chamadas HTTP ficam centralizadas na camada:

```text
src/api.ts
```

---

## 📁 Estrutura

```text
src/
├── api.ts
├── App.tsx
├── main.tsx
├── styles.css
└── types.ts
```

### `api.ts`

Responsável pela comunicação com a API Spring Boot.

### `types.ts`

Contém as interfaces TypeScript utilizadas para representar contas, transações e respostas da API.

### `App.tsx`

Concentra a interface e os fluxos principais da aplicação.

---

## ▶️ Executando

### Pré-requisitos

- Node.js
- npm
- ByteBank API em execução

Clone:

```bash
git clone SEU_LINK_FRONTEND
```

Instale as dependências:

```bash
npm install
```

Execute:

```bash
npm run dev
```

Abra:

```text
http://localhost:5173
```

A API deverá estar disponível em:

```text
http://localhost:8081
```

---

# 🔗 Backend

Este frontend consome a **ByteBank API**, desenvolvida em Java + Spring Boot.

👉 **Repositório da API:** SEU_LINK_BACKEND

O backend contém as regras de negócio, validações, persistência, tratamento de exceções e operações bancárias da aplicação.

---

## 👨‍💻 Autor

**Artur Gomes**

Interface utilizada para demonstração e integração com o projeto ByteBank API.
