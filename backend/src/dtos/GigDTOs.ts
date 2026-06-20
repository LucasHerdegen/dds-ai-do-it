import { z } from 'zod';

export const BuscarGigsQuerySchema = z.object({
	query: z.string().optional(),
	categoriaId: z.string().optional(),
	ordenarPor: z.enum(['precio', 'puntaje', 'fechaPublicacion']).optional(),
	ordenDireccion: z.enum(['asc', 'desc']).optional().default('desc'),
	page: z.coerce.number().int().positive().optional().default(1),
	limit: z.coerce.number().int().positive().max(50).optional().default(10),
	precioMin: z.coerce.number().min(0).optional(),
	precioMax: z.coerce.number().min(0).optional()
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
	paquetes: {
		id: string;
		nombre: string;
		descripcion: string;
		precio: number;
		diasEntrega: number;
	}[];
}

export const PaqueteCreateSchema = z.object({
	nombre: z.string().min(1, 'El nombre del paquete es requerido'),
	descripcion: z.string().min(1, 'La descripción del paquete es requerida'),
	precio: z.number().min(0, 'El precio no puede ser negativo'),
	diasEntrega: z.number().int().positive('Los días de entrega deben ser mayores a cero')
});

export const CrearGigBodySchema = z.object({
	nombre: z.string().min(1, 'El nombre es requerido'),
	descripcion: z.string().min(1, 'La descripción es requerida'),
	categoriaId: z.string().min(1, 'ID de categoría inválido'),
	paquetes: z.array(PaqueteCreateSchema).min(1, 'Debe haber al menos un paquete'),
	multimedia: z.array(z.string().url('URL multimedia inválida')).optional().default([]),
	vendedorId: z.string().min(1, 'ID de vendedor inválido')
});

export const CrearGigSchema = z.object({
	body: CrearGigBodySchema
});

export const ActualizarGigBodySchema = z.object({
	nombre: z.string().min(1, 'El nombre es requerido').optional(),
	descripcion: z.string().min(1, 'La descripción es requerida').optional(),
	categoriaId: z.string().min(1, 'ID de categoría inválido').optional(),
	paquetes: z.array(PaqueteCreateSchema).min(1, 'Debe haber al menos un paquete').optional(),
	multimedia: z.array(z.string().url('URL multimedia inválida')).optional()
});

export const ActualizarGigSchema = z.object({
	body: ActualizarGigBodySchema,
	params: z.object({
		id: z.uuid('ID de gig inválido')
	})
});

export const EliminarGigSchema = z.object({
	params: z.object({
		id: z.uuid('ID de gig inválido')
	})
});

export const BuscarMisGigsSchema = z.object({
	params: z.object({
		vendedorId: z.string().min(1, 'ID de vendedor inválido')
	}),
	query: z.object({
		page: z.coerce.number().int().positive().optional().default(1),
		limit: z.coerce.number().int().positive().max(50).optional().default(10)
	}).optional().default({ page: 1, limit: 10 })
});

export const ObtenerOpinionesGigSchema = z.object({
	params: z.object({
		id: z.uuid('ID de gig inválido')
	}),
	query: z.object({
		page: z.coerce.number().int().min(1).optional().default(1),
		limit: z.coerce.number().int().min(1).max(100).optional().default(10)
	}).optional().default({ page: 1, limit: 10 })
});

export interface OpinionResponseDTO
{
	id: string;
	cliente: {
		id: string;
		nombre: string;
	};
	detalle: string;
	puntuacion: number;
	fechaCreacion: string;
}

export type PaqueteCreateDTO = z.infer<typeof PaqueteCreateSchema>;
export type CrearGigBodyDTO = z.infer<typeof CrearGigBodySchema>;
export type ActualizarGigBodyDTO = z.infer<typeof ActualizarGigBodySchema>;
