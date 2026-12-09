import * as Sentry from "@sentry/react-native";
import { env } from "../config/env";

Sentry.init({
  dsn: env.sentryDsn,
  environment: env.sentryEnvironment,
  enabled: Boolean(env.sentryDsn),
  sendDefaultPii: false,
  tracesSampleRate: 0.1,
  beforeSend(event) {
    if (event.request)
      event.request = { url: event.request.url, method: event.request.method };
    return event;
  },
});

export function captureError(error: unknown, operation: string): void {
  Sentry.withScope((scope) => {
    scope.setTag("operation", operation);
    Sentry.captureException(error);
  });
}

export { Sentry };
