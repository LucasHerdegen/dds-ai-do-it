import { CambioEstadoPedido } from '../domain/CambioEstadoPedido';
import type { ICambiosEstadoRepository } from './ICambiosEstadoRepository';

export class InMemoryCambiosEstadoRepository implements ICambiosEstadoRepository
{
	private cambios: CambioEstadoPedido[] = [];

	public guardar = async (cambio: CambioEstadoPedido): Promise<void> =>
	{
		this.cambios.push(cambio);
	};

	public buscarPorPedido = async (pedidoId: string): Promise<CambioEstadoPedido[]> =>
	{
		return this.cambios
			.filter(c => c.getPedido().getId() === pedidoId)
			.sort((a, b) => a.getFechaCreacion().getTime() - b.getFechaCreacion().getTime());
	};
}
