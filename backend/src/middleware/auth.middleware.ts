import { Request, Response, NextFunction } from 'express';
import { db } from '../config/database.js';
import bcrypt from 'bcryptjs';

export interface AuthRequest extends Request {
    admin?: {
        id: number;
        username: string;
        name: string;
    };
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.session && (req.session as any).adminId) {
        const admin = db.prepare('SELECT id, username, name FROM admins WHERE id = ?').get((req.session as any).adminId) as any;
        if (admin) {
            req.admin = admin;
            return next();
        }
    }

    // Check for API requests
    if (req.path.startsWith('/api/')) {
        return res.status(401).json({ success: false, error: { message: 'Unauthorized' } });
    }

    // Redirect to login for HTML pages
    res.redirect('/admin/login');
};

// For API routes that need auth check
export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.session && (req.session as any).adminId) {
        const admin = db.prepare('SELECT id, username, name FROM admins WHERE id = ?').get((req.session as any).adminId) as any;
        if (admin) {
            req.admin = admin;
            return next();
        }
    }
    return res.status(401).json({ success: false, error: { message: 'Unauthorized' } });
};

// Login function
export const loginAdmin = (username: string, password: string): { success: boolean; admin?: any; error?: string } => {
    const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(username) as any;

    if (!admin) {
        return { success: false, error: 'Tài khoản không tồn tại' };
    }

    if (!bcrypt.compareSync(password, admin.password)) {
        return { success: false, error: 'Mật khẩu không đúng' };
    }

    return {
        success: true,
        admin: { id: admin.id, username: admin.username, name: admin.name }
    };
};
