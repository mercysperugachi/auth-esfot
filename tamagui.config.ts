import { config } from "@tamagui/config/v3";
import { createTamagui } from "tamagui";
import { createAnimations } from '@tamagui/animations-react-native';



const animations = createAnimations({
  quick: {type: 'spring',damping: 20,mass: 1,stiffness: 250,},

});

const tamaguiConfig = createTamagui({
  ...config,
  animations,
  
});

type AppConfig = typeof tamaguiConfig;

declare module "tamagui" {
  interface TamaguiCustomConfig extends AppConfig {}
}

export default tamaguiConfig;
