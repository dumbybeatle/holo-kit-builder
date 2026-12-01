import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

const AuthContext = createContext<{ user: User | null; loading: boolean }>({ user: null, loading: true });
export const useAgentAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const queryClient = useQueryClient();
  useEffect(() => {
    let mounted = true;
    let version = 0;
    async function refresh() {
      const current = ++version;
      try {
        const { data } = await supabase.auth.getUser();
        if (mounted && version === current) setUser(data.user);
      } finally {
        if (mounted && version === current) setLoading(false);
      }
    }
    const { data: subscription } = supabase.auth.onAuthStateChange(event => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      if (event === "SIGNED_OUT") { ++version; setUser(null); setLoading(false); }
      else { queueMicrotask(() => { void refresh(); }); queryClient.invalidateQueries(); }
      router.invalidate();
    });
    void refresh();
    return () => { mounted = false; subscription.subscription.unsubscribe(); };
  }, [router, queryClient]);
  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>;
}