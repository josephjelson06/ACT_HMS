"use client";
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
    Box, Card, CardContent, TextField, Button, Typography, Alert, Container
} from '@mui/material';

export default function LoginPage() {
    const { login } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(username, password);
        if (!result.success) {
            setError(result.message);
        }
    };

    return (
        <Container maxWidth="sm">
            <Box sx={{
                display: 'flex',
                height: '100vh',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                <Card sx={{ width: '100%', p: 2 }}>
                    <CardContent>
                        <Typography variant="h4" component="div" gutterBottom sx={{ textAlign: 'center', mb: 4 }}>
                            ATC HMS Login
                        </Typography>

                        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                        <form onSubmit={handleSubmit}>
                            <TextField
                                fullWidth
                                label="Username"
                                margin="normal"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                            <TextField
                                fullWidth
                                label="Password"
                                type="password"
                                margin="normal"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                type="submit"
                                sx={{ mt: 3 }}
                            >
                                Sign In
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </Box>
        </Container>
    );
}
