import type { ServerStatus } from "../components/Footer";

function parseWSEvent(weEvent: string) {
  const parsed = JSON.parse(weEvent);

  const event = parsed["type"];
  const payload = parsed["payload"];

  const safePayload =
    typeof payload === "string" ? JSON.parse(payload) : payload;

  return {
    event: event,
    payload: safePayload,
  };
}

export type WSEvent = {
  data: string;
};

export function bindWSEvent(
  connection: WebSocket,
  eventName: string,
  callback: (
    payload:
      | { status: string; manifests: string[] }
      | object
      | string
      | ServerStatus,
  ) => void,
) {
  const handler = (WSEvent: WSEvent) => {
    const { event, payload } = parseWSEvent(WSEvent.data);
    if (event !== eventName) return;
    callback(payload);
  };

  connection.addEventListener("message", handler);

  return () => {
    connection.removeEventListener("message", handler);
  };
}
