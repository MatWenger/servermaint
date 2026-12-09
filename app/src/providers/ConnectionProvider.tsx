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

let reconnectInterval: number | null = null;

export function ConnectionProvider({ children }: { children: ReactNode }) {
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("disconnected");

  const [socket, setSocket] = useState<WebSocket | null>(null);

  useEffect(() => {
    let ws: WebSocket | null = null;

    function connect() {
      ws = new WebSocket(websocket);

      ws.onopen = () => {
        setConnectionStatus("connected");
        setSocket(ws);
        if (reconnectInterval !== null) {
          window.clearInterval(reconnectInterval);
          reconnectInterval = null;
        }
      };

      ws.onerror = (error) => {
        console.log(error);
      };

      ws.onclose = () => {
        setConnectionStatus("disconnected");
        setSocket(null);
        if (reconnectInterval === null) {
          reconnectInterval = window.setInterval(() => {
            connect();
          }, 1000);
        }
      };
    }

    connect();

    return () => {
      if (ws) {
        ws.onmessage = null;
        ws.close();
      }
      setSocket(null);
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
