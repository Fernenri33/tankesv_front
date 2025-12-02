// src/routes/api/auth/register/+server.js
import { json } from '@sveltejs/kit';
import { PRIVATE_API_URL } from '$env/static/private';
import { PUBLIC_API_URL } from '$env/static/public';

export async function POST({ request, cookies }) {
    try {
        const body = await request.json();

        // Usa PRIVATE_API_URL en dev (Docker), PUBLIC_API_URL en prod si quieres
        const apiUrl = PRIVATE_API_URL ?? PUBLIC_API_URL;

        const response = await fetch(`${apiUrl}/register`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(body)
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            return json(
                { 
                    success: false,
                    error: data.message || 'Error al registrarte',
                    errors: data.errors ?? null
                }, 
                { status: response.status }
            );
        }

        const token = data.content?.token;
        const role  = data.content?.rol;

        if (!token) {
            return json(
                { success: false, error: 'Token no recibido' }, 
                { status: 500 }
            );
        }

        cookies.set('auth_token', token, {
            path: '/',
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24 * 7
        });

        return json({ 
            success: true, 
            role
        });
        
    } catch (error) {
        console.error('[REGISTER] ERROR:', error);
        return json(
            { 
                success: false,
                error: 'Error de conexión con el backend' 
            }, 
            { status: 503 }
        );
    }
}
