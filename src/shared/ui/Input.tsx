import { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";

interface InputProps {
  label:           string;
  value:           string;
  onChangeText:    (t: string) => void;
  placeholder?:    string;
  secureTextEntry?: boolean;
  keyboardType?:   "default" | "email-address" | "numeric";
  error?:          string;
  autoCapitalize?: "none" | "sentences" | "words";
}

export const Input = ({
  label, value, onChangeText, placeholder,
  secureTextEntry, keyboardType = "default", error,
  autoCapitalize = "none",
}: InputProps) => {
  // 1. Creamos un estado local inicializado con la prop secureTextEntry
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      
      {/* 2. Envolvemos el TextInput en un contenedor relativo */}
      <View style={styles.inputContainer}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
          secureTextEntry={isSecure} // 3. Usamos el estado en lugar de la prop directa
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          style={[
            styles.input, 
            error ? styles.inputError : null,
            secureTextEntry && { paddingRight: 45 } // Evita que el texto pise el icono
          ]}
        />
        
        {/* 4. Si el input era de tipo contraseña, renderizamos el botón del ojito */}
        {secureTextEntry && (
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setIsSecure(!isSecure)}
            activeOpacity={0.7}
          >
            <Text style={styles.eyeIcon}>{isSecure ? "🙈" : "👁️"}</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper:        { gap:6 },
  label:          { fontSize:14, fontWeight:"500", color:"#334155" },
  inputContainer: { position: "relative", justifyContent: "center" },
  input:          { borderWidth:1.5, borderColor:"#CBD5E1", borderRadius:10,
                    paddingHorizontal:16, paddingVertical:13, fontSize:15,
                    color:"#0F172A", backgroundColor:"#F8FAFC" },
  inputError:     { borderColor:"#DC2626" },
  error:          { fontSize:12, color:"#DC2626" },
  eyeButton:      { position: "absolute", right: 15, padding: 4 },
  eyeIcon:        { fontSize: 18 }
});