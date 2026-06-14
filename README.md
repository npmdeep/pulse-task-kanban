# Pulse Task Kanban

Collaborative Kanban task management workspace with optimistic UI state and live WebSocket event syncing.

## System Architecture

- Client: Vue 3 Single Page Application using Pinia state management.
- Server: Node.js WebSocket event server for multi-client state syncing.

## Key Features
- Drag & Drop task column organization
- Pinia task creation & relocation actions
- Real-time WebSocket event broadcasting
- Multi-column board workspace view
- Health check REST endpoint

## Getting Started

### Client
```bash
cd client
npm install
npm run dev
```

### Server
```bash
cd server
npm install
node server.js
```
