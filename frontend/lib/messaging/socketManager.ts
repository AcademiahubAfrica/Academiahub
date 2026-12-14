import { io, Socket } from "socket.io-client";
import type {
  ClientToServerEvents,
  ServerToClientEvents,
} from "@/app/_types/messaging";

export type TypedSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

/**
 * Where the one socket is in its life.
 *
 * - idle: deliberately closed (signed out, or inactive for a while)
 * - connecting: first handshake in progress
 * - connected: usable
 * - reconnecting: dropped or unreachable; socket.io is retrying by itself
 * - failed: refused by the server or no token; nothing is retrying
 */
export type SocketStatus =
  | "idle"
  | "connecting"
  | "connected"
  | "reconnecting"
  | "failed";

interface SocketState {
  /** Set only while connected, so holding one means it can be used. */
  socket: TypedSocket | null;
  status: SocketStatus;
}

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL!;
const IDLE_TIMEOUT = 5 * 60 * 1000; // 5 minutes
/* Activity restarts a failed connection, and mousemove counts as activity, so
   without a pause a refusal would be retried many times a second. */
const FAILED_RETRY_MS = 10 * 1000;

let state: SocketState = { socket: null, status: "idle" };
/* One socket for the life of the page. Reusing it is what stops an outage from
   opening a second connection next to the one already retrying. */
let client: TypedSocket | null = null;
let handshakeId = 0;
let failedAt = 0;
let idleTimer: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<() => void>();

function setStatus(status: SocketStatus) {
  if (status === "failed") failedAt = Date.now();
  if (status === state.status) return;
  state = { status, socket: status === "connected" ? client : null };
  listeners.forEach((l) => l());
}

async function fetchToken(): Promise<string | null> {
  try {
    const res = await fetch("/api/auth/ws-token");
    if (!res.ok) return null;
    const data = await res.json();
    return data.token ?? null;
  } catch {
    return null;
  }
}

function createClient(): TypedSocket {
  const socket: TypedSocket = io(BACKEND_URL, {
    path: "/ws",
    autoConnect: false,
    /* A function rather than a fixed object: socket.io calls it for every
       handshake, reconnects included. Tokens expire in minutes, so a
       reconnect after any real outage has to carry a fresh one. */
    auth: (cb) => {
      const id = ++handshakeId;
      void fetchToken().then((token) => {
        // Closed or restarted while the token was loading.
        if (id !== handshakeId) return;
        if (token) cb({ token });
        else close("failed");
      });
    },
    transports: ["websocket", "polling"],
  });

  socket.on("connect", () => setStatus("connected"));

  // `active` is socket.io's own answer to "will you retry by yourself?"
  socket.on("disconnect", (reason) => {
    // close() caused this one and sets the status itself.
    if (reason === "io client disconnect") return;
    setStatus(socket.active ? "reconnecting" : "failed");
  });
  socket.on("connect_error", () =>
    setStatus(socket.active ? "reconnecting" : "failed"),
  );

  return socket;
}

function close(status: "idle" | "failed") {
  handshakeId++;
  client?.disconnect();
  setStatus(status);
}

function open() {
  if (state.status !== "idle" && state.status !== "failed") return;
  client ??= createClient();
  setStatus("connecting");
  client.connect();
}

export function connect() {
  if (
    state.status === "failed" &&
    Date.now() - failedAt < FAILED_RETRY_MS
  ) {
    return;
  }
  open();
}

/** Resolves with a usable socket, or null if none is ready in time. */
export function whenConnected(timeoutMs: number): Promise<TypedSocket | null> {
  // Asked for explicitly, so skip the pause after a failure.
  open();
  if (state.socket) return Promise.resolve(state.socket);

  return new Promise((resolve) => {
    const finish = () => {
      clearTimeout(timer);
      unsubscribe();
      resolve(state.socket);
    };
    const timer = setTimeout(finish, timeoutMs);
    const unsubscribe = subscribe(() => {
      if (state.socket || state.status === "failed") finish();
    });
  });
}

export function disconnect() {
  close("idle");
}

export function resetIdleTimer(shouldReconnect: boolean) {
  if (idleTimer) clearTimeout(idleTimer);

  if (shouldReconnect) connect();

  // Disconnect after 5 min idle
  idleTimer = setTimeout(disconnect, IDLE_TIMEOUT);
}

export function clearIdleTimer() {
  if (idleTimer) {
    clearTimeout(idleTimer);
    idleTimer = null;
  }
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot(): SocketState {
  return state;
}

const serverState: SocketState = { socket: null, status: "idle" };

export function getServerSnapshot(): SocketState {
  return serverState;
}
