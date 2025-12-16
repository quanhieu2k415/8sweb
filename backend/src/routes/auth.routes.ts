import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { loginAdmin, AuthRequest } from '../middleware/auth.middleware.js';
import { db } from '../config/database.js';

const router = Router();

// Login API
router.post('/login', [
    body('username').notEmpty().trim(),
    body('password').notEmpty()
], (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, error: { message: 'Missing credentials' } });
    }

    const { username, password } = req.body;
    const result = loginAdmin(username, password);

    if (result.success) {
        (req.session as any).adminId = result.admin.id;
        res.json({ success: true, data: result.admin });
    } else {
        res.status(401).json({ success: false, error: { message: result.error } });
    }
});

// Logout API
router.post('/logout', (req: Request, res: Response) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ success: false, error: { message: 'Logout failed' } });
        }
        res.json({ success: true, data: { message: 'Logged out successfully' } });
    });
});

// Get current user
router.get('/me', (req: AuthRequest, res: Response) => {
    if (req.session && (req.session as any).adminId) {
        const admin = db.prepare('SELECT id, username, name FROM admins WHERE id = ?').get((req.session as any).adminId);
        if (admin) {
            return res.json({ success: true, data: admin });
        }
    }
    res.status(401).json({ success: false, error: { message: 'Not authenticated' } });
});

export default router;

