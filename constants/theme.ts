/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const tintColorLight = "#DA1249"; // primary
const tintColorDark = "#DA1249";

export const Colors = {
  light: {
    text: "#484848",
    textSecondary: "#767676",
    background: "#FFFFFF",
    surface: "#F7F7F7",
    border: "#E0E0E0",
    primary: "#DA1249",
    secondary: "#00A699",
    accent: "#FC642D",
    tint: tintColorLight,
    icon: "#767676",
    tabIconDefault: "#767676",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ECEDEE",
    textSecondary: "#9BA1A6",
    background: "#151718",
    surface: "#1E1F20",
    border: "#2A2B2C",
    primary: "#DA1249",
    secondary: "#00A699",
    accent: "#FC642D",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "AirbnbCereal-Regular",
    medium: "AirbnbCereal-Medium",
    bold: "AirbnbCereal-Bold",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "AirbnbCereal-Regular",
    medium: "AirbnbCereal-Medium",
    bold: "AirbnbCereal-Bold",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "'AirbnbCereal-Regular', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    medium: "'AirbnbCereal-Medium', system-ui, sans-serif",
    bold: "'AirbnbCereal-Bold', system-ui, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
