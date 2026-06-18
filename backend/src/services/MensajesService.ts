import { NotFoundError } from '../domain/errors/NotFoundError';
import { Mensaje } from '../domain/Mensaje';
import { paginateArray, type PaginatedResponse } from '../dtos/CommonDTOs';
import type { MensajeResponseDTO } from '../dtos/MensajeDTOs';
import { MensajeMapper } from '../mappers/MensajeMapper';
import type { IMensajesRepository } from '../repositories/IMensajesRepository';
import type { IUsuariosRepository } from '../repositories/IUsuariosRepository';
import type { IMensajesService } from './IMensajesService';

export class MensajesService implements IMensajesService
{
	constructor(
		private readonly mensajesRepository: IMensajesRepository,
		private readonly usuariosRepository: IUsuariosRepository
	)
	{}

	public obtenerHistorial = async (
		usuario1Id: string,
		usuario2Id: string,
		page: number = 1,
		limit: number = 10
	): Promise<PaginatedResponse<MensajeResponseDTO>> =>
	{
		const mensajes = await this.mensajesRepository.buscarEntreUsuarios(usuario1Id, usuario2Id);
		const dtos = mensajes.map(MensajeMapper.toDTO);
		return paginateArray(dtos, page, limit);
	};

	public enviarMensaje = async (emisorId: string, receptorId: string, contenido: string): Promise<MensajeResponseDTO> =>
	{
		const [emisor, receptor] = await Promise.all([
			this.usuariosRepository.buscarPorId(emisorId),
			this.usuariosRepository.buscarPorId(receptorId)
		]);

		if (!emisor) throw new NotFoundError('Emisor');
		if (!receptor) throw new NotFoundError('Receptor');

		const nuevoMensaje = new Mensaje(emisor, receptor, contenido);
		await this.mensajesRepository.guardar(nuevoMensaje);

		return MensajeMapper.toDTO(nuevoMensaje);
	};

	public marcarComoLeidos = async (emisorId: string, receptorId: string): Promise<void> =>
	{
		await this.mensajesRepository.marcarComoLeidos(emisorId, receptorId);
	};
}
