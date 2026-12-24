import { useContext, useEffect, useState } from "react";
import { bindWSEvent } from "../../utils/websocketEvent";
import { ConnectionContext } from "../../providers/ConnectionProvider";

import Card from "../shared/Card";
import styles from "./servers.module.css";
import { calculateDuration, dateFormatter } from "../../utils/dates";
import messageServer from "../../api/messageServer";
import { NotificationContext } from "../../providers/NotificationProvider";
// import shared from "./shared.module.css";

export type ServerDefinition = {
  game: string;
  name: string;
  image: string;
  running: boolean;
  activePlayers: number;
  memoryUse: number;
  uptime: string | null;
  startTime: string | null;
  endTime: string | null;
};

function Server({ serverData }: { serverData: any }) {
  const notificationContext = useContext(NotificationContext);

  if (!notificationContext) throw new Error("Notification Context unreachable");

  const { queueNotification } = notificationContext.actions;

  return (
    <Card>
      <div
        style={{
          display: "grid",
          gridTemplateRows: "3.5cap 2cap 5.5cap 5.5cap",
          gridTemplateColumns: "repeat(2, calc(50% - 5px)",
          columnGap: 10,
          fontSize: 16,
        }}
      >
        <img src={serverData.image} className={styles.heroImage} />
        <div className={styles.serverName}>
          {serverData.game} &middot; {serverData.name}
        </div>
        <div
          className={`${styles.serverStatus} ${serverData.running ? styles.running : ""}`}
        >
          {serverData.running === true ? "running" : "stopped"}
        </div>
        <div
          className={`${styles.serverStats} ${!serverData.running && styles.idle}`}
        >
          <div>
            Players <br />
            {serverData.activePlayers}/16
          </div>

          {serverData.running && (
            <div>
              Memory <br />
              {serverData.memoryUse}GB / 32GB
            </div>
          )}

          {serverData.running ? (
            <div>
              Uptime <br />
              {calculateDuration(serverData.startTime, new Date())}
            </div>
          ) : serverData.endTime ? (
            <div>
              Last Active <br />
              {dateFormatter(serverData.endTime)}
            </div>
          ) : (
            <>
              <div>
                Last Active <br />
                Never
              </div>
            </>
          )}
        </div>
        <div
          className={`${styles.serverActions} ${!serverData.running && styles.idle}`}
        >
          <button>Manage</button>
          {serverData.running && (
            <>
              <button>Restart</button>

              <button className={styles.stop}>Stop</button>
            </>
          )}
          {!serverData.running && (
            <>
              <button
                onClick={() => {
                  queueNotification("server 1 starting...");
                  messageServer(
                    "1",
                    {
                      verb: "start",
                    },
                    "post",
                  );
                }}
                className={styles.start}
              >
                Start
              </button>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}

export function ServerList({ limit }: { limit?: number }) {
  const [servers, setServers] = useState<ServerDefinition[]>([]);

  const connectionContext = useContext(ConnectionContext);
  const connectionCtxt = connectionContext;

  (useEffect(() => {
    let unbind: null | (() => void) = null;

    const _init = async function () {
      if (connectionCtxt?.state.socket) {
        unbind = bindWSEvent(
          connectionCtxt?.state.socket,
          "server.list",
          (payload) => {
            setServers(
              (payload as ServerDefinition[]).sort(
                (a, b) => Number(b.running) - Number(a.running),
              ),
            );
          },
        );
      }
    };

    _init();

    return () => {
      unbind?.();
    };
  }),
    [connectionContext]);

  if (servers.length === 0) return <>Loading Servers...</>;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "18px",
      }}
    >
      {servers.slice(0, limit ? limit : servers.length).map((server) => (
        <div>
          <Server serverData={server} />
        </div>
      ))}
    </div>
  );
}
