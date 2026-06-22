import { apiClient } from '../api/apiClient';
import { Gig, PaginatedResponse } from '../types';

export class UsuariosService
{
	static async obtenerFavoritos(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Gig>>
	{
		return apiClient<PaginatedResponse<Gig>>(`/usuarios/me/favoritos?page=${page}&limit=${limit}`, {
			method: 'GET'
		});
	}

	static async agregarFavorito(gigId: string): Promise<void>
	{
		return apiClient<void>(`/usuarios/me/favoritos/${gigId}`, {
			method: 'POST'
		});
	}

	static async removerFavorito(gigId: string): Promise<void>
	{
		return apiClient<void>(`/usuarios/me/favoritos/${gigId}`, {
			method: 'DELETE'
		});
	}
}
