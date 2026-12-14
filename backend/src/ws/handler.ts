import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";
import { verifyToken } from "../middleware/verifySession";
import { addSocket, removeSocket, isUserOnline, broadcastPresence, getOnlinePartners } from "./connections";
import { handleMessageSend, handleReadMark, handleTyping } from "./events";
import { MessageSendPayload, MessageSendResult, ReadMarkPayload, TypingPayload } from "../types";
import { requestContext, securityLog } from "../lib/securityLog";

export function createSocketServer(httpServer: HttpServer): Server {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.FRONTEND_URL
        ? process.env.FRONTEND_URL.split(",").map((u) => u.trim())
        : "http://localhost:3000",
      credentials: true,
    },
    path: "/ws",
  });

  // Authenticate on connection via handshake auth token
  io.use(async (socket, next) => {
    const token = socket.handshake.auth?.token as string | undefined;
    const request = requestContext(socket.handshake.headers, {
      path: socket.handshake.url,
    });

    if (!token) {
      securityLog({
        event: "ws.auth.rejected",
        outcome: "failure",
        request,
        detail: { reason: "no_token" },
      });
      return next(new Error("Authentication required"));
    }

    const userId = await verifyToken(token);

    if (!userId) {
      /* Tokens live five minutes and the client mints a fresh one per
         handshake, so an occasional one of these is a reconnect racing an
         expiry. A sustained run of them is not. */
      securityLog({
        event: "ws.auth.rejected",
        outcome: "failure",
        request,
        detail: { reason: "invalid_token" },
      });
      return next(new Error("Invalid or expired token"));
    }

    socket.data.userId = userId;
    next();
  });

  io.on("connection", (socket: Socket) => {
    const userId = socket.data.userId as string;

    // Enforce max connections per user
    if (!addSocket(userId, socket)) {
      securityLog({
        event: "ws.connection.limited",
        outcome: "failure",
        userId,
        request: requestContext(socket.handshake.headers),
      });
      socket.emit("error", { message: "Too many connections" });
      socket.disconnect(true);
      return;
    }

    broadcastPresence(userId, "online");

    // ─── Event Listeners ──────────────────────────────

    socket.on("presence:request", () => {
      getOnlinePartners(userId).then((onlineUserIds) => {
        socket.emit("presence:sync", { onlineUserIds });
      });
    });

    socket.on(
      "message:send",
      (
        payload: MessageSendPayload,
        ack?: (result: MessageSendResult) => void
      ) => {
        handleMessageSend(socket, userId, payload, ack);
      }
    );

    socket.on("read:mark", (payload: ReadMarkPayload) => {
      handleReadMark(socket, userId, payload);
    });

    socket.on("typing:start", (payload: TypingPayload) => {
      handleTyping(socket, userId, payload, true);
    });

    socket.on("typing:stop", (payload: TypingPayload) => {
      handleTyping(socket, userId, payload, false);
    });

    socket.on("disconnect", () => {
      const disconnectedUserId = removeSocket(socket);

      if (disconnectedUserId && !isUserOnline(disconnectedUserId)) {
        broadcastPresence(disconnectedUserId, "offline");
      }
    });
  });

  return io;
}
