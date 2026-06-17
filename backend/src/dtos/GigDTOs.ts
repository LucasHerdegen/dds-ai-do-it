import { z } from 'zod';

export const BuscarGigsQuerySchema = z.object({
	query: z.string().optional(),
	categoriaId: z.string().optional(),
	ordenarPor: z.enum(['precio', 'puntaje', 'fechaPublicacion']).optional(),
	ordenDireccion: z.enum(['asc', 'desc']).optional().default('desc'),
	page: z.coerce.number().int().positive().optional().default(1),
	limit: z.coerce.number().int().positive().max(50).optional().default(10)
});

export const BuscarGigsSchema = z.object({
	query: BuscarGigsQuerySchema
});

export type BuscarGigsQueryDTO = z.infer<typeof BuscarGigsQuerySchema>;

export interface GigResponseDTO
{
	id: string;
	nombre: string;
	descripcion: string;
	categoria: {
		id: string;
		nombre: string;
	};
	precioDesde: number;
	multimedia: string[];
	vendedor: {
		id: string;
		nombre: string;
	};
	puntajePromedio: number;
	fechaPublicacion: string;
}
