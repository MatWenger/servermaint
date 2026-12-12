import express, { type Request, type Response } from "express";
import { createServer } from "node:http";
import { WebSocketServer, type WebSocket as NodeWebSocket } from "ws";
import { readFileSync } from "node:fs";

const app = express();
const server = createServer(app);

// Express and WebSocket share the same HTTP server.
const wss = new WebSocketServer({
  server,
  path: "/ws",
});

app.use(express.json());

app.get("/api/health", (req: Request, res: Response) => {
  console.log("healthcheck");
  res.json({ status: "ok" });
});

wss.on("connection", (socket: NodeWebSocket) => {
  let hcInterval = null;
  let serverInterval = null;
  let jobInterval = null;
  let systemInterval = null;
  let settingsInterval = null;
  let activiesInterval = null;

  console.log("WebSocket client connected");

  socket.on("error", console.error);

  socket.send(
    JSON.stringify({
      type: "connection.ready",
      payload: { message: "Connected to Server Maintainer" },
    }),
  );

  hcInterval = setInterval(() => {
    console.log("server status");
    socket.send(
      JSON.stringify({
        type: "server.status",
        payload: { status: "running" },
      }),
    );
  }, 1000);

  serverInterval = setInterval(() => {
    console.log("server list");
    const serverList = readFileSync("../testdata/servers.json", "utf8");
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
        type: "job.list",
        payload: jobList,
      }),
    );
  }, 2000);

  systemInterval = setInterval(() => {
    console.log("system status");
    const systemStatus = readFileSync("../testdata/system.json", "utf8");
    socket.send(
      JSON.stringify({
        type: "system.status",
        payload: systemStatus,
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
