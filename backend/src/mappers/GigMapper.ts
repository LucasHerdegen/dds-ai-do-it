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
				id: gig.getVendedor().getId(),
				nombre: gig.getVendedor().getNombre() + ' ' + gig.getVendedor().getApellido()
			},
			puntajePromedio,
			fechaPublicacion: gig.getFechaPublicacion().toISOString(),
			paquetes: gig.getPaquetes().map(p => ({
				id: p.getId(),
				nombre: p.getNombre(),
				descripcion: p.getDescripcion(),
				precio: p.getPrecio(),
				diasEntrega: p.getDiasEntrega()
			}))
		};
	}
}
