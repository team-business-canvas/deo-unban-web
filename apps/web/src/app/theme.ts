import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    navy: Palette["primary"];
    border: { main: string; hover: string };
    textGray: {
      primary: string;
      secondary: string;
      tertiary: string;
      placeholder: string;
      heading: string;
      stepper: string;
    };
    surface: {
      light: string;
      medium: string;
    };
  }
  interface PaletteOptions {
    navy?: PaletteOptions["primary"];
    border?: { main: string; hover: string };
    textGray?: {
      primary: string;
      secondary: string;
      tertiary: string;
      placeholder: string;
      heading: string;
      stepper: string;
    };
    surface?: {
      light: string;
      medium: string;
    };
  }
}

const theme = createTheme({
  typography: {
    fontFamily: '"SUIT", sans-serif',
  },
  palette: {
    primary: {
      main: "#2563EB",
      dark: "#1E40AF",
      light: "#2563EB1A",
    },
    navy: {
      main: "#192352",
      dark: "#14235A",
      light: "#192352",
      contrastText: "#FFFFFF",
    },
    border: {
      main: "#E8EAEC",
      hover: "#D1D5DB",
    },
    textGray: {
      primary: "#323740",
      secondary: "#595F6B",
      tertiary: "#7C818E",
      placeholder: "#9DA2AF",
      heading: "#16171B",
      stepper: "#374151",
    },
    surface: {
      light: "#F9FAFB",
      medium: "#F4F6F8",
    },
    error: {
      main: "#EF4444",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          height: "60px",
          borderRadius: "6px",
          fontWeight: 700,
          fontSize: "20px",
          textTransform: "none" as const,
          boxShadow: "none",
          "&:hover": {
            backgroundColor: "#1E40AF",
            boxShadow: "none",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "10px",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#E8EAEC",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#2563EB",
          },
          "&.Mui-focused": {
            boxShadow: "0px 0px 0px 3px #2563EB26",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#2563EB",
          },
          "& input::placeholder": {
            color: "#9DA2AF",
            opacity: 1,
          },
        },
      },
    },
  },
});

export default theme;
