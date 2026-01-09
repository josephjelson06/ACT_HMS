"use client";
import {
    Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar, Divider, Box
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HotelIcon from '@mui/icons-material/Hotel';
import GroupIcon from '@mui/icons-material/Group';
import BookOnlineIcon from '@mui/icons-material/BookOnline';
import BusinessIcon from '@mui/icons-material/Business';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';

const drawerWidth = 240;

const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard', roles: ['Manager', 'SuperAdmin', 'FrontDesk'] },
    { text: 'Tenants', icon: <BusinessIcon />, path: '/dashboard/tenants', roles: ['SuperAdmin'] },
    { text: 'Bookings', icon: <BookOnlineIcon />, path: '/dashboard/bookings', roles: ['Manager', 'FrontDesk'] },
    { text: 'Guests', icon: <GroupIcon />, path: '/dashboard/guests', roles: ['Manager', 'FrontDesk'] },
    { text: 'Rooms', icon: <HotelIcon />, path: '/dashboard/rooms', roles: ['Manager', 'SuperAdmin'] },
];

export default function Sidebar() {
    const router = useRouter();
    const { user } = useAuth();
    const userRole = user?.role || 'Guest';

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
            }}
        >
            <Toolbar />
            <Box sx={{ overflow: 'auto' }}>
                <List>
                    {menuItems.map((item) => {
                        if (item.roles && !item.roles.includes(userRole)) return null;

                        return (
                            <ListItem button key={item.text} onClick={() => router.push(item.path)}>
                                <ListItemIcon>{item.icon}</ListItemIcon>
                                <ListItemText primary={item.text} />
                            </ListItem>
                        );
                    })}
                </List>
                <Divider />
            </Box>
        </Drawer>
    );
}

