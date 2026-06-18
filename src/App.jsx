import { useEffect } from "react"; 
import {
    createTheme,
    StyledEngineProvider,
    ThemeProvider,
} from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import Aos from "aos";
import "aos/dist/aos.css"; 

const theme = createTheme({
    palette: {
        mode: "light",
        background: {
            default: "#000000",
            paper: "#fff",
        },
        text: {
            primary: "#000",
            secondary: "#B3B3B2",
        },
    },
    typography: {
        fontFamily: '"Lexend", sans-serif',
        fontSize: 18,
        h1: {
            fontWeight: 500,
        },
        button: {
            textTransform: "none",
        },
    },
});

function App() {
    useEffect(() => {
        Aos.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <StyledEngineProvider injectFirst>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <Header />
                <Main />
                <Footer />
            </ThemeProvider>
        </StyledEngineProvider>
    );
}

export default App;
