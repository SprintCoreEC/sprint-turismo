import { env } from "../config/env";

export class HttpError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly body?: unknown,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

type HttpOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  timeoutMs?: number;
  authToken?: string | null;
};

export class HttpClient {
  constructor(private readonly baseUrl = env.backendUrl) {}
  async request<T>(path: string, options: HttpOptions = {}): Promise<T> {
    if (!this.baseUrl)
      throw new HttpError("EXPO_PUBLIC_BACKEND_URL is not configured.", 0);
    const controller = new AbortController();
    const timeout = setTimeout(
      () => controller.abort(),
      options.timeoutMs ?? 15_000,
    );
    const headers = new Headers(options.headers);
    if (options.authToken)
      headers.set("Authorization", `Bearer ${options.authToken}`);
    const body =
      options.body instanceof FormData || typeof options.body === "string"
        ? options.body
        : options.body === undefined
          ? undefined
          : JSON.stringify(options.body);
    if (
      body &&
      !(options.body instanceof FormData) &&
      !headers.has("Content-Type")
    )
      headers.set("Content-Type", "application/json");
    try {
      const response = await fetch(`${this.baseUrl}${path}`, {
        ...options,
        body,
        headers,
        signal: options.signal ?? controller.signal,
      });
      const text = await response.text();
      const payload: unknown = text ? JSON.parse(text) : null;
      if (!response.ok)
        throw new HttpError(
          `HTTP ${response.status}`,
          response.status,
          payload,
        );
      return payload as T;
    } catch (error) {
      if (error instanceof HttpError) throw error;
      throw new HttpError(
        error instanceof Error && error.name === "AbortError"
          ? "Request timed out."
          : "Network request failed.",
        0,
      );
    } finally {
      clearTimeout(timeout);
    }
  }
  get<T>(path: string, options?: HttpOptions) {
    return this.request<T>(path, { ...options, method: "GET" });
  }
  post<T>(path: string, body?: unknown, options?: HttpOptions) {
    return this.request<T>(path, { ...options, method: "POST", body });
  }
}

export const http = new HttpClient();
