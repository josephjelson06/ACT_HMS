"use client";
import { Inter } from "next/font/google";
import { AuthProvider } from "../context/AuthContext";
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

const inter = Inter({ subsets: ["latin"] });

const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#90caf9',
        },
        background: {
            default: '#121212',
            paper: '#1e1e1e',
        },
    },
});

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={inter.className} style={{ margin: 0 }}>
                <ThemeProvider theme={darkTheme}>
                    <CssBaseline />
                    <AuthProvider>
                        {children}
                    </AuthProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
