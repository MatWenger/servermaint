import { useContext, useEffect, useState } from "react";
import { dateFormatter } from "../../utils/dates";
import styles from "./activitylog.module.css";
import { bindWSEvent } from "../../utils/websocketEvent";
import { ConnectionContext } from "../../providers/ConnectionProvider";

export type Activity = {
  id: string;
  success: boolean;
  header: string;
  message: string;
  timestamp: string;
};

function Activity({ activity }: { activity: Activity }) {
  return (
    <div className={styles.activity}>
      <div
        className={`${styles.activityIcon} ${activity.success && styles.success}`}
      >
        {activity.success ? <>✓</> : <>❌</>}
      </div>

      <div className={styles.activityMessage}>
        <span>{activity.header}</span> <br />
        <span>{activity.message}</span>
      </div>

      <div className={styles.activityTimestamp}>
        {dateFormatter(activity.timestamp)}
      </div>
    </div>
  );
}

export function ActivityLog({ limit }: { limit?: number }) {
  const connectionContext = useContext(ConnectionContext);
  const connectionCtxt = connectionContext;

  const [activities, setActivities] = useState<Activity[]>([]);
  useEffect(() => {
    let unbind: null | (() => void) = null;

    const _init = async function () {
      if (connectionCtxt?.state.socket) {
        unbind = bindWSEvent(
          connectionCtxt?.state.socket,
          "activities.list",
          (payload) => {
            setActivities(payload as Activity[]);
          },
        );
      }
    };

    _init();

    return () => {
      unbind?.();
    };
  }, [connectionContext]);

  if (activities.length === 0) return <>Loading Activity Log...</>;

  return (
    <div className={styles.activityList}>
      {activities
        .slice(0, limit ? limit : activities.length)
        .map((activity: Activity) => (
          <Activity activity={activity} />
        ))}
    </div>
  );
}
