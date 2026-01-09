'use client';
import { useState, useEffect } from 'react';
import { Box, Typography, Tabs, Tab, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material';
import api from '../../../lib/api';

export default function SubscriptionsPage() {
    const [tab, setTab] = useState(0);
    const [plans, setPlans] = useState([]);
    const [payments, setPayments] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [planRes, payRes] = await Promise.all([
                    api.admin.getPlans(),
                    api.admin.getPayments(),
                ]);
                setPlans(planRes.data);
                setPayments(payRes.data);
            } catch (err) {
                console.error('Failed to fetch SaaS data', err);
            }
        };
        fetchData();
    }, []);

    const handleChange = (event, newValue) => {
        setTab(newValue);
    };

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 3 }}>SaaS Management</Typography>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs value={tab} onChange={handleChange}>
                    <Tab label="Subscription Plans" />
                    <Tab label="Payment History" />
                </Tabs>
            </Box>

            {/* Plans Tab */}
            {tab === 0 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Plan Name</TableCell>
                                <TableCell>Price</TableCell>
                                <TableCell>Max Rooms</TableCell>
                                <TableCell>Features</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {plans.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4}>No active plans found. (Seeding might need update)</TableCell>
                                </TableRow>
                            ) : plans.map((row) => (
                                <TableRow key={row.plan_id}>
                                    <TableCell>{row.plan_name}</TableCell>
                                    <TableCell>${row.price}</TableCell>
                                    <TableCell>{row.max_rooms}</TableCell>
                                    <TableCell>{JSON.stringify(row.features)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {/* Payments Tab */}
            {tab === 1 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Amount</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell>Status</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {payments.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4}>No payments recorded.</TableCell>
                                </TableRow>
                            ) : payments.map((row) => (
                                <TableRow key={row.payment_id}>
                                    <TableCell>{row.payment_id}</TableCell>
                                    <TableCell>${row.amount}</TableCell>
                                    <TableCell>{new Date(row.payment_date).toLocaleDateString()}</TableCell>
                                    <TableCell>{row.status}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
}
