import { useState } from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { Input as TamaguiInput, YStack, Text, XStack } from "tamagui";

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
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  return (
    <YStack gap="$2" width="100%">
      <Text fontSize={14} fontWeight="500" color="$color11">
        {label}
      </Text>
      
      <XStack width="100%" position="relative" alignItems="center">
        <TamaguiInput
          flex={1}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          secureTextEntry={isSecure}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          borderColor={error ? "$red10" : "$borderColor"}
          borderWidth={1.5}
          focusStyle={{ borderColor: error ? "$red10" : "$blue10" }}
          paddingRight={secureTextEntry ? 45 : 16}
        />
        
        {secureTextEntry && (
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setIsSecure(!isSecure)}
            activeOpacity={0.7}
          >
            <Text fontSize={18}>{isSecure ? "🙈" : "👁️"}</Text>
          </TouchableOpacity>
        )}
      </XStack>
      
      {error && <Text fontSize={12} color="$red10">{error}</Text>}
    </YStack>
  );
};

const styles = StyleSheet.create({
  eyeButton: {
    position: "absolute",
    right: 15,
    padding: 4,
  }
});