export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: {
        message: string;
        code?: string;
        details?: any;
    };
    meta?: {
        page?: number;
        limit?: number;
        total?: number;
    };
}

export interface Content {
    id: string;
    type: 'news' | 'guide' | 'admission';
    title: string;
    slug: string;
    excerpt?: string;
    content?: string;
    image_url?: string;
    category?: string;
    is_featured: boolean;
    is_published: boolean;
    published_at?: string;
    created_at: string;
    updated_at: string;
}

export interface Contact {
    id: string;
    full_name: string;
    phone: string;
    email?: string;
    subject: string;
    message: string;
    is_read: boolean;
    created_at: string;
}

export interface Registration {
    id: string;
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

export interface DashboardStats {
    totalContacts: number;
    totalRegistrations: number;
    pendingRegistrations: number;
    totalContents: number;
    recentContacts: Contact[];
    recentRegistrations: Registration[];
}
