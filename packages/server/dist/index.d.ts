#!/usr/bin/env bun
interface WebSocketData {
    id: string;
}
declare const server: Bun.Server<WebSocketData>;

export { server };
