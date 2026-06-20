import type { PaginatedResponse } from '../dtos/CommonDTOs';
import type { ConversacionResponseDTO, MensajeResponseDTO } from '../dtos/MensajeDTOs';

export interface IMensajesService
{
	obtenerHistorial(usuario1Id: string, usuario2Id: string, page?: number, limit?: number): Promise<PaginatedResponse<MensajeResponseDTO>>;
	obtenerConversaciones(usuarioId: string): Promise<ConversacionResponseDTO[]>;
	enviarMensaje(emisorId: string, receptorId: string, contenido: string): Promise<MensajeResponseDTO>;
	marcarComoLeidos(emisorId: string, receptorId: string): Promise<void>;
}
