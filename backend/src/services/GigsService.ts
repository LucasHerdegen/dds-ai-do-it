import { NotFoundError } from '../domain/errors/NotFoundError';
import { Gig } from '../domain/Gig';
import { Paquete } from '../domain/Paquete';
import type {
	ActualizarGigBodyDTO,
	BuscarGigsQueryDTO,
	CrearGigBodyDTO,
	GigResponseDTO,
	OpinionResponseDTO
} from '../dtos/GigDTOs';
import { paginateArray, type PaginatedResponse } from '../dtos/CommonDTOs';
import { GigMapper } from '../mappers/GigMapper';
import type { ICategoriasRepository } from '../repositories/ICategoriasRepository';
import type { IGigsRepository } from '../repositories/IGigsRepository';
import type { IOpinionesRepository } from '../repositories/IOpinionesRepository';
import type { IUsuariosRepository } from '../repositories/IUsuariosRepository';
import type { IGigsService } from './IGigsService';

export class GigsService implements IGigsService
{
	constructor(
		private readonly gigsRepository: IGigsRepository,
		private readonly opinionesRepository: IOpinionesRepository,
		private readonly categoriasRepository: ICategoriasRepository,
		private readonly usuariosRepository: IUsuariosRepository
	)
	{}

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
				gig.getNombre().toLowerCase().includes(lowerQuery)
				|| gig.getDescripcion().toLowerCase().includes(lowerQuery)
			);
		}

		if (queryDTO.precioMin !== undefined || queryDTO.precioMax !== undefined)
		{
			const min = queryDTO.precioMin ?? 0;
			const max = queryDTO.precioMax ?? Number.MAX_SAFE_INTEGER;
			gigs = gigs.filter(gig => gig.precioEstaEntre(min, max));
		}

		let gigsDTOs = await Promise.all(gigs.map(gig => this.mapToDTO(gig)));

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

		return paginateArray(gigsDTOs, page || 1, limit || 10);
	};

	public buscarPorVendedor = async (vendedorId: string, page: number = 1, limit: number = 10): Promise<PaginatedResponse<GigResponseDTO>> =>
	{
		const vendedor = await this.usuariosRepository.buscarPorId(vendedorId);
		if (!vendedor) throw new NotFoundError('Vendedor no encontrado');

		const gigs = await this.gigsRepository.buscarPorVendedor(vendedorId);
		const gigsDTOs = await Promise.all(gigs.map(gig => this.mapToDTO(gig)));
		
		return paginateArray(gigsDTOs, page, limit);
	};

	public obtenerOpinionesDeGig = async (
		gigId: string,
		page: number = 1,
		limit: number = 10
	): Promise<PaginatedResponse<OpinionResponseDTO>> =>
	{
		const gig = await this.gigsRepository.buscarPorId(gigId);
		if (!gig) throw new NotFoundError('Gig no encontrado');

		const opiniones = await this.opinionesRepository.buscarPorGig(gigId);

		const opinionesDTO = opiniones.map(opinion => ({
			id: opinion.getId(),
			cliente: {
				id: opinion.getCliente().getId(),
				nombre: `${opinion.getCliente().getNombre()} ${opinion.getCliente().getApellido()}`.trim()
			},
			detalle: opinion.getDetalle(),
			puntuacion: opinion.getPuntuacion(),
			fechaCreacion: opinion.getFechaCreacion().toISOString()
		}));

		return paginateArray(opinionesDTO, page, limit);
	};

	public crearGig = async (data: CrearGigBodyDTO): Promise<GigResponseDTO> =>
	{
		const vendedor = await this.usuariosRepository.buscarPorId(data.vendedorId);
		if (!vendedor) throw new NotFoundError('Vendedor no encontrado');

		const categoria = await this.categoriasRepository.buscarPorId(data.categoriaId);
		if (!categoria) throw new NotFoundError('Categoría no encontrada');

		const paquetes = data.paquetes.map(p => new Paquete(p.nombre, p.descripcion, p.precio, p.diasEntrega));

		const nuevoGig = new Gig(
			data.nombre,
			data.descripcion,
			categoria,
			paquetes,
			data.multimedia,
			vendedor
		);

		await this.gigsRepository.guardar(nuevoGig);

		return this.mapToDTO(nuevoGig);
	};

	public actualizarGig = async (id: string, data: ActualizarGigBodyDTO): Promise<GigResponseDTO> =>
	{
		const gig = await this.gigsRepository.buscarPorId(id);
		if (!gig) throw new NotFoundError('Gig no encontrado');

		let categoria;
		if (data.categoriaId)
		{
			categoria = await this.categoriasRepository.buscarPorId(data.categoriaId);
			if (!categoria) throw new NotFoundError('Categoría no encontrada');
		}

		let paquetes;
		if (data.paquetes)
		{
			paquetes = data.paquetes.map(p => new Paquete(p.nombre, p.descripcion, p.precio, p.diasEntrega));
		}

		gig.actualizarDetalles({
			...(data.nombre !== undefined && { nombre: data.nombre }),
			...(data.descripcion !== undefined && { descripcion: data.descripcion }),
			...(categoria !== undefined && { categoria }),
			...(paquetes !== undefined && { paquetes }),
			...(data.multimedia !== undefined && { multimedia: data.multimedia })
		});

		await this.gigsRepository.actualizar(gig);

		return this.mapToDTO(gig);
	};

	public eliminarGig = async (id: string): Promise<void> =>
	{
		const gig = await this.gigsRepository.buscarPorId(id);
		if (!gig) throw new NotFoundError('Gig no encontrado');

		// En una versión más completa se validarían pedidos activos.
		// Por ahora simplemente se elimina de la capa de datos.
		await this.gigsRepository.eliminar(id);
	};

	private mapToDTO = async (gig: Gig): Promise<GigResponseDTO> =>
	{
		const opiniones = await this.opinionesRepository.buscarPorGig(gig.getId());
		let puntajePromedio = 0;
		if (opiniones.length > 0)
		{
			const suma = opiniones.reduce((acc, curr) => acc + curr.getPuntuacion(), 0);
			puntajePromedio = suma / opiniones.length;
		}
		return GigMapper.toDTO(gig, puntajePromedio);
	};
}
