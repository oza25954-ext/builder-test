import { type PaletteOptions } from "@mui/material";

export const palette: PaletteOptions = {
  // BACKGROUND
  background: {
    default: "#ffffff",
    paper: "#ffffff",
  },

  // COMMON
  common: {
    black: "#000000",
    white: "#ffffff",
  },

  // ERROR
  error: {
    contrastText: "#ffffff",
    dark: "#ab171d", // tertiary kullanıldı
    light: "#fffafa",
    main: "#ff1d1e",
  },

  // GREY
  grey: {
    100: "#f4f9fe",
    200: "#f3f6f8",
    300: "#e0e0e0",
    400: "#cad0db",
    50: "#f8fcff",
    500: "#9e9e9e",
    600: "#7c8594",
    700: "#616161",
    800: "#4a5261",
    900: "#212121",
  },

  // INFO
  info: {
    contrastText: "#ffffff",
    dark: "#1b82d1",
    light: "#6cc2d9",
    main: "#44a4f3",
  },

  mode: "light",

  // PRIMARY (Base color set)
  primary: {
    contrastText: "#000000",
    dark: "#f7a500",
    light: "#ffc847",
    main: "#fdb813",
  },

  // SECONDARY
  secondary: {
    contrastText: "#ffffff",
    dark: "#ed610a",
    light: "#ff7119",
    main: "#fa660b",
  },

  // SUCCESS
  success: {
    contrastText: "#ffffff",
    dark: "#6fa60f",
    light: "#9dc319",
    main: "#80c313",
  },
  // TEXT
  text: {
    disabled: "#cad0db",
    primary: "#323a47",
    secondary: "#4a5261",
  },
  // WARNING — İstersen secondary ile eşleyebilirsin
  warning: {
    contrastText: "#000000",
    dark: "#ed610a",
    light: "#ff7119",
    main: "#fa660b",
  },
};
