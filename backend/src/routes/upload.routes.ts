import { Router } from 'express';
import { uploadController } from '../controllers/upload.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { upload, handleUploadError } from '../middleware/upload.middleware.js';

const router = Router();

router.use(requireAuth);

router.post('/image', upload.single('image'), handleUploadError, uploadController.uploadImage.bind(uploadController));
router.delete('/:filename', uploadController.deleteFile.bind(uploadController));
router.get('/list', uploadController.listFiles.bind(uploadController));

export default router;
