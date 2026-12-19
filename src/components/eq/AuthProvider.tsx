"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";

export interface Profile {
  id: string;
  nickname: string;
  email: string;
  marketing_agree: boolean;
  is_admin: boolean;
  created_at: string;
}

interface AuthState {
  configured: boolean;
  loading: boolean;
  session: Session | null;
  profile: Profile | null;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState>({
  configured: false,
  loading: false,
  session: null,
  profile: null,
  refreshProfile: async () => {},
  signOut: async () => {},
});

export const PENDING_KEY = "eq:pending-diagnosis";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(supabaseConfigured);

  const loadProfile = useCallback(async (s: Session | null) => {
    const sb = getSupabase();
    if (!sb || !s) {
      setProfile(null);
      return;
    }
    const { data } = await sb.from("profiles").select("*").eq("id", s.user.id).maybeSingle();
    setProfile((data as Profile) ?? null);

    // 가입 전에 해 둔 진단 결과가 있으면 회원 기록으로 옮긴다
    try {
      const raw = localStorage.getItem(PENDING_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        const { error } = await sb.from("diagnoses").insert({ type: p.type, scores: p.scores });
        if (!error) localStorage.removeItem(PENDING_KEY);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    let alive = true;
    sb.auth.getSession().then(async ({ data }) => {
      if (!alive) return;
      setSession(data.session);
      await loadProfile(data.session);
      if (alive) setLoading(false);
    });
    const { data: sub } = sb.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
        // 콜백 안에서 바로 DB를 부르면 잠금이 걸릴 수 있어 다음 틱으로 미룸
        setTimeout(() => loadProfile(s), 0);
      }
    });
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, [loadProfile]);

  const value: AuthState = {
    configured: supabaseConfigured,
    loading,
    session,
    profile,
    refreshProfile: () => loadProfile(session),
    signOut: async () => {
      await getSupabase()?.auth.signOut();
      setSession(null);
      setProfile(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
