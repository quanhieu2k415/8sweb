import { Request, Response } from 'express';
import { storageService } from '../services/storage.service.js';
import { successResponse, errorResponse } from '../utils/response.js';

export class UploadController {
    async uploadImage(req: Request, res: Response) {
        try {
            if (!req.file) {
                return res.status(400).json(errorResponse('No file uploaded'));
            }

            const folder = (req.body.folder as string) || 'uploads';
            const result = await storageService.uploadImage(req.file, folder);

            res.json(successResponse(result));
        } catch (error: any) {
            console.error('Upload error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    async deleteFile(req: Request, res: Response) {
        try {
            const { filename } = req.params;
            await storageService.deleteFile(filename);

            res.json(successResponse({ message: 'File deleted successfully' }));
        } catch (error: any) {
            console.error('Delete file error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    async listFiles(req: Request, res: Response) {
        try {
            const { folder = '', limit = '100' } = req.query;
            const data = await storageService.listFiles(
                folder as string,
                parseInt(limit as string)
            );

            res.json(successResponse(data));
        } catch (error: any) {
            console.error('List files error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }
}

export const uploadController = new UploadController();
