# 📦 Nico Leilão (React + Socket.IO)

Este projeto é um sistema de leilão em tempo real, onde múltiplos usuários podem visualizar o item atual, enviar lances e acompanhar tudo ao vivo.
O frontend foi desenvolvido em **React** e o backend em **Node.js + Socket.IO**.

---

## 🚀 Como rodar o projeto

### 1️⃣ Pré-requisitos

Instale:

- Node.js (versão LTS)
- npm ou yarn

---

## 2️⃣ Instale as dependências

```bash
npm install
```

## 3️⃣ Scripts disponíveis

```bash
  "scripts": {
    "start": "concurrently \"npm run start:react\" \"npm run start:socket\"",
    "start:react": "react-scripts start",
    "start:socket": "node src/server.js",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
```

## 4️⃣ Como iniciar o projeto

### Rodar tudo junto (frontend + backend)

```bash
npm start
```
### Rodar apenas o backend

```bash
npm run start:socket
```
### Rodar apenas o frontend

```bash
npm run start:react
```

## 5️⃣ Tecnologias utilizadas

Tecnologias utilizadas:

- React
- Styled-components
- Socket.IO
- Node.js
- Express
- Concurrently
