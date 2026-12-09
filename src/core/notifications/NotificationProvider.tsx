import { createContext, useContext, useEffect, useState } from "react";
import { getInitialNotification, subscribeToNotificationOpens } from "./notificationService";
import type { NotificationPayload } from "./types";

const NotificationContext = createContext<NotificationPayload | null>(null);
export function NotificationProvider({ children, onOpen }: React.PropsWithChildren<{ onOpen?: (payload: NotificationPayload) => void }>) {
  const [lastOpened, setLastOpened] = useState<NotificationPayload | null>(null);
  useEffect(() => {
    const handleOpen = (payload: NotificationPayload) => { setLastOpened(payload); onOpen?.(payload); };
    void getInitialNotification().then((payload) => { if (payload) handleOpen(payload); });
    return subscribeToNotificationOpens(handleOpen);
  }, [onOpen]);
  return <NotificationContext.Provider value={lastOpened}>{children}</NotificationContext.Provider>;
}
export const useLastOpenedNotification = () => useContext(NotificationContext);
