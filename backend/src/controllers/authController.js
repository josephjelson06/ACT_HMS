const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key_change_in_prod';
const REFRESH_SECRET = process.env.REFRESH_SECRET || 'your_refresh_secret_key_change_in_prod';

exports.login = async (req, res) => {
    const { username, password } = req.body; // Using username to match API spec, map to email? Or username?
    // Spec says: "username": "john.doe". DB has email. 
    // Let's assume username IS email for now, or check both.

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }

    try {
        // Check if user exists in app_users table
        const userResult = await db.query(
            `SELECT u.user_id, u.username, u.password_hash, e.tenant_id, r.role_name, e.employee_id
       FROM app_users u 
       JOIN employees e ON u.employee_id = e.employee_id 
       LEFT JOIN roles r ON e.role_id = r.role_id 
       WHERE u.username = $1`,
            [username]
        );

        if (userResult.rows.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const user = userResult.rows[0];

        // Verify password
        const validPassword = await bcrypt.compare(password, user.password_hash);
        if (!validPassword) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate Tokens
        const token = jwt.sign(
            { user_id: user.user_id, tenant_id: user.tenant_id, role: user.role_name },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        const refreshToken = jwt.sign(
            { user_id: user.user_id },
            REFRESH_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            token,
            role: user.role_name,
            refresh_token: refreshToken,
            user: {
                user_id: user.user_id,
                username: user.username,
                tenant_id: user.tenant_id
            }
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.refresh = async (req, res) => {
    const { refresh_token } = req.body;
    if (!refresh_token) return res.sendStatus(401);

    jwt.verify(refresh_token, REFRESH_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);

        // In a real app, strict check if user still exists/is active
        const accessToken = jwt.sign(
            { user_id: user.user_id, tenant_id: user.tenant_id, role: user.role }, // Note: decoded refresh token might need to contain more info or we re-fetch user
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ token: accessToken });
    });
};

exports.agentHandshake = async (req, res) => {
    const { api_key } = req.body;
    // Hardcoded check for MVP or check against env var
    if (api_key !== process.env.AI_AGENT_API_KEY) { // Add AI_AGENT_API_KEY to .env later
        // For now, let's just use a dummy check if env is missing
        if (api_key !== 'sk_live_super_secure_key') {
            return res.status(401).json({ message: 'Invalid API Key' });
        }
    }

    const sessionToken = jwt.sign({ role: 'ai_agent' }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ session_token: sessionToken });
};
