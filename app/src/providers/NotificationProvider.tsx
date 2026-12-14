import { createContext, useEffect, useState } from "react";

type NotificationContext = {
  actions: {
    queueNotification: (
      _notification: string,
      _type?: Notification["type"],
    ) => void;
    removeNotification: (_id: string) => void;
  };
  state: {
    notifications: Notification[];
  };
};

export type Notification = {
  id: string;
  message: string;
  timestamp: Date;
  type: "success" | "error" | "warning";
};

export const NotificationContext = createContext<
  NotificationContext | undefined
>(undefined);

export function NotificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [notificationList, setNotificationList] = useState<Notification[]>([]);

  const queueNotification = (notification: string, type = "success") => {
    // @ts-ignore - @TODO: I can't figure this one out yet.
    setNotificationList((prev: Notification[]) => {
      return [
        {
          id: crypto.randomUUID(),
          message: notification,
          timestamp: new Date(),
          type,
        },
        ...prev,
      ];
    });
  };

  const removeNotification = (notificationId: string) => {
    setNotificationList((prev) => {
      return prev.filter((notification) => {
        return notification.id !== notificationId;
      });
    });
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      const now = Date.now();

      setNotificationList((prev) => {
        return prev
          .map((previousNotification) => {
            if (now - previousNotification.timestamp.getTime() < 3000) {
              return previousNotification;
            }

            return null;
          })
          .filter((previousNotification) => {
            return previousNotification !== null;
          });
      });
    }, 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        state: { notifications: notificationList },
        actions: { queueNotification, removeNotification },
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}
