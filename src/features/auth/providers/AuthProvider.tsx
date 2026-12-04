import { useEffect, type ReactNode } from "react";
import { supabase } from "../../../lib/supabase";
import { useAuthStore } from "../store/authStore";

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const setLoading = useAuthStore((state) => state.setLoading);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
          setAuth(session);
          console.log("Auth Event:", _event);
          setLoading(false);
        });
    const initializeAuth = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        setAuth(data.session);
      } catch (error) {
        console.error("Auth initialization failed:", error);
        clearAuth();
      } finally {
        setLoading(false);
      }
    };
    initializeAuth();

    return () => subscription.unsubscribe();
  }, [setAuth,setLoading,clearAuth]);

  return <div>{children}</div>;
};
