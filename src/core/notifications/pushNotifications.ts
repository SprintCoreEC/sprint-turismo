import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { captureError } from "../monitoring/monitoring";

export type ExpoPushToken = { token: string; platform: "ios" | "android"; projectId: string };
if (Platform.OS !== "web") Notifications.setNotificationHandler({ handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: true }) });

export async function requestPushPermission(): Promise<boolean> {
  try {
    if (!Device.isDevice) return false;
    if (Platform.OS === "android") await Notifications.setNotificationChannelAsync("default", { name: "Notifications", importance: Notifications.AndroidImportance.MAX });
    const current = await Notifications.getPermissionsAsync();
    if (current.status === "granted") return true;
    return current.canAskAgain && (await Notifications.requestPermissionsAsync()).status === "granted";
  } catch (error) { captureError(error, "push.permission"); return false; }
}

export async function getExpoPushToken(): Promise<ExpoPushToken | null> {
  try {
    if (!Device.isDevice || (await Notifications.getPermissionsAsync()).status !== "granted") return null;
    const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
    if (!projectId) return null;
    const result = await Notifications.getExpoPushTokenAsync({ projectId });
    return { token: result.data, projectId, platform: Platform.OS === "ios" ? "ios" : "android" };
  } catch (error) { captureError(error, "push.token"); return null; }
}
