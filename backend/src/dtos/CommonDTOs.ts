import { z } from 'zod';
import type { PaginatedResponse } from './PaginatedResponse';
export type { PaginatedResponse };

export const PaginationQuerySchema = z.object({
	query: z.object({
		page: z.coerce.number().int().min(1).optional().default(1),
		limit: z.coerce.number().int().min(1).max(100).optional().default(10)
	})
});

export type PaginationQueryDTO = z.infer<typeof PaginationQuerySchema>['query'];

export function paginateArray<T>(items: T[], page: number, limit: number): PaginatedResponse<T>
{
	const total = items.length;
	const totalPages = Math.ceil(total / limit);
	const offset = (page - 1) * limit;
	const data = items.slice(offset, offset + limit);

	return {
		data,
		total,
		page,
		limit,
		totalPages
	};
}
