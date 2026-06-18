import { Pedido } from '../domain/Pedido';
import type { PedidoResponseDTO } from '../dtos/PedidoDTOs';

export class PedidoMapper
{
	public static toDTO(pedido: Pedido): PedidoResponseDTO
	{
		return {
			id: pedido.getId(),
			cliente: {
				id: pedido.getCliente().getId(),
				nombre: `${pedido.getCliente().getNombre()} ${pedido.getCliente().getApellido()}`.trim()
			},
			gig: {
				id: pedido.getGig().getId(),
				nombre: pedido.getGig().getNombre()
			},
			paquete: {
				id: pedido.getPaquete().getId(),
				nombre: pedido.getPaquete().getNombre()
			},
			total: pedido.getTotal(),
			estado: pedido.getEstado(),
			puntuacion: pedido.getPuntuacion()
		};
	}
}
