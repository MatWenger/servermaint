import { MongoClient } from "mongodb";
import type { ServerType } from "../../../types/server.ts";

const manifestLocations: Partial<Record<string, string>> = {
  palworld: "../../../palworld",
};

const imageLocations: Partial<Record<string, string>> = {
  palworld: "/game_heros/palworldsplash.png",
};

export async function createNewServer(
  mongoConnection: MongoClient,
  game: string,
  instanceName: string,
): Promise<ServerType> {
  return new Promise(async (resolve, reject) => {
    await mongoConnection.connect();
    const db = mongoConnection.db("serverMonitor");
    const serverCollection = db.collection("servers");
    const newServer = {
      game: game,
      name: instanceName,
      manifestLocation: manifestLocations[game],
      id: crypto.randomUUID(),
      image: imageLocations[game],
      running: false,
      activePlayers: 0,
      memoryUse: 0,
      startTime: null,
      endTime: null,
      createdAt: new Date(),
    } satisfies ServerType;

    try {
      await serverCollection.insertOne({ ...newServer });
    } catch (e) {
      reject({
        error: "unable to store record",
        data: newServer,
      });
    }

    // file operations promises
    //try {}

    // start server through service promise
    resolve(newServer);
  });
}
