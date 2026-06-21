import { apiClient } from '../api/apiClient';
import { HistorialPedido, Pedido } from '../types';

export interface PaginatedResponse<T>
{
	data: T[];
	total: number;
	page: number;
	totalPages: number;
}

export class PedidosService
{
	static async crearPedido(gigId: string, paqueteId: string): Promise<Pedido>
	{
		const response = await apiClient<{ data: Pedido; }>('/pedidos', {
			method: 'POST',
			data: { gigId, paqueteId }
		});
		return response.data;
	}

	static async obtenerPedidos(
		page: number = 1,
		limit: number = 10,
		estado?: string | null
	): Promise<PaginatedResponse<Pedido>>
	{
		let url = `/pedidos?page=${page}&limit=${limit}`;
		if (estado) url += `&estado=${estado}`;
		return apiClient<PaginatedResponse<Pedido>>(url);
	}

	static async cancelarPedido(id: string): Promise<Pedido>
	{
		const response = await apiClient<{ data: Pedido; }>(`/pedidos/${id}/cancelar`, {
			method: 'PATCH'
		});
		return response.data;
	}

	static async actualizarEstadoPedido(id: string, estado: string): Promise<Pedido>
	{
		const response = await apiClient<{ data: Pedido; }>(`/pedidos/${id}/estado`, {
			method: 'PATCH',
			data: { estado }
		});
		return response.data;
	}

	static async calificarPedido(id: string, puntuacion: number, detalle: string): Promise<Pedido>
	{
		const response = await apiClient<{ data: Pedido; }>(`/pedidos/${id}/calificar`, {
			method: 'POST',
			data: { puntuacion, detalle }
		});
		return response.data;
	}

	static async obtenerHistorialPedido(
		id: string,
		page: number = 1,
		limit: number = 10
	): Promise<PaginatedResponse<HistorialPedido>>
	{
		return apiClient<PaginatedResponse<HistorialPedido>>(`/pedidos/${id}/historial?page=${page}&limit=${limit}`);
	}
}
