"use client";
import { Box, AppBar, Toolbar, Typography, Button } from '@mui/material';
import Sidebar from '../../components/DashboardLayout/Sidebar';
import { useAuth } from '../../context/AuthContext';

const drawerWidth = 240;

export default function DashboardLayout({ children }) {
    const { logout, user } = useAuth();

    return (
        <Box sx={{ display: 'flex' }}>
            <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
                <Toolbar>
                    <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
                        ATC Hotel Management
                    </Typography>
                    <Typography variant="body1" sx={{ mr: 2 }}>
                        {user?.username}
                    </Typography>
                    <Button color="inherit" onClick={logout}>Logout</Button>
                </Toolbar>
            </AppBar>
            <Sidebar />
            <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                <Toolbar />
                {children}
            </Box>
        </Box>
    );
}
