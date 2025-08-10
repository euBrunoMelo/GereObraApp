
# GereObra - Sistema de Gestão para Construção Civil

Esta é uma aplicação web full-stack para ajudar a gerenciar projetos de construção, desde a prospecção até a entrega.

## Tecnologias

*   **Frontend:** React
*   **Backend:** Node.js, Express
*   **Banco de Dados:** SQLite

## Como Executar a Aplicação

Você precisará ter o **Node.js** instalado.

Siga os passos abaixo em **dois terminais separados** a partir da pasta raiz do projeto (`gere-obra-app`).

### Terminal 1: Iniciar o Backend

```bash
# 1. Navegue até a pasta do backend
cd backend

# 2. Inicie o servidor (ele criará o banco de dados na primeira vez)
node server.js
```

O terminal deverá mostrar a mensagem `Server running on http://localhost:3001`.

### Terminal 2: Iniciar o Frontend

```bash
# 1. Navegue até a pasta do frontend
cd frontend

# 2. Inicie a aplicação React
npm start
```

O seu navegador deverá abrir automaticamente no endereço `http://localhost:3000` com a aplicação rodando.

## Funcionalidades Implementadas (Protótipo)

*   **Dashboard Kanban:** Visualize os projetos nas colunas de status. Você pode arrastar e soltar os projetos entre as colunas para atualizar seu status.
*   **API Backend:** O backend possui endpoints para buscar e atualizar os projetos.

