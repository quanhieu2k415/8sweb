import { Router } from 'express';
import { body } from 'express-validator';
import { contentController } from '../controllers/content.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { validateRequest } from '../middleware/validation.middleware.js';

const router = Router();

// Public routes
router.get('/', contentController.getAll.bind(contentController));
router.get('/slug/:slug', contentController.getBySlug.bind(contentController));

// Protected routes (admin only)
router.post(
    '/',
    requireAuth,
    [
        body('type').isIn(['news', 'guide', 'admission']).withMessage('Invalid content type'),
        body('title').notEmpty().trim().withMessage('Title is required'),
        body('slug').notEmpty().trim().withMessage('Slug is required'),
        validateRequest
    ],
    contentController.create.bind(contentController)
);

router.get('/:id', requireAuth, contentController.getById.bind(contentController));

router.put(
    '/:id',
    requireAuth,
    [
        body('type').optional().isIn(['news', 'guide', 'admission']),
        body('title').optional().notEmpty().trim(),
        body('slug').optional().notEmpty().trim(),
        validateRequest
    ],
    contentController.update.bind(contentController)
);

router.delete('/:id', requireAuth, contentController.delete.bind(contentController));

export default router;
