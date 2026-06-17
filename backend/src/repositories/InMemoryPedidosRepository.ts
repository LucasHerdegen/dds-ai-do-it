import type { Pedido } from '../domain/Pedido';
import type { IPedidosRepository } from './IPedidosRepository';

export class InMemoryPedidosRepository implements IPedidosRepository
{
	private pedidos: Pedido[] = [];

	public guardar = async (pedido: Pedido): Promise<void> =>
	{
		const index = this.pedidos.findIndex(p => p.getId() === pedido.getId());
		if (index >= 0) this.pedidos[index] = pedido;
		else this.pedidos.push(pedido);
	};

	public buscarPorId = async (id: string): Promise<Pedido | null> => this.pedidos.find(p => p.getId() === id) || null;

	public buscarPorCliente = async (clienteId: string): Promise<Pedido[]> =>
		this.pedidos.filter(p => p.getCliente().getId() === clienteId);

	public buscarPorFreelancer = async (freelancerId: string): Promise<Pedido[]> =>
		this.pedidos.filter(p => p.getGig().getVendedor().getId() === freelancerId);
}
