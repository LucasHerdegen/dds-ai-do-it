import { CambioEstadoPedido } from '../domain/CambioEstadoPedido';

export interface ICambiosEstadoRepository
{
	guardar(cambio: CambioEstadoPedido): Promise<void>;
	buscarPorPedido(pedidoId: string): Promise<CambioEstadoPedido[]>;
}
