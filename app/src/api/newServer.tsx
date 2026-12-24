import { api } from "./api";

export default async function newServer(
  manifest: string,
  instanceName: string,
) {
  const rawResponse = await fetch(`${api}/server/new`, {
    method: "POST",
    body: JSON.stringify({
      game: manifest,
      name: instanceName,
    }),
    headers: { "Content-Type": "application/json" },
  });
  const response = await rawResponse.json();

  console.log(response);
}
