import { api } from "./api";

export default async function messageServer(
  id: string,
  payload: object,
  type = "post",
) {
  console.log(JSON.stringify(payload));

  const response = await fetch(`${api}/server/${id}`, {
    method: type,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  }).catch((error) => {
    console.log(error);
    throw new Error();
  });

  if (!response.ok) {
    throw new Error();
  }

  const data = await response.json();

  console.log(data);

  return data;
}
