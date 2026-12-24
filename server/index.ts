import express from "express";
import { createServer } from "node:http";
import { WebSocketServer, type WebSocket as NodeWebSocket } from "ws";
import { readFileSync } from "node:fs";
import { MongoClient, ServerApiVersion } from "mongodb";

import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  cpuStatus,
  ramStatus,
  storageStatus,
} from "./operations/systemStatus.ts";

import { createNewServer as DockerCreateNewServer } from "./server_operations/docker/createNewServer.ts";
import availableManifests from "./operations/availableManifests.ts";
//import { createNewServer as createNewServer } from "./server_operations/createNewServer.tsx";

const demoMode = process.env.DEMO_MODE || false;

console.log(`demoMode: ${demoMode}`);

const app = express();
const server = createServer(app);
const frontendDirectory = fileURLToPath(
  new URL("../app/dist/", import.meta.url),
);
const mongoURI = `mongodb://127.0.0.1:27017/`;

const mongoClient = new MongoClient(mongoURI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
  maxPoolSize: 100,
});

async function runStableAPIConnect() {
  try {
    // Connect the client to the server (optional starting in v4.7)
    await mongoClient.connect();

    // Send a ping to confirm a successful connection
    const result = await mongoClient.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
    return result;
  } finally {
    // Ensures that the client will close when you finish/error
    await mongoClient.close();
  }
}

await runStableAPIConnect();

// Express and WebSocket share the same HTTP server.
const wss = new WebSocketServer({
  server,
  path: "/ws",
});

app.use(express.json());
app.use(express.static(frontendDirectory));

const allowedVerbs = ["start", "stop"];

app.post("/api/server/new", async (req, res) => {
  console.log("create new server");
  const result = DockerCreateNewServer(mongoClient, "palworld", "server")
    .then((result) => {
      res.status(200).json({
        result,
      });
    })
    .catch((reject) => {
      res.status(401).json({
        reject,
      });
    });

  console.log(result);
});

app.post("/api/server/:serverId", async (req, res) => {
  const verb = req.body.verb;
  if (!verb) res.status(400).json({ error: "no verb sent" });
  if (allowedVerbs.indexOf(verb) === -1)
    res.status(422).json({ error: `disallowed verb ${verb} passed` });

  //POST will contain the verb through 'req.body.verb'
  //Any other variables will exist is 'req.body' as well.

  res
    .status(202)
    .json({ test: `test action on server ${req.params.serverId}` });
});

app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(frontendDirectory, "index.html"));
});

wss.on("connection", async (socket: NodeWebSocket) => {
  await mongoClient.connect();
  const db = mongoClient.db("serverMonitor");

  let hcInterval = null;
  let serverInterval = null;
  let jobInterval = null;
  let systemInterval = null;
  let settingsInterval = null;
  let activiesInterval = null;
  let notificationsInterval = null;

  socket.on("error", console.error);

  socket.send(
    JSON.stringify({
      type: "connection.ready",
      payload: { message: "Connected to Server Maintainer" },
    }),
  );

  hcInterval = setInterval(async () => {
    console.log("server status");
    const manifests = await availableManifests();
    socket.send(
      JSON.stringify({
        type: "server.status",
        payload: { status: "running", manifests: manifests },
      }),
    );
  }, 1000);

  serverInterval = setInterval(async () => {
    const servers = db.collection("servers");
    const serverList = await servers.find({ id: { $exists: true } }).toArray();
    socket.send(
      JSON.stringify({
        type: "server.list",
        payload: serverList,
      }),
    );
  }, 1000);

  jobInterval = setInterval(() => {
    console.log("job list");
    const jobList = readFileSync("../testdata/jobs.json", "utf8");
    socket.send(
      JSON.stringify({
        type: "jobs.list",
        payload: jobList,
      }),
    );
  }, 2000);

  jobInterval = setInterval(() => {
    console.log("job history");
    const jobList = readFileSync("../testdata/jobHistory.json", "utf8");
    socket.send(
      JSON.stringify({
        type: "jobs.history",
        payload: jobList,
      }),
    );
  }, 2000);

  systemInterval = setInterval(async () => {
    const [cpu, ram, memory] = await Promise.all([
      cpuStatus(),
      ramStatus(),
      storageStatus(),
    ]);
    const [ramAvailable, ramUsed] = ram;
    const [memoryUsed, memoryAvailable] = memory;

    let payload = {
      cpuUsed: cpu,
      ramUsed: ramUsed,
      ramAvailable: ramAvailable,
      storageUsed: memoryUsed,
      storageAvailable: memoryAvailable,
    };

    socket.send(
      JSON.stringify({
        type: "system.status",
        payload: payload,
      }),
    );
  }, 2000);

  activiesInterval = setInterval(() => {
    console.log("activities list");
    const activityLog = readFileSync("../testdata/activities.json", "utf8");
    socket.send(
      JSON.stringify({
        type: "activities.list",
        payload: activityLog,
      }),
    );
  }, 2000);

  notificationsInterval = setInterval(() => {
    console.log("notifications list");
    const testNotification = {
      message: "Server backup failed",
      type: "warning",
    };
    socket.send(
      JSON.stringify({
        type: "notifications.list",
        payload: testNotification,
      }),
    );
  }, 15000);

  socket.on("close", () => {
    console.log("WebSocket client disconnected");
    clearInterval(hcInterval);
    clearInterval(serverInterval);
    clearInterval(jobInterval);
    clearInterval(systemInterval);
  });
});

const port = Number(process.env.APIPORT ?? 3001);

server.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});
