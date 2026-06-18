import { Mensaje } from '../domain/Mensaje';
import type { MensajeResponseDTO } from '../dtos/MensajeDTOs';

export class MensajeMapper
{
	public static toDTO(mensaje: Mensaje): MensajeResponseDTO
	{
		return {
			id: mensaje.getId(),
			emisorId: mensaje.getEmisor().getId(),
			receptorId: mensaje.getReceptor().getId(),
			contenido: mensaje.getContenido(),
			fechaEnvio: mensaje.getFechaEnvio(),
			leido: mensaje.isLeido()
		};
	}
}
