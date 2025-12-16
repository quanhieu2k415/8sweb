import { Request, Response } from 'express';
import { contentService } from '../services/content.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

export class ContentController {
    getAll(req: Request, res: Response) {
        try {
            const {
                type,
                category,
                is_featured,
                is_published = 'true',
                limit = '10',
                page = '1'
            } = req.query;

            const limitNum = parseInt(limit as string);
            const pageNum = parseInt(page as string);
            const offset = (pageNum - 1) * limitNum;

            const filters: any = {
                limit: limitNum,
                offset
            };

            if (type) filters.type = type;
            if (category) filters.category = category;
            if (is_featured) filters.is_featured = is_featured === 'true';
            if (is_published) filters.is_published = is_published === 'true';

            const { data, count } = contentService.getAll(filters);

            res.json(successResponse(data, {
                page: pageNum,
                limit: limitNum,
                total: count,
                totalPages: Math.ceil(count / limitNum)
            }));
        } catch (error: any) {
            console.error('Get contents error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    getBySlug(req: Request, res: Response) {
        try {
            const { slug } = req.params;
            const data = contentService.getBySlug(slug);

            if (!data) {
                return res.status(404).json(errorResponse('Content not found'));
            }

            res.json(successResponse(data));
        } catch (error: any) {
            console.error('Get content by slug error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    getById(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const data = contentService.getById(id);

            if (!data) {
                return res.status(404).json(errorResponse('Content not found'));
            }

            res.json(successResponse(data));
        } catch (error: any) {
            console.error('Get content by ID error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    create(req: Request, res: Response) {
        try {
            const contentData = req.body;
            const data = contentService.create(contentData);

            res.status(201).json(successResponse(data));
        } catch (error: any) {
            console.error('Create content error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    update(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const contentData = req.body;
            const data = contentService.update(id, contentData);

            res.json(successResponse(data));
        } catch (error: any) {
            console.error('Update content error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    delete(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            contentService.delete(id);

            res.json(successResponse({ message: 'Content deleted successfully' }));
        } catch (error: any) {
            console.error('Delete content error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }
}

export const contentController = new ContentController();
