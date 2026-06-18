import type { EstadoPedido } from '../domain/EstadoPedido';
import type { Pedido } from '../domain/Pedido';

export interface IPedidosService
{
	crearPedido(clienteId: string, gigId: string, paqueteId: string): Promise<Pedido>;
	cancelarPedido(pedidoId: string, usuarioId: string): Promise<Pedido>;
	obtenerPedidosDeUsuario(usuarioId: string, rol: 'cliente' | 'freelancer'): Promise<Pedido[]>;
	obtenerPedidosPorGig(gigId: string, usuarioId: string): Promise<Pedido[]>;
	actualizarEstadoPedido(
		pedidoId: string,
		usuarioId: string,
		nuevoEstado: EstadoPedido,
		rol: 'cliente' | 'freelancer'
	): Promise<Pedido>;
	calificarPedido(pedidoId: string, usuarioId: string, puntuacion: number, detalle: string): Promise<Pedido>;
}
