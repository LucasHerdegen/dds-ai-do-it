import type {
	ActualizarGigBodyDTO,
	BuscarGigsQueryDTO,
	CrearGigBodyDTO,
	GigResponseDTO,
	OpinionResponseDTO
} from '../dtos/GigDTOs';
import type { PaginatedResponse } from '../dtos/PaginatedResponse';

export interface IGigsService
{
	buscarGigs(queryDTO: BuscarGigsQueryDTO): Promise<PaginatedResponse<GigResponseDTO>>;
	buscarPorVendedor(vendedorId: string, page?: number, limit?: number): Promise<PaginatedResponse<GigResponseDTO>>;
	obtenerOpinionesDeGig(gigId: string, page?: number, limit?: number): Promise<PaginatedResponse<OpinionResponseDTO>>;
	crearGig(data: CrearGigBodyDTO): Promise<GigResponseDTO>;
	actualizarGig(id: string, data: ActualizarGigBodyDTO): Promise<GigResponseDTO>;
	eliminarGig(id: string): Promise<void>;
}
