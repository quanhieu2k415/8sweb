import { db } from '../config/database.js';

export interface Registration {
    id: number;
    full_name: string;
    birth_year?: number;
    address?: string;
    phone: string;
    program: string;
    country: string;
    status: 'pending' | 'contacted' | 'completed' | 'cancelled';
    notes?: string;
    created_at: string;
    updated_at: string;
}

export class RegistrationService {
    create(data: {
        full_name: string;
        birth_year?: number;
        address?: string;
        phone: string;
        program: string;
        country: string;
        notes?: string;
    }) {
        const stmt = db.prepare(`
      INSERT INTO registrations (full_name, birth_year, address, phone, program, country, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

        const result = stmt.run(
            data.full_name,
            data.birth_year || null,
            data.address || null,
            data.phone,
            data.program,
            data.country,
            data.notes || null
        );

        return this.getById(result.lastInsertRowid as number);
    }

    getAll(filters: { status?: string; country?: string; limit?: number; offset?: number }) {
        let sql = 'SELECT * FROM registrations WHERE 1=1';
        const params: any[] = [];

        if (filters.status) {
            sql += ' AND status = ?';
            params.push(filters.status);
        }

        if (filters.country) {
            sql += ' AND country = ?';
            params.push(filters.country);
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

        const data = db.prepare(sql).all(...params) as Registration[];
        return { data, count: countResult.count };
    }

    getById(id: number) {
        return db.prepare('SELECT * FROM registrations WHERE id = ?').get(id) as Registration | undefined;
    }

    updateStatus(id: number, status: string, notes?: string) {
        if (notes) {
            db.prepare('UPDATE registrations SET status = ?, notes = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(status, notes, id);
        } else {
            db.prepare('UPDATE registrations SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(status, id);
        }
        return this.getById(id);
    }

    delete(id: number) {
        db.prepare('DELETE FROM registrations WHERE id = ?').run(id);
        return true;
    }

    getAllForExport(filters: { status?: string; country?: string; startDate?: string; endDate?: string }) {
        let sql = 'SELECT * FROM registrations WHERE 1=1';
        const params: any[] = [];

        if (filters.status) {
            sql += ' AND status = ?';
            params.push(filters.status);
        }

        if (filters.country) {
            sql += ' AND country = ?';
            params.push(filters.country);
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

        return db.prepare(sql).all(...params) as Registration[];
    }

    exportToCSV(registrations: Registration[]): string {
        const headers = [
            'ID',
            'Họ và tên',
            'Năm sinh',
            'Địa chỉ',
            'Số điện thoại',
            'Chương trình',
            'Quốc gia',
            'Trạng thái',
            'Ghi chú',
            'Ngày đăng ký',
            'Ngày cập nhật'
        ];

        const statusMap: Record<string, string> = {
            'pending': 'Chờ xử lý',
            'contacted': 'Đã liên hệ',
            'completed': 'Hoàn thành',
            'cancelled': 'Đã hủy'
        };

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

        const rows = registrations.map(reg => [
            reg.id,
            escapeCSV(reg.full_name),
            reg.birth_year || '',
            escapeCSV(reg.address),
            reg.phone,
            escapeCSV(reg.program),
            escapeCSV(reg.country),
            statusMap[reg.status] || reg.status,
            escapeCSV(reg.notes),
            formatDate(reg.created_at),
            formatDate(reg.updated_at)
        ].join(','));

        // Add BOM for UTF-8 Excel compatibility
        return '\uFEFF' + headers.join(',') + '\n' + rows.join('\n');
    }
}

export const registrationService = new RegistrationService();

