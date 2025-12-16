// API client for backend communication
const API_BASE_URL = 'http://localhost:3001/api';

interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: { message: string };
}

export async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
        });
        return response.json();
    } catch (error) {
        console.error('API Error:', error);
        return { success: false, error: { message: 'Network error' } };
    }
}

// Registration API
export async function submitRegistration(data: {
    full_name: string;
    birth_year?: number;
    address?: string;
    phone: string;
    program: string;
    country: string;
}) {
    return apiRequest('/registrations', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

// Contact API
export async function submitContact(data: {
    full_name: string;
    phone: string;
    email?: string;
    subject: string;
    message: string;
}) {
    return apiRequest('/contacts', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

// Content API
export async function getContents(params?: {
    type?: 'news' | 'guide' | 'admission';
    category?: string;
    limit?: number;
}) {
    const searchParams = new URLSearchParams();
    if (params?.type) searchParams.set('type', params.type);
    if (params?.category) searchParams.set('category', params.category);
    if (params?.limit) searchParams.set('limit', params.limit.toString());

    return apiRequest(`/contents?${searchParams.toString()}`);
}

export async function getContentBySlug(slug: string) {
    return apiRequest(`/contents/slug/${slug}`);
}
