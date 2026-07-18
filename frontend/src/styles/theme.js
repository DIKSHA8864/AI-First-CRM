import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    typography: {
        fontFamily: "Inter, sans-serif",
    },

    palette: {
        primary: {
            main: "#0F766E",
        },

        secondary: {
            main: "#14B8A6",
        },

        background: {
            default: "#F4F7F9",
        },
    },

    shape: {
        borderRadius: 16,
    },

    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: 20,
                    boxShadow: "0 10px 30px rgba(15,118,110,.08)",
                },
            },
        },

        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 14,
                    textTransform: "none",
                    fontWeight: 600,
                    padding: "12px 24px",
                },
            },
        },

        MuiTextField: {
            styleOverrides: {
                root: {
                    marginTop: 12,
                },
            },
        },
    },
});

export default theme;