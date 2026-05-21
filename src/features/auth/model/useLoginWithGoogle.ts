import { useMutation } from "@tanstack/react-query";
import { supabase } from "@/shared/api/supabase";
import * as WebBrowser from "expo-web-browser";
import * as AuthSession from "expo-auth-session";
import * as QueryParams from "expo-auth-session/build/QueryParams";
import { Alert } from "react-native";

WebBrowser.maybeCompleteAuthSession();

export const useLoginWithGoogle = () => {
  return useMutation({
    mutationFn: async () => {
      const redirectUrl = AuthSession.makeRedirectUri();
      
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: redirectUrl,
          skipBrowserRedirect: true,
        },
      });

      if (error) throw error;
      if (!data.url) throw new Error("No se pudo obtener la URL de Google.");

      const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUrl);

      // --- AQUÍ EMPIEZAN LOS CHISMOSOS ---
      if (result.type === "success") {
        const { url } = result;
        const { params, errorCode } = QueryParams.getQueryParams(url);
        
        if (errorCode) throw new Error(errorCode);

        if (params.access_token && params.refresh_token) {
          Alert.alert("¡Tokens recibidos!", "Intentando iniciar sesión...");
          
          const { error: sessionError } = await supabase.auth.setSession({
            access_token: params.access_token,
            refresh_token: params.refresh_token,
          });
          
          if (sessionError) throw sessionError;
          
          Alert.alert("¡Éxito!", "Sesión guardada. Deberías ir al Home ahora.");
        } else if (params.code) {
          Alert.alert("¡Código recibido!", "Intercambiando por tokens...");
          const { error: codeError } = await supabase.auth.exchangeCodeForSession(params.code);
          if (codeError) throw codeError;
          Alert.alert("¡Éxito!", "Sesión guardada. Deberías ir al Home ahora.");
        } else {
          Alert.alert("Error raro", "Google no mandó credenciales en la URL.");
        }
      } else {
        Alert.alert("Cancelado", `El resultado fue: ${result.type}`);
      }
    },
    onError: (error: any) => {
      Alert.alert("Error general", error.message);
    }
  });
};