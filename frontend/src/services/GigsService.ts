import { apiClient } from '../api/apiClient';
import { Categoria, Gig } from '../types';

export interface PaginatedResponse<T> {
	data: T[];
	total: number;
	page: number;
	totalPages: number;
}

export interface PaqueteCreateDTO {
	nombre: string;
	descripcion: string;
	precio: number;
	diasEntrega: number;
}

export interface CrearGigDTO {
	nombre: string;
	descripcion: string;
	categoriaId: string;
	paquetes: PaqueteCreateDTO[];
	multimedia: string[];
	vendedorId: string;
}

export interface ActualizarGigDTO {
	nombre?: string;
	descripcion?: string;
	categoriaId?: string;
	paquetes?: PaqueteCreateDTO[];
	multimedia?: string[];
}

export class GigsService {
	static async getCategorias(): Promise<Categoria[]> {
		return apiClient<Categoria[]>('/categorias');
	}

	static async buscarMisGigs(vendedorId: string, page: number = 1, limit: number = 10): Promise<PaginatedResponse<Gig>> {
		return apiClient<PaginatedResponse<Gig>>(`/gigs/vendedor/${vendedorId}?page=${page}&limit=${limit}`);
	}

	static async crearGig(data: CrearGigDTO): Promise<Gig> {
		return apiClient<Gig>('/gigs', {
			method: 'POST',
			data
		});
	}

	static async actualizarGig(id: string, data: ActualizarGigDTO): Promise<Gig> {
		return apiClient<Gig>(`/gigs/${id}`, {
			method: 'PUT',
			data
		});
	}

	static async eliminarGig(id: string): Promise<void> {
		return apiClient<void>(`/gigs/${id}`, {
			method: 'DELETE'
		});
	}
}
