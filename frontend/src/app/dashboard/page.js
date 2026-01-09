"use client";
import { Grid, Paper, Typography, Box } from '@mui/material';

export default function DashboardPage() {
    return (
        <Box>
            <Typography variant="h4" gutterBottom>Dashboard</Typography>

            <Grid container spacing={3}>
                {/* KPI Cards */}
                <Grid item xs={12} md={3}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 140 }}>
                        <Typography component="h2" variant="h6" color="primary" gutterBottom>
                            Occupancy
                        </Typography>
                        <Typography component="p" variant="h4">
                            75%
                        </Typography>
                        <Typography color="text.secondary" sx={{ flex: 1 }}>
                            on 9 Jan, 2026
                        </Typography>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={3}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 140 }}>
                        <Typography component="h2" variant="h6" color="primary" gutterBottom>
                            Revenue
                        </Typography>
                        <Typography component="p" variant="h4">
                            $1,200
                        </Typography>
                        <Typography color="text.secondary" sx={{ flex: 1 }}>
                            Today
                        </Typography>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={3}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 140 }}>
                        <Typography component="h2" variant="h6" color="primary" gutterBottom>
                            Check-Ins
                        </Typography>
                        <Typography component="p" variant="h4">
                            5
                        </Typography>
                        <Typography color="text.secondary" sx={{ flex: 1 }}>
                            Pending
                        </Typography>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
}
