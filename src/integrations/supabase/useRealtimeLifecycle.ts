import { useEffect } from "react";
import { AppState, Platform } from "react-native";
import { getSupabaseClient } from "./client";
import { captureError } from "../../core/monitoring/monitoring";

/** Safely resumes existing Supabase realtime channels after foreground/network recovery. */
export function useSupabaseRealtimeLifecycle(isOnline: boolean): void {
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase || Platform.OS === "web") return;
    const reconnect = () => {
      if (
        !isOnline ||
        AppState.currentState !== "active" ||
        supabase.getChannels().length === 0
      )
        return;
      try {
        if (!supabase.realtime.isConnected()) supabase.realtime.connect();
      } catch (error) {
        captureError(error, "supabase.realtime.resume");
      }
    };
    reconnect();
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") reconnect();
    });
    return () => subscription.remove();
  }, [isOnline]);
}
