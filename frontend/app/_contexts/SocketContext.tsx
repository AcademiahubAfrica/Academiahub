"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  ReactNode,
} from "react";
import { useSession } from "next-auth/react";
import type { SocketStatus, TypedSocket } from "@/lib/messaging/socketManager";
import {
  connect,
  disconnect,
  resetIdleTimer,
  clearIdleTimer,
  subscribe,
  getSnapshot,
  getServerSnapshot,
} from "@/lib/messaging/socketManager";

interface SocketContextType {
  socket: TypedSocket | null;
  status: SocketStatus;
}

const SocketContext = createContext<SocketContextType | null>(null);

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const { status: sessionStatus } = useSession();
  const { socket, status } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  // Connect/disconnect based on auth status
  useEffect(() => {
    if (sessionStatus === "authenticated") {
      connect();
    } else if (sessionStatus === "unauthenticated") {
      disconnect();
    }

    return () => {
      disconnect();
    };
  }, [sessionStatus]);

  // Set up idle timeout listeners
  useEffect(() => {
    if (sessionStatus !== "authenticated") return;

    const onActivity = () => resetIdleTimer(true);
    const events = ["mousemove", "keydown", "touchstart", "scroll"];
    events.forEach((e) => window.addEventListener(e, onActivity));
    resetIdleTimer(false);

    return () => {
      events.forEach((e) => window.removeEventListener(e, onActivity));
      clearIdleTimer();
    };
  }, [sessionStatus]);

  return (
    <SocketContext.Provider value={{ socket, status }}>
      {children}
    </SocketContext.Provider>
  );
};

export function useSocket() {
  const ctx = useContext(SocketContext);
  if (!ctx) throw new Error("useSocket must be used inside <SocketProvider>");
  return ctx;
}
