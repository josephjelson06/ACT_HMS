'use client';
import { useState, useEffect } from 'react';
import { Box, Typography, Tabs, Tab, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material';
import api from '../../../lib/api';

export default function OperationsPage() {
    const [tab, setTab] = useState(0);
    const [complaints, setComplaints] = useState([]);
    const [services, setServices] = useState([]);
    const [attendance, setAttendance] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [compRes, servRes, attRes] = await Promise.all([
                    api.ops.getComplaints(),
                    api.ops.getServices(),
                    api.hr.getAttendance(),
                ]);
                setComplaints(compRes.data);
                setServices(servRes.data);
                setAttendance(attRes.data);
            } catch (err) {
                console.error('Failed to fetch ops data', err);
            }
        };
        fetchData();
    }, []);

    const handleChange = (event, newValue) => {
        setTab(newValue);
    };

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 3 }}>Hotel Operations</Typography>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs value={tab} onChange={handleChange}>
                    <Tab label="Complaints" />
                    <Tab label="Service Catalog" />
                    <Tab label="Staff Attendance" />
                </Tabs>
            </Box>

            {/* Complaints Tab */}
            {tab === 0 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Category</TableCell>
                                <TableCell>Description</TableCell>
                                <TableCell>Status</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {complaints.map((row) => (
                                <TableRow key={row.complaint_id}>
                                    <TableCell>{row.complaint_id.slice(0, 8)}...</TableCell>
                                    <TableCell>{row.category}</TableCell>
                                    <TableCell>{row.description}</TableCell>
                                    <TableCell>
                                        <Chip label={row.status} color={row.status === 'Open' ? 'error' : 'success'} size="small" />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {/* Services Tab */}
            {tab === 1 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Service Name</TableCell>
                                <TableCell>Default Price</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {services.map((row) => (
                                <TableRow key={row.service_id}>
                                    <TableCell>{row.service_name}</TableCell>
                                    <TableCell>${row.default_price}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {/* Attendance Tab */}
            {tab === 2 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Date</TableCell>
                                <TableCell>Employee</TableCell>
                                <TableCell>Time</TableCell>
                                <TableCell>Status</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {attendance.map((row) => (
                                <TableRow key={row.log_id}>
                                    <TableCell>{new Date(row.date).toLocaleDateString()}</TableCell>
                                    <TableCell>{row.first_name} {row.last_name}</TableCell>
                                    <TableCell>{row.check_in_time}</TableCell>
                                    <TableCell>
                                        <Chip label={row.status} color="success" size="small" />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
}
