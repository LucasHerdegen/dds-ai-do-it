import type { EstadoPedido } from '../domain/EstadoPedido';
import type { CambioEstadoResponseDTO } from '../dtos/CambioEstadoDTOs';
import type { PaginatedResponse } from '../dtos/CommonDTOs';
import type { PedidoResponseDTO } from '../dtos/PedidoDTOs';

export interface IPedidosService
{
	crearPedido(clienteId: string, gigId: string, paqueteId: string): Promise<PedidoResponseDTO>;
	cancelarPedido(pedidoId: string, usuarioId: string): Promise<PedidoResponseDTO>;
	obtenerPedidosDeUsuario(
		usuarioId: string,
		rol: 'cliente' | 'freelancer',
		estado?: string,
		page?: number,
		limit?: number
	): Promise<PaginatedResponse<PedidoResponseDTO>>;
	obtenerPedidosPorGig(
		gigId: string,
		usuarioId: string,
		page?: number,
		limit?: number
	): Promise<PaginatedResponse<PedidoResponseDTO>>;
	actualizarEstadoPedido(
		pedidoId: string,
		usuarioId: string,
		nuevoEstado: EstadoPedido,
		rol: 'cliente' | 'freelancer'
	): Promise<PedidoResponseDTO>;
	calificarPedido(pedidoId: string, usuarioId: string, puntuacion: number, detalle: string): Promise<PedidoResponseDTO>;
	obtenerHistorialPedido(
		pedidoId: string,
		usuarioId: string,
		page?: number,
		limit?: number
	): Promise<PaginatedResponse<CambioEstadoResponseDTO>>;
}
