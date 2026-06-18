import { z } from 'zod';

export const FavoritoParamSchema = z.object({
	params: z.object({
		gigId: z.uuid({ message: 'El id del gig debe ser un UUID válido' })
	})
});

import { PaginationQuerySchema } from './CommonDTOs';

export const ObtenerFavoritosSchema = z.object({
	query: PaginationQuerySchema.shape.query.optional().default({ page: 1, limit: 10 })
});
