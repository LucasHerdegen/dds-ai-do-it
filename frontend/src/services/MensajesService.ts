import { apiClient } from '../api/apiClient';
import { Conversacion, Mensaje } from '../types';

export interface PaginatedResponse<T> {
	data: T[];
	total: number;
	page: number;
	limit: number;
	totalPages: number;
}

export class MensajesService
{
	static async obtenerHistorial(
		otroUsuarioId: string,
		page: number = 1,
		limit: number = 20
	): Promise<PaginatedResponse<Mensaje>>
	{
		return apiClient<PaginatedResponse<Mensaje>>(`/mensajes/${otroUsuarioId}?page=${page}&limit=${limit}`);
	}

	static async obtenerConversaciones(): Promise<Conversacion[]>
	{
		return apiClient<Conversacion[]>('/mensajes/conversaciones/list');
	}

	static async marcarComoLeidos(emisorId: string): Promise<void>
	{
		return apiClient(`/mensajes/${emisorId}/leidos`, { method: 'PUT' });
	}
}
