import { readdirSync } from "node:fs";

export default async function availableManifests() {
  const manifestFiles = readdirSync("../manifests");
  return manifestFiles;
}
