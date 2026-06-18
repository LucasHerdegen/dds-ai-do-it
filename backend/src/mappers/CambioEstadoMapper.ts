import type { CambioEstadoPedido } from '../domain/CambioEstadoPedido';
import type { CambioEstadoResponseDTO } from '../dtos/CambioEstadoDTOs';

export class CambioEstadoMapper
{
	public static toDTO(cambio: CambioEstadoPedido): CambioEstadoResponseDTO
	{
		return {
			id: cambio.getId(),
			pedidoId: cambio.getPedido().getId(),
			estado: cambio.getEstado(),
			quien: {
				id: cambio.getQuien().getId(),
				nombre: `${cambio.getQuien().getNombre()} ${cambio.getQuien().getApellido()}`.trim()
			},
			fechaCreacion: cambio.getFechaCreacion().toISOString()
		};
	}
}
