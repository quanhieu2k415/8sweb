import { Router } from 'express';
import { body } from 'express-validator';
import { contactController } from '../controllers/contact.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { validateRequest } from '../middleware/validation.middleware.js';

const router = Router();

// Public route - submit contact form
router.post(
    '/',
    [
        body('full_name').notEmpty().trim().withMessage('Full name is required'),
        body('phone').matches(/^[0-9]{10,11}$/).withMessage('Invalid phone number'),
        body('email').optional().isEmail().withMessage('Invalid email'),
        body('subject').notEmpty().trim().withMessage('Subject is required'),
        body('message').notEmpty().trim().withMessage('Message is required'),
        validateRequest
    ],
    contactController.create.bind(contactController)
);

// Protected routes (admin only)
router.get('/', requireAuth, contactController.getAll.bind(contactController));
router.get('/export/csv', requireAuth, contactController.exportCSV.bind(contactController));
router.patch('/:id/read', requireAuth, contactController.markAsRead.bind(contactController));
router.delete('/:id', requireAuth, contactController.delete.bind(contactController));

export default router;
