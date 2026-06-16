import { NotFoundError } from '../domain/errors/NotFoundError';
import { ValidationError } from '../domain/errors/ValidationError';
import { EstadoPedido } from '../domain/EstadoPedido';
import type { Gig } from '../domain/Gig';
import type { Paquete } from '../domain/Paquete';
import { Pedido } from '../domain/Pedido';
import { Usuario } from '../domain/Usuario';
import type { IPedidosRepository } from '../repositories/IPedidosRepository';
import type { IPedidosService } from './IPedidosService';

export class PedidosService implements IPedidosService
{
	constructor(
		private pedidosRepository: IPedidosRepository,
		// Mock services/repositories for these to exist in a real system
		private gigRepository: any,
		private paqueteRepository: any,
		private usuarioRepository: any
	)
	{}

	public crearPedido = (clienteId: string, gigId: string, paqueteId: string): Pedido =>
	{
		const cliente = this.usuarioRepository.buscarPorId(clienteId) as Usuario;
		if (!cliente) throw new NotFoundError('Cliente no encontrado');

		const gig = this.gigRepository.buscarPorId(gigId) as Gig;
		if (!gig) throw new NotFoundError('Gig no encontrado');

		const paquete = this.paqueteRepository.buscarPorId(paqueteId) as Paquete;
		if (!paquete) throw new NotFoundError('Paquete no encontrado');

		const pedido = new Pedido(cliente, gig, paquete);
		this.pedidosRepository.guardar(pedido);
		return pedido;
	};

	public cancelarPedido = (pedidoId: string, usuarioId: string): Pedido =>
	{
		const pedido = this.pedidosRepository.buscarPorId(pedidoId);
		if (!pedido) throw new NotFoundError('Pedido no encontrado');

		// Check if user is the client
		if (pedido.getCliente().getId() !== usuarioId) throw new ValidationError('Solo el cliente puede cancelar el pedido');

		pedido.actualizarEstado(EstadoPedido.CANCELADO);
		this.pedidosRepository.guardar(pedido);
		return pedido;
	};

	public obtenerPedidosDeUsuario = (usuarioId: string, rol: 'cliente' | 'freelancer'): Pedido[] =>
	{
		if (rol === 'cliente') return this.pedidosRepository.buscarPorCliente(usuarioId);
		return this.pedidosRepository.buscarPorFreelancer(usuarioId);
	};
}
