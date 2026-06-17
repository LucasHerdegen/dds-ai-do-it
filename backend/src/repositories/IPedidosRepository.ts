import { Pedido } from '../domain/Pedido';

export interface IPedidosRepository
{
	guardar(pedido: Pedido): Promise<void>;
	buscarPorId(id: string): Promise<Pedido | null>;
	buscarPorCliente(clienteId: string): Promise<Pedido[]>;
	buscarPorFreelancer(freelancerId: string): Promise<Pedido[]>;
}
