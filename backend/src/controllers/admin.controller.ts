import { Request, Response } from 'express';
import { db } from '../config/database.js';
import { successResponse, errorResponse } from '../utils/response.js';

export class AdminController {
    getStats(req: Request, res: Response) {
        try {
            const totalContacts = (db.prepare('SELECT COUNT(*) as count FROM contacts').get() as any).count;
            const unreadContacts = (db.prepare('SELECT COUNT(*) as count FROM contacts WHERE is_read = 0').get() as any).count;
            const totalRegistrations = (db.prepare('SELECT COUNT(*) as count FROM registrations').get() as any).count;
            const pendingRegistrations = (db.prepare("SELECT COUNT(*) as count FROM registrations WHERE status = 'pending'").get() as any).count;
            const totalContents = (db.prepare('SELECT COUNT(*) as count FROM contents').get() as any).count;

            const recentContacts = db.prepare('SELECT * FROM contacts ORDER BY created_at DESC LIMIT 5').all();
            const recentRegistrations = db.prepare('SELECT * FROM registrations ORDER BY created_at DESC LIMIT 5').all();

            res.json(successResponse({
                totalContacts,
                unreadContacts,
                totalRegistrations,
                pendingRegistrations,
                totalContents,
                recentContacts,
                recentRegistrations
            }));
        } catch (error: any) {
            console.error('Get stats error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }
}

export const adminController = new AdminController();
