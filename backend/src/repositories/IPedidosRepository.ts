import { Pedido } from '../domain/Pedido';

export interface IPedidosRepository
{
	guardar(pedido: Pedido): void;
	buscarPorId(id: string): Pedido | null;
	buscarPorCliente(clienteId: string): Pedido[];
	buscarPorFreelancer(freelancerId: string): Pedido[];
}
