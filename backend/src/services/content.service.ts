import { db } from '../config/database.js';

export interface Content {
    id: number;
    type: 'news' | 'guide' | 'admission';
    title: string;
    slug: string;
    excerpt?: string;
    content?: string;
    image_url?: string;
    category?: string;
    is_featured: number;
    is_published: number;
    published_at: string;
    created_at: string;
    updated_at: string;
}

export class ContentService {
    getAll(filters: {
        type?: string;
        category?: string;
        is_featured?: boolean;
        is_published?: boolean;
        limit?: number;
        offset?: number;
    }) {
        let sql = 'SELECT * FROM contents WHERE 1=1';
        const params: any[] = [];

        if (filters.type) {
            sql += ' AND type = ?';
            params.push(filters.type);
        }

        if (filters.category) {
            sql += ' AND category = ?';
            params.push(filters.category);
        }

        if (filters.is_featured !== undefined) {
            sql += ' AND is_featured = ?';
            params.push(filters.is_featured ? 1 : 0);
        }

        if (filters.is_published !== undefined) {
            sql += ' AND is_published = ?';
            params.push(filters.is_published ? 1 : 0);
        }

        sql += ' ORDER BY published_at DESC';

        // Get total count
        const countSql = sql.replace('SELECT *', 'SELECT COUNT(*) as count');
        const countResult = db.prepare(countSql).get(...params) as { count: number };

        if (filters.limit) {
            sql += ' LIMIT ?';
            params.push(filters.limit);
        }

        if (filters.offset) {
            sql += ' OFFSET ?';
            params.push(filters.offset);
        }

        const data = db.prepare(sql).all(...params) as Content[];

        return { data, count: countResult.count };
    }

    getBySlug(slug: string) {
        return db.prepare('SELECT * FROM contents WHERE slug = ?').get(slug) as Content | undefined;
    }

    getById(id: number) {
        return db.prepare('SELECT * FROM contents WHERE id = ?').get(id) as Content | undefined;
    }

    create(data: Partial<Content>) {
        const stmt = db.prepare(`
      INSERT INTO contents (type, title, slug, excerpt, content, image_url, category, is_featured, is_published)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

        const result = stmt.run(
            data.type,
            data.title,
            data.slug,
            data.excerpt || null,
            data.content || null,
            data.image_url || null,
            data.category || null,
            data.is_featured ? 1 : 0,
            data.is_published !== false ? 1 : 0
        );

        return this.getById(result.lastInsertRowid as number);
    }

    update(id: number, data: Partial<Content>) {
        const fields: string[] = [];
        const params: any[] = [];

        if (data.type !== undefined) { fields.push('type = ?'); params.push(data.type); }
        if (data.title !== undefined) { fields.push('title = ?'); params.push(data.title); }
        if (data.slug !== undefined) { fields.push('slug = ?'); params.push(data.slug); }
        if (data.excerpt !== undefined) { fields.push('excerpt = ?'); params.push(data.excerpt); }
        if (data.content !== undefined) { fields.push('content = ?'); params.push(data.content); }
        if (data.image_url !== undefined) { fields.push('image_url = ?'); params.push(data.image_url); }
        if (data.category !== undefined) { fields.push('category = ?'); params.push(data.category); }
        if (data.is_featured !== undefined) { fields.push('is_featured = ?'); params.push(data.is_featured ? 1 : 0); }
        if (data.is_published !== undefined) { fields.push('is_published = ?'); params.push(data.is_published ? 1 : 0); }

        fields.push('updated_at = CURRENT_TIMESTAMP');
        params.push(id);

        const sql = `UPDATE contents SET ${fields.join(', ')} WHERE id = ?`;
        db.prepare(sql).run(...params);

        return this.getById(id);
    }

    delete(id: number) {
        db.prepare('DELETE FROM contents WHERE id = ?').run(id);
        return true;
    }
}

export const contentService = new ContentService();
