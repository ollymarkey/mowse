#!/usr/bin/env bun
import type { ServerWebSocket } from 'bun';
import { MOWSE_PORT, type ClientMessage, type ServerMessage } from '@mowse/shared';
import { handleUpdateClasses, handleReorderElement, getElementInfo, setProjectRoot } from './file-ops';

// Parse command line arguments
const args = process.argv.slice(2);
let projectRoot = process.cwd();

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--root' || args[i] === '-r') {
    projectRoot = args[i + 1] || process.cwd();
    i++;
  } else if (args[i] && !args[i].startsWith('-')) {
    // Positional argument - treat as project root
    projectRoot = args[i];
  }
}

// Set the project root for file operations
setProjectRoot(projectRoot);

interface WebSocketData {
  id: string;
}

const clients = new Set<ServerWebSocket<WebSocketData>>();

const server = Bun.serve<WebSocketData>({
  port: MOWSE_PORT,

  fetch(req, server) {
    const url = new URL(req.url);

    // Health check endpoint
    if (url.pathname === '/health') {
      return new Response('OK', { status: 200 });
    }

    // Upgrade to WebSocket
    const success = server.upgrade(req, {
      data: { id: crypto.randomUUID() },
    });

    if (success) {
      return undefined;
    }

    return new Response('Mowse Server - WebSocket endpoint', {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
    });
  },

  websocket: {
    open(ws) {
      clients.add(ws);
      console.log(`[mowse] Client connected (${clients.size} total)`);
    },

    close(ws) {
      clients.delete(ws);
      console.log(`[mowse] Client disconnected (${clients.size} total)`);
    },

    async message(ws, message) {
      try {
        const msg = JSON.parse(message.toString()) as ClientMessage;
        await handleMessage(ws, msg);
      } catch (error) {
        console.error('[mowse] Error handling message:', error);
        sendMessage(ws, {
          type: 'UPDATE_ERROR',
          payload: { error: String(error) },
        });
      }
    },
  },
});

async function handleMessage(
  ws: ServerWebSocket<WebSocketData>,
  msg: ClientMessage
) {
  switch (msg.type) {
    case 'PING': {
      sendMessage(ws, { type: 'PONG' });
      break;
    }

    case 'GET_ELEMENT_INFO': {
      const info = await getElementInfo(msg.payload);
      sendMessage(ws, { type: 'ELEMENT_INFO', payload: info });
      break;
    }

    case 'UPDATE_CLASSES': {
      await handleUpdateClasses(msg.payload);
      sendMessage(ws, {
        type: 'UPDATE_SUCCESS',
        payload: { file: msg.payload.file },
      });
      // Notify all clients about the file change
      broadcast({
        type: 'FILE_CHANGED',
        payload: { file: msg.payload.file },
      });
      break;
    }

    case 'REORDER_ELEMENT': {
      await handleReorderElement(msg.payload);
      sendMessage(ws, {
        type: 'UPDATE_SUCCESS',
        payload: { file: msg.payload.source.file },
      });
      // Notify all clients about the file change
      broadcast({
        type: 'FILE_CHANGED',
        payload: { file: msg.payload.source.file },
      });
      break;
    }
  }
}

function sendMessage(ws: ServerWebSocket<WebSocketData>, msg: ServerMessage) {
  ws.send(JSON.stringify(msg));
}

function broadcast(msg: ServerMessage) {
  const data = JSON.stringify(msg);
  for (const client of clients) {
    client.send(data);
  }
}

console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   Mowse Server running on port ${MOWSE_PORT}                  ║
║                                                       ║
║   WebSocket: ws://localhost:${MOWSE_PORT}                     ║
║   Health:    http://localhost:${MOWSE_PORT}/health             ║
║   Project:   ${projectRoot.padEnd(40)}║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
`);

export { server };
