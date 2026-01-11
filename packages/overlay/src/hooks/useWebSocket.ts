import { useEffect, useRef, useState, useCallback } from 'react';
import type { ClientMessage, ServerMessage } from '@mowse/shared';

export function useWebSocket(url: string) {
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<number | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState<ServerMessage | null>(null);

  useEffect(() => {
    const connect = () => {
      try {
        const ws = new WebSocket(url);

        ws.onopen = () => {
          setIsConnected(true);
          console.log('[mowse] Connected to server');

          // Send ping to verify connection
          ws.send(JSON.stringify({ type: 'PING' }));
        };

        ws.onclose = () => {
          setIsConnected(false);
          console.log('[mowse] Disconnected from server');

          // Attempt reconnection after 2 seconds
          reconnectTimeoutRef.current = window.setTimeout(() => {
            console.log('[mowse] Attempting to reconnect...');
            connect();
          }, 2000);
        };

        ws.onerror = (error) => {
          console.error('[mowse] WebSocket error:', error);
        };

        ws.onmessage = (event) => {
          try {
            const message = JSON.parse(event.data) as ServerMessage;
            setLastMessage(message);
          } catch (e) {
            console.error('[mowse] Failed to parse message:', e);
          }
        };

        wsRef.current = ws;
      } catch (error) {
        console.error('[mowse] Failed to connect:', error);

        // Retry connection
        reconnectTimeoutRef.current = window.setTimeout(connect, 2000);
      }
    };

    connect();

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [url]);

  const send = useCallback((message: ClientMessage) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
    } else {
      console.warn('[mowse] WebSocket not connected, message not sent');
    }
  }, []);

  return { send, lastMessage, isConnected };
}
