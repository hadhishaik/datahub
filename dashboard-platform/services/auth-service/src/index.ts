import express from 'express';
import { authenticate } from './strategies/authentication';
import { generateToken } from './tokens/tokenManager';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Authentication route
app.post('/login', authenticate, (req, res) => {
    const token = generateToken(req.user);
    res.json({ token });
});

// Middleware for protecting routes
const protectRoute = (req, res, next) => {
    // Token validation logic here
    next();
};

// Example protected route
app.get('/protected', protectRoute, (req, res) => {
    res.send('This is a protected route');
});

app.listen(PORT, () => {
    console.log(`Auth service running on port ${PORT}`);
});