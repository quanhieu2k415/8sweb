import { Request, Response } from 'express';
import { registrationService } from '../services/registration.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

export class RegistrationController {
    create(req: Request, res: Response) {
        try {
            const { full_name, birth_year, address, phone, program, country, notes } = req.body;

            const data = registrationService.create({
                full_name,
                birth_year,
                address,
                phone,
                program,
                country,
                notes
            });

            res.status(201).json(successResponse(data));
        } catch (error: any) {
            console.error('Create registration error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    getAll(req: Request, res: Response) {
        try {
            const {
                status,
                country,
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

            if (status) filters.status = status;
            if (country) filters.country = country;

            const { data, count } = registrationService.getAll(filters);

            res.json(successResponse(data, {
                page: pageNum,
                limit: limitNum,
                total: count,
                totalPages: Math.ceil(count / limitNum)
            }));
        } catch (error: any) {
            console.error('Get registrations error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    getById(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const data = registrationService.getById(id);

            if (!data) {
                return res.status(404).json(errorResponse('Registration not found'));
            }

            res.json(successResponse(data));
        } catch (error: any) {
            console.error('Get registration by ID error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    updateStatus(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const { status, notes } = req.body;

            const data = registrationService.updateStatus(id, status, notes);

            res.json(successResponse(data));
        } catch (error: any) {
            console.error('Update registration status error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    delete(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            registrationService.delete(id);

            res.json(successResponse({ message: 'Registration deleted successfully' }));
        } catch (error: any) {
            console.error('Delete registration error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    exportCSV(req: Request, res: Response) {
        try {
            const { status, country, startDate, endDate } = req.query;

            const filters: any = {};
            if (status) filters.status = status;
            if (country) filters.country = country;
            if (startDate) filters.startDate = startDate;
            if (endDate) filters.endDate = endDate;

            const registrations = registrationService.getAllForExport(filters);
            const csv = registrationService.exportToCSV(registrations);

            // Generate filename with current date
            const now = new Date();
            const dateStr = now.toISOString().slice(0, 10);
            const filename = `danh-sach-dang-ky-${dateStr}.csv`;

            res.setHeader('Content-Type', 'text/csv; charset=utf-8');
            res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
            res.send(csv);
        } catch (error: any) {
            console.error('Export CSV error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }
}

export const registrationController = new RegistrationController();

