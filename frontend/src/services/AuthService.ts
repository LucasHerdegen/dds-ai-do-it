import { apiClient } from '../api/apiClient';
import { Usuario } from '../types';

export interface LoginResponse
{
	token: string;
	usuario: Usuario;
}

export interface RegisterResponse
{
	token: string;
	usuario: Usuario;
}

export class AuthService
{
	static async login(data: any): Promise<LoginResponse>
	{
		return apiClient<LoginResponse>('/auth/login', {
			method: 'POST',
			data
		});
	}

	static async register(data: any): Promise<RegisterResponse>
	{
		return apiClient<RegisterResponse>('/auth/register', {
			method: 'POST',
			data
		});
	}
}
