import { api } from "./api";

export default async function newServer() {
  console.log(api);

  const rawResponse = await fetch(`${api}/server/new`, {
    method: "POST",
  });
  const response = await rawResponse.json();

  console.log(response);
}
