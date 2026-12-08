export function parseWSEvent(weEvent: string) {
  const parsed = JSON.parse(weEvent);

  const event = parsed["type"];
  const payload = parsed["payload"];

  return {
    event: event,
    payload: payload,
  };
}
