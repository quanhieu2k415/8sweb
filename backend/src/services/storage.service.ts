import { extname, join } from 'path';
import { mkdirSync, existsSync, unlinkSync, readdirSync } from 'fs';
import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const uploadsDir = join(__dirname, '../../uploads');

// Create uploads directory if not exists
if (!existsSync(uploadsDir)) {
    mkdirSync(uploadsDir, { recursive: true });
}

export class StorageService {
    async uploadImage(file: Express.Multer.File, folder: string = 'images') {
        try {
            const folderPath = join(uploadsDir, folder);
            if (!existsSync(folderPath)) {
                mkdirSync(folderPath, { recursive: true });
            }

            // Optimize image with sharp
            const timestamp = Date.now();
            const ext = extname(file.originalname);
            const filename = `${timestamp}-${Math.random().toString(36).substring(7)}.jpg`;
            const filepath = join(folderPath, filename);

            await sharp(file.buffer)
                .resize(1920, 1080, { fit: 'inside', withoutEnlargement: true })
                .jpeg({ quality: 85 })
                .toFile(filepath);

            return {
                path: `${folder}/${filename}`,
                url: `/uploads/${folder}/${filename}`
            };
        } catch (error) {
            console.error('Upload error:', error);
            throw error;
        }
    }

    deleteFile(filePath: string) {
        const fullPath = join(uploadsDir, filePath);
        if (existsSync(fullPath)) {
            unlinkSync(fullPath);
            return true;
        }
        return false;
    }

    listFiles(folder: string = '') {
        const folderPath = join(uploadsDir, folder);
        if (!existsSync(folderPath)) {
            return [];
        }

        return readdirSync(folderPath).map(file => ({
            name: file,
            path: `${folder}/${file}`,
            url: `/uploads/${folder}/${file}`
        }));
    }
}

export const storageService = new StorageService();
