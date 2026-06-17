import type { BuscarGigsQueryDTO, GigResponseDTO } from '../dtos/GigDTOs';
import type { PaginatedResponse } from '../dtos/PaginatedResponse';
import { GigMapper } from '../mappers/GigMapper';
import type { IGigsRepository } from '../repositories/IGigsRepository';
import type { IOpinionesRepository } from '../repositories/IOpinionesRepository';
import type { IGigsService } from './IGigsService';

export class GigsService implements IGigsService
{
	constructor(
		private gigsRepository: IGigsRepository,
		private opinionesRepository: IOpinionesRepository
	) {}

	public buscarGigs = async (queryDTO: BuscarGigsQueryDTO): Promise<PaginatedResponse<GigResponseDTO>> =>
	{
		const { query, categoriaId, ordenarPor, ordenDireccion, page, limit } = queryDTO;

		let gigs = categoriaId 
			? await this.gigsRepository.buscarPorCategoria(categoriaId)
			: await this.gigsRepository.buscarTodos();

		if (query)
		{
			const lowerQuery = query.toLowerCase();
			gigs = gigs.filter(gig => 
				gig.getNombre().toLowerCase().includes(lowerQuery) || 
				gig.getDescripcion().toLowerCase().includes(lowerQuery)
			);
		}

		const gigsDTOsPromises = gigs.map(async gig =>
		{
			const opiniones = await this.opinionesRepository.buscarPorGig(gig.getId());
			
			let puntajePromedio = 0;
			if (opiniones.length > 0)
			{
				const suma = opiniones.reduce((acc, curr) => acc + curr.getPuntuacion(), 0);
				puntajePromedio = suma / opiniones.length;
			}

			return GigMapper.toDTO(gig, puntajePromedio);
		});

		let gigsDTOs = await Promise.all(gigsDTOsPromises);

		if (ordenarPor)
		{
			gigsDTOs.sort((a, b) =>
			{
				let comparison = 0;
				switch (ordenarPor)
				{
					case 'precio':
						comparison = a.precioDesde - b.precioDesde;
						break;
					case 'puntaje':
						comparison = a.puntajePromedio - b.puntajePromedio;
						break;
					case 'fechaPublicacion':
						comparison = new Date(a.fechaPublicacion).getTime() - new Date(b.fechaPublicacion).getTime();
						break;
				}
				
				return ordenDireccion === 'asc' ? comparison : -comparison;
			});
		}

		const _page = page || 1;
		const _limit = limit || 10;
		const startIndex = (_page - 1) * _limit;
		const endIndex = _page * _limit;

		const paginatedData = gigsDTOs.slice(startIndex, endIndex);

		return {
			data: paginatedData,
			total: gigsDTOs.length,
			page: _page,
			limit: _limit,
			totalPages: Math.ceil(gigsDTOs.length / _limit)
		};
	};
}
