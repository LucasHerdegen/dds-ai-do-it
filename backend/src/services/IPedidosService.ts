import type { EstadoPedido } from '../domain/EstadoPedido';
import type { Pedido } from '../domain/Pedido';

import type { PedidoResponseDTO } from '../dtos/PedidoDTOs';

export interface IPedidosService
{
	crearPedido(clienteId: string, gigId: string, paqueteId: string): Promise<PedidoResponseDTO>;
	cancelarPedido(pedidoId: string, usuarioId: string): Promise<PedidoResponseDTO>;
	obtenerPedidosDeUsuario(usuarioId: string, rol: 'cliente' | 'freelancer'): Promise<PedidoResponseDTO[]>;
	obtenerPedidosPorGig(gigId: string, usuarioId: string): Promise<PedidoResponseDTO[]>;
	actualizarEstadoPedido(
		pedidoId: string,
		usuarioId: string,
		nuevoEstado: EstadoPedido,
		rol: 'cliente' | 'freelancer'
	): Promise<PedidoResponseDTO>;
	calificarPedido(pedidoId: string, usuarioId: string, puntuacion: number, detalle: string): Promise<PedidoResponseDTO>;
}
