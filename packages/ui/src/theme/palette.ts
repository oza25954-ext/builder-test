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
};
