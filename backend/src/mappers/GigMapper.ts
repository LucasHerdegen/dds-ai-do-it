import { Gig } from '../domain/Gig';
import type { GigResponseDTO } from '../dtos/GigDTOs';

export class GigMapper
{
	public static toDTO(gig: Gig, puntajePromedio: number): GigResponseDTO
	{
		return {
			id: gig.getId(),
			nombre: gig.getNombre(),
			descripcion: gig.getDescripcion(),
			categoria: {
				id: gig.getCategoria().getId(),
				nombre: gig.getCategoria().getNombre()
			},
			precioDesde: gig.getPrecioMinimo(),
			multimedia: gig.getMultimedia(),
			vendedor: {
				id: gig.getVendedor().getId(), // Usuario debe tener id, asumimos por ahora, validemos en Usuario.ts. TODO: check this
				nombre: gig.getVendedor().getNombre() + ' ' + gig.getVendedor().getApellido()
			},
			puntajePromedio,
			fechaPublicacion: gig.getFechaPublicacion().toISOString()
		};
	}
}
