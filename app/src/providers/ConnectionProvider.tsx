import {
  createContext,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

import { websocket } from "../api/api";

type ConnectionStatus = "connecting" | "connected" | "disconnected";

type ConnectionContextValue = {
  state: {
    status: ConnectionStatus;
    socket: WebSocket | null;
  };
  actions: {
    setConnectionStatus: Dispatch<SetStateAction<ConnectionStatus>>;
  };
};

export const ConnectionContext = createContext<
  ConnectionContextValue | undefined
>(undefined);

export function ConnectionProvider({ children }: { children: ReactNode }) {
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("disconnected");

  const [socket, setSocket] = useState<WebSocket | null>(null);

  useEffect(() => {
    function connect() {
      console.log("connect");

      ws.onopen = () => {
        setConnectionStatus("connected");
        setSocket(ws);
      };

      ws.onerror = (error) => {
        console.log(error);
      };

      ws.onclose = () => {
        console.log("close");
        setConnectionStatus("disconnected");
        setSocket(null);
      };
    }

    const ws = new WebSocket(websocket);
    connect();

    return () => {
      ws.onmessage = null;
      ws.close();
    };
  }, []);

  return (
    <ConnectionContext.Provider
      value={{
        state: { status: connectionStatus, socket },
        actions: { setConnectionStatus },
      }}
    >
      {children}
    </ConnectionContext.Provider>
  );
}
