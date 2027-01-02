import { createHash } from "node:crypto";
import { sessionHash } from "../../security.mjs";

const WS_MAGIC_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";

/**
 * Mobile App API: Encode a UTF-8 string into an RFC 6455 WebSocket text frame.
 */
export function encodeWsTextFrame(text) {
  const payload = Buffer.from(String(text), "utf8");
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(2);
    header[0] = 0x81;
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[0] = 0x81;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x81;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  return Buffer.concat([header, payload]);
}

/**
 * Mobile App API: Decode incoming masked RFC 6455 WebSocket frames from a TCP chunk.
 */
export function decodeWsFrames(buffer) {
  const frames = [];
  let offset = 0;
  while (offset + 2 <= buffer.length) {
    const opcode = buffer[offset] & 0x0f;
    const masked = (buffer[offset + 1] & 0x80) !== 0;
    let payloadLen = buffer[offset + 1] & 0x7f;
    let cursor = offset + 2;

    if (payloadLen === 126) {
      if (cursor + 2 > buffer.length) break;
      payloadLen = buffer.readUInt16BE(cursor);
      cursor += 2;
    } else if (payloadLen === 127) {
      if (cursor + 8 > buffer.length) break;
      payloadLen = Number(buffer.readBigUInt64BE(cursor));
      cursor += 8;
    }

    const maskLen = masked ? 4 : 0;
    if (cursor + maskLen + payloadLen > buffer.length) break;

    const maskKey = masked ? buffer.subarray(cursor, cursor + 4) : null;
    cursor += maskLen;
    const data = Buffer.alloc(payloadLen);
    for (let i = 0; i < payloadLen; i += 1) {
      data[i] = masked ? buffer[cursor + i] ^ maskKey[i % 4] : buffer[cursor + i];
    }
    frames.push({ opcode, text: data.toString("utf8") });
    offset = cursor + payloadLen;
  }
  return frames;
}

/**
 * Mobile App API: Real-time WebSocket (/api/mobile/v1/ws) & SSE (/api/mobile/v1/chats/live) hub.
 */
export function createMobileRealtimeService({ readDatabase }) {
  const userSockets = new Map(); // userId -> Set<socket>
  const userSse = new Map(); // userId -> Set<response>

  function authenticateToken(token) {
    if (!token) return null;
    const database = readDatabase();
    const session = database.sessions?.[sessionHash(token)];
    if (!session || !Number.isFinite(session.expiresAt) || session.expiresAt <= Date.now()) {
      return null;
    }
    return (database.users ?? []).find((u) => u.id === session.userId) ?? null;
  }

  function addClient(map, userId, client) {
    let set = map.get(userId);
    if (!set) {
      set = new Set();
      map.set(userId, set);
    }
    // Cap concurrent real-time connections per user to prevent socket-exhaustion DoS.
    if (set.size >= 5) {
      const oldest = set.values().next().value;
      set.delete(oldest);
      try {
        oldest.destroy?.();
        oldest.end?.();
      } catch {
        // Ignore close errors on evicted socket.
      }
    }
    set.add(client);
  }

  function removeClient(map, userId, client) {
    const set = map.get(userId);
    if (!set) return;
    set.delete(client);
    if (set.size === 0) map.delete(userId);
  }

  function publishToUsers(userIds, event, data) {
    const payload = JSON.stringify({ event, data, timestamp: new Date().toISOString() });
    const wsFrame = encodeWsTextFrame(payload);
    const sseFrame = `event: ${event}\ndata: ${payload}\n\n`;

    for (const userId of new Set(userIds ?? [])) {
      const sockets = userSockets.get(userId);
      if (sockets) {
        for (const sock of sockets) {
          if (!sock.destroyed && sock.writable) sock.write(wsFrame);
        }
      }
      const streams = userSse.get(userId);
      if (streams) {
        for (const res of streams) {
          if (!res.writableEnded) res.write(sseFrame);
        }
      }
    }
  }

  function handleWebSocketUpgrade(request, socket, url) {
    const authHeader = request.headers?.authorization ?? "";
    const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    const token = url.searchParams.get("token") ?? bearer;
    const user = authenticateToken(token);
    if (!user) {
      socket.write("HTTP/1.1 401 Unauthorized\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }

    const key = request.headers?.["sec-websocket-key"];
    if (!key) {
      socket.write("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }

    const accept = createHash("sha1").update(key + WS_MAGIC_GUID).digest("base64");
    socket.write(
      "HTTP/1.1 101 Switching Protocols\r\n"
      + "Upgrade: websocket\r\n"
      + "Connection: Upgrade\r\n"
      + `Sec-WebSocket-Accept: ${accept}\r\n\r\n`,
    );

    addClient(userSockets, user.id, socket);
    socket.write(encodeWsTextFrame(JSON.stringify({ event: "connected", data: { userId: user.id } })));

    socket.on("data", (chunk) => {
      for (const frame of decodeWsFrames(chunk)) {
        if (frame.opcode === 0x08) {
          socket.end();
          return;
        }
        if (frame.opcode === 0x09) {
          // Pong frame
          const pong = Buffer.from([0x8a, 0x00]);
          if (socket.writable) socket.write(pong);
          continue;
        }
        if (frame.opcode === 0x01) {
          try {
            const msg = JSON.parse(frame.text);
            if (msg?.event === "typing" && msg?.toUserId) {
              publishToUsers([msg.toUserId], "typing", { fromUserId: user.id, isTyping: Boolean(msg.isTyping) });
            } else if (msg?.event === "ping") {
              socket.write(encodeWsTextFrame(JSON.stringify({ event: "pong", data: { ts: Date.now() } })));
            }
          } catch {
            // Ignore malformed client frames.
          }
        }
      }
    });

    const cleanup = () => removeClient(userSockets, user.id, socket);
    socket.on("close", cleanup);
    socket.on("error", cleanup);
  }

  function handleSseConnect(request, response, token) {
    const user = authenticateToken(token);
    if (!user) {
      response.writeHead(401, { "Content-Type": "application/json; charset=utf-8" });
      response.end(JSON.stringify({ message: "Authentication required." }));
      return;
    }

    response.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-store",
      Connection: "keep-alive",
    });
    response.write(`event: connected\ndata: ${JSON.stringify({ userId: user.id })}\n\n`);
    addClient(userSse, user.id, response);

    const heartbeat = setInterval(() => {
      if (!response.writableEnded) response.write(": keepalive\n\n");
    }, 25000);

    const cleanup = () => {
      clearInterval(heartbeat);
      removeClient(userSse, user.id, response);
    };
    request.on("close", cleanup);
    response.on("close", cleanup);
  }

  return {
    publishToUsers,
    handleWebSocketUpgrade,
    handleSseConnect,
    getConnectedCount: (userId) => (userSockets.get(userId)?.size ?? 0) + (userSse.get(userId)?.size ?? 0),
  };
}
