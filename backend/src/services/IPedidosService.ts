import type { Pedido } from '../domain/Pedido';

export interface IPedidosService
{
	crearPedido(clienteId: string, gigId: string, paqueteId: string): Promise<Pedido>;
	cancelarPedido(pedidoId: string, usuarioId: string): Promise<Pedido>;
	obtenerPedidosDeUsuario(usuarioId: string, rol: 'cliente' | 'freelancer'): Promise<Pedido[]>;
}
