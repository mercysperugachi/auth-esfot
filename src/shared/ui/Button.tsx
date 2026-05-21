import { Spinner, Button as TamaguiButton, Text } from "tamagui";

interface ButtonProps {
  onPress:    () => void;
  label:      string;
  isLoading?: boolean;
  variant?:   "primary" | "ghost" | "danger";
  disabled?:  boolean;
}

export const Button = ({
  onPress, label, isLoading, variant = "primary", disabled
}: ButtonProps) => {
  const isDisabled = disabled || isLoading;

  const getBgColor = () => {
    if (variant === "ghost") return "transparent";
    if (variant === "danger") return "#DC2626";
    return "#1B3A6B";
  };

  return (
    <TamaguiButton
      onPress={onPress}
      disabled={isDisabled}
      backgroundColor={getBgColor()}
      borderWidth={variant === "ghost" ? 2 : 0}
      borderColor={variant === "ghost" ? "#1B3A6B" : "transparent"}
      paddingVertical={1}
      paddingHorizontal={24}
      borderRadius={12}
      opacity={isDisabled ? 0.5 : 1}
    >
      {isLoading ? (
        <Spinner size="small" color={variant === "ghost" ? "#1B3A6B" : "#fff"} />
      ) : (
        <Text 
          color={variant === "ghost" ? "#1B3A6B" : "#fff"} 
          fontSize={16}
          fontWeight="600"
        >
          {label}
        </Text>
      )}
    </TamaguiButton>
  );
};