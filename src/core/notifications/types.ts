export type PushPlatform = "ios" | "android";
export type PushToken = { token: string; platform: PushPlatform; projectId: string };
export type NotificationPayload = { title?: string; body?: string; data: Record<string, unknown> };
export type DeviceTokenRegistrar = (token: PushToken) => Promise<void>;
export type NotificationRouteResolver = (payload: NotificationPayload) => { name: string; params?: object } | null;
