import { Router } from 'express';
import { body } from 'express-validator';
import { registrationController } from '../controllers/registration.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { validateRequest } from '../middleware/validation.middleware.js';

const router = Router();

// Public route - submit registration
router.post(
    '/',
    [
        body('full_name').notEmpty().trim().withMessage('Full name is required'),
        body('phone').matches(/^[0-9]{10,11}$/).withMessage('Invalid phone number'),
        body('program').notEmpty().trim().withMessage('Program is required'),
        body('country').notEmpty().trim().withMessage('Country is required'),
        validateRequest
    ],
    registrationController.create.bind(registrationController)
);

// Protected routes (admin only)
router.get('/', requireAuth, registrationController.getAll.bind(registrationController));
router.get('/export/csv', requireAuth, registrationController.exportCSV.bind(registrationController));
router.get('/:id', requireAuth, registrationController.getById.bind(registrationController));
router.patch(
    '/:id/status',
    requireAuth,
    [
        body('status').isIn(['pending', 'contacted', 'completed', 'cancelled']).withMessage('Invalid status'),
        validateRequest
    ],
    registrationController.updateStatus.bind(registrationController)
);
router.delete('/:id', requireAuth, registrationController.delete.bind(registrationController));

export default router;
