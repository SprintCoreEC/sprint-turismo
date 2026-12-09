import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { getExpoPushToken, requestPushPermission } from "./pushNotifications";
import type { DeviceTokenRegistrar, NotificationPayload, NotificationRouteResolver, PushToken } from "./types";

export async function enablePushNotifications(register?: DeviceTokenRegistrar): Promise<PushToken | null> {
  if (!(await requestPushPermission())) return null;
  const token = await getExpoPushToken();
  if (token && register) await register(token);
  return token;
}

export function toNotificationPayload(response: Notifications.NotificationResponse): NotificationPayload {
  const content = response.notification.request.content;
  return { title: content.title ?? undefined, body: content.body ?? undefined, data: content.data as Record<string, unknown> };
}

export function subscribeToNotificationOpens(onOpen: (payload: NotificationPayload) => void): () => void {
  if (Platform.OS === "web") return () => undefined;
  const subscription = Notifications.addNotificationResponseReceivedListener((response) => onOpen(toNotificationPayload(response)));
  return () => subscription.remove();
}

export async function getInitialNotification(): Promise<NotificationPayload | null> {
  if (Platform.OS === "web") return null;
  const response = Notifications.getLastNotificationResponse();
  return response ? toNotificationPayload(response) : null;
}

export function resolveNotificationRoute(payload: NotificationPayload, resolve: NotificationRouteResolver) {
  return resolve(payload);
}
