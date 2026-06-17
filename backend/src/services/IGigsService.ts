import type { BuscarGigsQueryDTO, GigResponseDTO } from '../dtos/GigDTOs';
import type { PaginatedResponse } from '../dtos/PaginatedResponse';

export interface IGigsService
{
	buscarGigs(queryDTO: BuscarGigsQueryDTO): Promise<PaginatedResponse<GigResponseDTO>>;
}
