import { db } from '../config/database.js';

export interface Contact {
    id: number;
    full_name: string;
    phone: string;
    email?: string;
    subject: string;
    message: string;
    is_read: number;
    created_at: string;
}

export class ContactService {
    create(data: { full_name: string; phone: string; email?: string; subject: string; message: string }) {
        const stmt = db.prepare(`
      INSERT INTO contacts (full_name, phone, email, subject, message)
      VALUES (?, ?, ?, ?, ?)
    `);

        const result = stmt.run(data.full_name, data.phone, data.email || null, data.subject, data.message);
        return this.getById(result.lastInsertRowid as number);
    }

    getAll(filters: { is_read?: boolean; limit?: number; offset?: number }) {
        let sql = 'SELECT * FROM contacts WHERE 1=1';
        const params: any[] = [];

        if (filters.is_read !== undefined) {
            sql += ' AND is_read = ?';
            params.push(filters.is_read ? 1 : 0);
        }

        sql += ' ORDER BY created_at DESC';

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

        const data = db.prepare(sql).all(...params) as Contact[];
        return { data, count: countResult.count };
    }

    getById(id: number) {
        return db.prepare('SELECT * FROM contacts WHERE id = ?').get(id) as Contact | undefined;
    }

    markAsRead(id: number) {
        db.prepare('UPDATE contacts SET is_read = 1 WHERE id = ?').run(id);
        return this.getById(id);
    }

    delete(id: number) {
        db.prepare('DELETE FROM contacts WHERE id = ?').run(id);
        return true;
    }

    getAllForExport(filters: { is_read?: boolean; startDate?: string; endDate?: string }) {
        let sql = 'SELECT * FROM contacts WHERE 1=1';
        const params: any[] = [];

        if (filters.is_read !== undefined) {
            sql += ' AND is_read = ?';
            params.push(filters.is_read ? 1 : 0);
        }

        if (filters.startDate) {
            sql += ' AND date(created_at) >= date(?)';
            params.push(filters.startDate);
        }

        if (filters.endDate) {
            sql += ' AND date(created_at) <= date(?)';
            params.push(filters.endDate);
        }

        sql += ' ORDER BY created_at DESC';

        return db.prepare(sql).all(...params) as Contact[];
    }

    exportToCSV(contacts: Contact[]): string {
        const headers = [
            'ID',
            'Họ và tên',
            'Số điện thoại',
            'Email',
            'Chủ đề',
            'Nội dung',
            'Đã đọc',
            'Ngày gửi'
        ];

        const escapeCSV = (value: any): string => {
            if (value === null || value === undefined) return '';
            const str = String(value);
            if (str.includes(',') || str.includes('"') || str.includes('\n')) {
                return `"${str.replace(/"/g, '""')}"`;
            }
            return str;
        };

        const formatDate = (dateStr: string): string => {
            if (!dateStr) return '';
            const date = new Date(dateStr);
            return date.toLocaleString('vi-VN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
        };

        const rows = contacts.map(contact => [
            contact.id,
            escapeCSV(contact.full_name),
            contact.phone,
            escapeCSV(contact.email),
            escapeCSV(contact.subject),
            escapeCSV(contact.message),
            contact.is_read ? 'Đã đọc' : 'Chưa đọc',
            formatDate(contact.created_at)
        ].join(','));

        // Add BOM for UTF-8 Excel compatibility
        return '\uFEFF' + headers.join(',') + '\n' + rows.join('\n');
    }
}

export const contactService = new ContactService();

