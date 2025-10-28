import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#1976d2", // xanh MUI chuẩn
        },
        secondary: {
            main: "#9c27b0",
        },
    },
    shape: {
        borderRadius: 10,
    },
});

export default theme;
