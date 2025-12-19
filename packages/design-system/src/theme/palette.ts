import { PaletteOptions } from "@mui/material";

export const palette: PaletteOptions = {
  mode: "light",

  // PRIMARY (Base color set)
  primary: {
    main: "#fdb813",
    dark: "#f7a500",
    light: "#ffc847",
    contrastText: "#000000",
  },

  // SECONDARY
  secondary: {
    main: "#fa660b",
    dark: "#ed610a",
    light: "#ff7119",
    contrastText: "#ffffff",
  },

  // ERROR
  error: {
    main: "#ff1d1e",
    light: "#fffafa",
    dark: "#ab171d", // tertiary kullanıldı
    contrastText: "#ffffff",
  },

  // SUCCESS
  success: {
    main: "#80c313",
    light: "#9dc319",
    dark: "#6fa60f",
    contrastText: "#ffffff",
  },

  // INFO
  info: {
    main: "#44a4f3",
    light: "#6cc2d9",
    dark: "#1b82d1",
    contrastText: "#ffffff",
  },

  // WARNING — İstersen secondary ile eşleyebilirsin
  warning: {
    main: "#fa660b",
    light: "#ff7119",
    dark: "#ed610a",
    contrastText: "#000000",
  },

  // TEXT
  text: {
    primary: "#323a47",
    secondary: "#4a5261",
    disabled: "#cad0db",
  },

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
  // GREY
  grey: {
    50: "#f8fcff",
    100: "#f4f9fe",
    200: "#f3f6f8",
    300: "#e0e0e0",
    400: "#cad0db",
    500: "#9e9e9e",
    600: "#7c8594",
    700: "#616161",
    800: "#4a5261",
    900: "#212121",
  },
};
