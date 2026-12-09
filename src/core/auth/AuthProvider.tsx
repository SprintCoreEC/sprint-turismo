import type { Session } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getSupabaseClient } from "../../integrations/supabase/client";
import { hasSupabaseConfig } from "../config/env";
import { captureError } from "../monitoring/monitoring";

type AuthValue = {
  configured: boolean;
  ready: boolean;
  session: Session | null;
  signIn(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
  getAccessToken(): Promise<string | null>;
};

const AuthContext = createContext<AuthValue | undefined>(undefined);

export function AuthProvider({ children }: React.PropsWithChildren) {
  const [ready, setReady] = useState(!hasSupabaseConfig);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    let alive = true;
    void supabase.auth.getSession().then(({ data, error }) => {
      if (error) captureError(error, "auth.restore");
      if (alive) {
        setSession(data.session);
        setReady(true);
      }
    });
    const { data } = supabase.auth.onAuthStateChange((_event, next) =>
      setSession(next),
    );
    return () => {
      alive = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const value = useMemo<AuthValue>(
    () => ({
      configured: hasSupabaseConfig,
      ready,
      session,
      async signIn(email, password) {
        const supabase = getSupabaseClient();
        if (!supabase) throw new Error("Supabase is not configured.");
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      },
      async signOut() {
        const supabase = getSupabaseClient();
        if (!supabase) return;
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        setSession(null);
      },
      async getAccessToken() {
        return session?.access_token ?? null;
      },
    }),
    [ready, session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used within AuthProvider.");
  return value;
}
