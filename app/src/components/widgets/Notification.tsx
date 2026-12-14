import { useContext, useEffect } from "react";
import styles from "./notifications.module.css";
import { NotificationContext } from "../../providers/NotificationProvider";
import { ConnectionContext } from "../../providers/ConnectionProvider";
import { bindWSEvent } from "../../utils/websocketEvent";

type NotificationPayload = {
  message: string;
  type: "success" | "error" | "warning";
};

export default function Notifications() {
  const notificationContext = useContext(NotificationContext);
  const connectionContext = useContext(ConnectionContext);
  const connectionCtxt = connectionContext;

  if (!notificationContext) return <></>;
  if (!connectionCtxt) return <></>;

  const { notifications } = notificationContext.state;
  const { removeNotification, queueNotification } = notificationContext.actions;

  (useEffect(() => {
    let unbind: null | (() => void) = null;

    const _init = async function () {
      if (connectionCtxt?.state.socket) {
        unbind = bindWSEvent(
          connectionCtxt?.state.socket,
          "notifications.list",
          (payload) => {
            const typedPayload = payload as unknown as NotificationPayload;
            queueNotification(typedPayload.message, typedPayload.type);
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

  if (notifications === null) {
    return <></>;
  }

  return (
    <div className={`${styles.notificationList}`}>
      {" "}
      {notifications.map((notification) => {
        let notificationClasses = {
          success: styles.success,
          error: styles.error,
          warning: styles.warning,
        };
        return (
          <div
            aria-live="polite"
            onClick={() => {
              removeNotification(notification.id);
            }}
            className={`${styles.notification} ${notificationClasses[notification.type]}`}
          >
            {notification.message}
          </div>
        );
      })}
    </div>
  );
}
