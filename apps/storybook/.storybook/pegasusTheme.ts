// @ts-expect-error - Version mismatch: theming types missing in v8 install for v10 core
import { create } from "@storybook/theming";

export default create({
  base: "light",
  brandTitle: "Pegasus Design System",
  brandUrl: "https://www.flypgs.com",
  brandImage: "./logo-pegasus.svg", // Using a placeholder or finding a real URL is better, but this is standard pattern
  // Or just text if reliable image not available:
  // brandTitle: 'Pegasus UI',

  // Colors
  colorPrimary: "#fdb813", // Pegasus Primary
  colorSecondary: "#fa660b", // Pegasus Secondary

  // UI
  appBg: "#f5f5f5",
  appContentBg: "#ffffff",
  appBorderColor: "#dedede",
  appBorderRadius: 4,

  // Typography
  fontBase: '"Open Sans", sans-serif',
  fontCode: "monospace",

  // Text colors
  textColor: "#323a47",
  textInverseColor: "#ffffff",

  // Toolbar default and active colors
  barTextColor: "#999999",
  barSelectedColor: "#fa660b", // Secondary Orange for better contrast on white
  barBg: "#ffffff",

  // Form colors
  inputBg: "#ffffff",
  inputBorder: "#cad0db",
  inputTextColor: "#323a47",
  inputBorderRadius: 4,
});
