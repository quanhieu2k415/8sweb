import { ApiResponse } from '../types/index.js';

export const successResponse = <T>(data: T, meta?: any): ApiResponse<T> => {
    return {
        success: true,
        data,
        ...(meta && { meta })
    };
};

export const errorResponse = (
    message: string,
    code?: string,
    details?: any
): ApiResponse => {
    return {
        success: false,
        error: {
            message,
            code,
            details
        }
    };
};
