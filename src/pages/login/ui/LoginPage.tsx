import { useLogin } from "@/features/auth/model/useLogin";
import { router } from "expo-router";
import LottieView from "lottie-react-native";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// Asegúrate de que la ruta de tu nuevo hook sea correcta
import { theme } from "@/core/styles/theme";
import { useLoginWithGoogle } from "@/features/auth/model/useLoginWithGoogle";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";

export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useLogin();
  const loginWithGoogle = useLoginWithGoogle(); // Tu nuevo hook

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Campos requeridos", "Completa email y contraseña.");
      return;
    }
    try {
      await login.mutateAsync({ email, password });
    } catch (err: any) {
      Alert.alert("Error", err.message ?? "Credenciales incorrectas.");
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.lottieContainer}>
              <LottieView
                source={{ uri: "https://lottie.host/0f86ead6-8820-42bc-b70c-0a2c5f87e9bb/KH6pEzLImT.json" }}
                autoPlay
                loop
                style={styles.lottie}
              />
            </View>
            <Text style={styles.title}>Bienvenido</Text>
            <Text style={styles.subtitle}>ESFOT — Inicia sesión</Text>
          </View>

          <View style={styles.form}>
            <Input
              label="Correo electrónico"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              placeholder="tu@correo.com"
            />
            <Input
              label="Contraseña"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="Tu contraseña"
            />
            <TouchableOpacity onPress={() => router.push("/(auth)/forgot-password")} style={{ alignSelf:"flex-end" }}>
              <Text style={styles.link}>¿Olvidaste tu contraseña?</Text>
            </TouchableOpacity>
            
            <Button onPress={handleLogin} isLoading={login.isPending} label="Iniciar sesión" />
            
            {/* --- NUEVO BOTÓN DE GOOGLE --- */}
            <Button 
              onPress={() => loginWithGoogle.mutate()} 
              isLoading={loginWithGoogle.isPending} 
              label="Continuar con Google" 
              variant="ghost" 
            />

            <TouchableOpacity onPress={() => router.push("/(auth)/register")} style={{ alignItems:"center" }}>
              <Text style={styles.linkMuted}>
                ¿No tienes cuenta? <Text style={{ color: theme.colors.primary, fontWeight:"700" }}>Regístrate</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};


const styles = StyleSheet.create({
  container: { flex:1, backgroundColor: theme.colors.bg },
  scroll:    { flexGrow:1, justifyContent:"center", padding:24 },
  card:      { backgroundColor: theme.colors.card, borderRadius:20, overflow:"hidden", ...theme.shadow.card },
  header:    { backgroundColor: theme.colors.primary, padding:32, alignItems:"center" },
  lottieContainer: { width:100, height:100, marginBottom:12 },
  lottie:    { width:"100%", height:"100%" },
  title:     { color:"#fff", fontSize:26, fontWeight:"700", marginBottom:4 },
  subtitle:  { color:"rgba(255,255,255,0.75)", fontSize:14 },
  form:      { padding:28, gap:16 },
  link:      { color: theme.colors.accent, fontSize:14 },
  linkMuted: { color: theme.colors.textMuted, fontSize:14 },
});