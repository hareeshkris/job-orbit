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
    let isActive = true;
    let authEventVersion = 0;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isActive) return;
      authEventVersion++;

      setAuth(session);
      setLoading(false);
    });
    const initializeAuth = async () => {
      const requestVersion = authEventVersion;

      try {
        setLoading(true);

        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (isActive && requestVersion === authEventVersion) {
          setAuth(data.session);
        }
      } catch (error) {
        console.error("Auth initialization failed:", error);
        if (isActive && requestVersion === authEventVersion) {
          clearAuth();
        }
      } finally {
        if (isActive && requestVersion === authEventVersion) {
          setLoading(false);
        }
      }
    };
    initializeAuth();

    return () => {
      isActive = false;
      subscription.unsubscribe();
    };
  }, [setAuth, setLoading, clearAuth]);

  return <div>{children}</div>;
};
