"use client";
import { useState, useEffect } from 'react';
import api from '../../../lib/api';
import {
    Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Box, CircularProgress, Chip
} from '@mui/material';

export default function BookingsPage() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const res = await api.get('/bookings');
            setBookings(res.data);
        } catch (err) {
            console.error("Failed to fetch bookings", err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <CircularProgress />;

    return (
        <Box>
            <Typography variant="h4" gutterBottom>Bookings</Typography>
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Booking ID</TableCell>
                            <TableCell>Guest ID</TableCell>
                            <TableCell>Room</TableCell>
                            <TableCell>Check-In</TableCell>
                            <TableCell>Check-Out</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>AI Score</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {bookings.map((booking) => (
                            <TableRow key={booking.booking_id}>
                                <TableCell>{booking.booking_id.substring(0, 8)}...</TableCell>
                                <TableCell>{booking.guest_id || 'N/A'}</TableCell>
                                <TableCell>{booking.room_id}</TableCell>
                                <TableCell>{new Date(booking.check_in_date).toLocaleDateString()}</TableCell>
                                <TableCell>{new Date(booking.check_out_date).toLocaleDateString()}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={booking.booking_status}
                                        color={booking.booking_status === 'Checked-In' ? 'success' : 'default'}
                                        size="small"
                                    />
                                </TableCell>
                                <TableCell>
                                    {(booking.ai_confidence_score * 100).toFixed(0)}%
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}
