import { Request, Response } from 'express';
import { contactService } from '../services/contact.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

export class ContactController {
    create(req: Request, res: Response) {
        try {
            const { full_name, phone, email, subject, message } = req.body;

            const data = contactService.create({
                full_name,
                phone,
                email,
                subject,
                message
            });

            res.status(201).json(successResponse(data));
        } catch (error: any) {
            console.error('Create contact error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    getAll(req: Request, res: Response) {
        try {
            const {
                is_read,
                limit = '20',
                page = '1'
            } = req.query;

            const limitNum = parseInt(limit as string);
            const pageNum = parseInt(page as string);
            const offset = (pageNum - 1) * limitNum;

            const filters: any = {
                limit: limitNum,
                offset
            };

            if (is_read !== undefined) {
                filters.is_read = is_read === 'true';
            }

            const { data, count } = contactService.getAll(filters);

            res.json(successResponse(data, {
                page: pageNum,
                limit: limitNum,
                total: count,
                totalPages: Math.ceil(count / limitNum)
            }));
        } catch (error: any) {
            console.error('Get contacts error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    markAsRead(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const data = contactService.markAsRead(id);

            res.json(successResponse(data));
        } catch (error: any) {
            console.error('Mark contact as read error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    delete(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            contactService.delete(id);

            res.json(successResponse({ message: 'Contact deleted successfully' }));
        } catch (error: any) {
            console.error('Delete contact error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    exportCSV(req: Request, res: Response) {
        try {
            const { is_read, startDate, endDate } = req.query;

            const filters: any = {};
            if (is_read !== undefined) {
                filters.is_read = is_read === 'true';
            }
            if (startDate) filters.startDate = startDate;
            if (endDate) filters.endDate = endDate;

            const contacts = contactService.getAllForExport(filters);
            const csv = contactService.exportToCSV(contacts);

            // Generate filename with current date
            const now = new Date();
            const dateStr = now.toISOString().slice(0, 10);
            const filename = `danh-sach-lien-he-${dateStr}.csv`;

            res.setHeader('Content-Type', 'text/csv; charset=utf-8');
            res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
            res.send(csv);
        } catch (error: any) {
            console.error('Export CSV error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }
}

export const contactController = new ContactController();

