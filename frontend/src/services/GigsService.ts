import { apiClient } from '../api/apiClient';
import { Categoria, Gig, Opinion } from '../types';

export interface PaginatedResponse<T>
{
	data: T[];
	total: number;
	page: number;
	totalPages: number;
}

export interface PaqueteCreateDTO
{
	nombre: string;
	descripcion: string;
	precio: number;
	diasEntrega: number;
}

export interface CrearGigDTO
{
	nombre: string;
	descripcion: string;
	categoriaId: string;
	paquetes: PaqueteCreateDTO[];
	multimedia: string[];
	vendedorId: string;
}

export interface ActualizarGigDTO
{
	nombre?: string;
	descripcion?: string;
	categoriaId?: string;
	paquetes?: PaqueteCreateDTO[];
	multimedia?: string[];
}

export class GigsService
{
	static async getCategorias(): Promise<Categoria[]>
	{
		return apiClient<Categoria[]>('/categorias');
	}

	static async buscarGigs(params: {
		query?: string;
		categoriaId?: string;
		ordenarPor?: string;
		ordenDireccion?: string;
		precioMin?: number;
		precioMax?: number;
		page?: number;
		limit?: number;
	} = {}): Promise<PaginatedResponse<Gig>>
	{
		const queryParams = new URLSearchParams();
		if (params.query) queryParams.append('query', params.query);
		if (params.categoriaId) queryParams.append('categoriaId', params.categoriaId);
		if (params.ordenarPor) queryParams.append('ordenarPor', params.ordenarPor);
		if (params.ordenDireccion) queryParams.append('ordenDireccion', params.ordenDireccion);
		if (params.precioMin !== undefined) queryParams.append('precioMin', String(params.precioMin));
		if (params.precioMax !== undefined) queryParams.append('precioMax', String(params.precioMax));
		if (params.page) queryParams.append('page', String(params.page));
		if (params.limit) queryParams.append('limit', String(params.limit));

		const queryString = queryParams.toString();
		const endpoint = queryString ? `/gigs?${queryString}` : '/gigs';

		return apiClient<PaginatedResponse<Gig>>(endpoint);
	}

	static async buscarMisGigs(vendedorId: string, page: number = 1, limit: number = 10): Promise<PaginatedResponse<Gig>>
	{
		return apiClient<PaginatedResponse<Gig>>(`/gigs/vendedor/${vendedorId}?page=${page}&limit=${limit}`);
	}

	static async crearGig(data: CrearGigDTO): Promise<Gig>
	{
		return apiClient<Gig>('/gigs', {
			method: 'POST',
			data
		});
	}

	static async actualizarGig(id: string, data: ActualizarGigDTO): Promise<Gig>
	{
		return apiClient<Gig>(`/gigs/${id}`, {
			method: 'PUT',
			data
		});
	}

	static async eliminarGig(id: string): Promise<void>
	{
		return apiClient<void>(`/gigs/${id}`, {
			method: 'DELETE'
		});
	}

	static async obtenerOpinionesDeGig(
		gigId: string,
		page: number = 1,
		limit: number = 10
	): Promise<PaginatedResponse<Opinion>>
	{
		return apiClient<PaginatedResponse<Opinion>>(`/gigs/${gigId}/opiniones?page=${page}&limit=${limit}`);
	}
}
