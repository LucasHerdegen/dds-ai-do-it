import type { Pedido } from '../domain/Pedido';

export interface IPedidosService
{
	crearPedido(clienteId: string, gigId: string, paqueteId: string): Pedido;
	cancelarPedido(pedidoId: string, usuarioId: string): Pedido;
	obtenerPedidosDeUsuario(usuarioId: string, rol: 'cliente' | 'freelancer'): Pedido[];
}
