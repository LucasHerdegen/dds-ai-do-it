import type { Pedido } from '../domain/Pedido';
import type { IPedidosRepository } from './IPedidosRepository';

export class InMemoryPedidosRepository implements IPedidosRepository
{
	private pedidos: Pedido[] = [];

	public guardar = (pedido: Pedido): void =>
	{
		const index = this.pedidos.findIndex(p => p.getId() === pedido.getId());
		if (index >= 0) this.pedidos[index] = pedido;
		else this.pedidos.push(pedido);
	};

	public buscarPorId = (id: string): Pedido | null => this.pedidos.find(p => p.getId() === id) || null;

	public buscarPorCliente = (clienteId: string): Pedido[] =>
		this.pedidos.filter(p => p.getCliente().getId() === clienteId);

	public buscarPorFreelancer = (freelancerId: string): Pedido[] =>
		this.pedidos.filter(p => p.getGig().getVendedor().getId() === freelancerId);
}
