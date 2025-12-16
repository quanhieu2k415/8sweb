import { Request, Response } from 'express';
import { supabase } from '../config/supabase.js';
import { successResponse, errorResponse } from '../utils/response.js';

export class AuthController {
    async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;

            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });

            if (error) {
                return res.status(401).json(errorResponse('Invalid credentials'));
            }

            res.json(successResponse({
                user: data.user,
                session: data.session
            }));
        } catch (error: any) {
            console.error('Login error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    async logout(req: Request, res: Response) {
        try {
            const authHeader = req.headers.authorization;

            if (authHeader && authHeader.startsWith('Bearer ')) {
                const token = authHeader.substring(7);
                await supabase.auth.admin.signOut(token);
            }

            res.json(successResponse({ message: 'Logged out successfully' }));
        } catch (error: any) {
            console.error('Logout error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }

    async getMe(req: Request, res: Response) {
        try {
            const authHeader = req.headers.authorization;

            if (!authHeader || !authHeader.startsWith('Bearer ')) {
                return res.status(401).json(errorResponse('No token provided'));
            }

            const token = authHeader.substring(7);

            const { data: { user }, error } = await supabase.auth.getUser(token);

            if (error || !user) {
                return res.status(401).json(errorResponse('Invalid token'));
            }

            res.json(successResponse(user));
        } catch (error: any) {
            console.error('Get me error:', error);
            res.status(500).json(errorResponse(error.message));
        }
    }
}

export const authController = new AuthController();
