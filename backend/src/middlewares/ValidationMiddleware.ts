import type { NextFunction, Request, Response } from 'express';
import type { ZodTypeAny } from 'zod';

export const validateSchema = (schema: ZodTypeAny) =>
{
	return (req: Request, res: Response, next: NextFunction): void =>
	{
		const result = schema.safeParse({
			body: req.body,
			query: req.query,
			params: req.params
		});

		if (!result.success)
		{
			res.status(400).json({
				error: 'Error de validación de datos',
				detalles: (result.error as any).errors || (result.error as any).issues
			});

			return;
		}

		const data = result.data as any;
		if (data.body !== undefined) req.body = data.body;
		if (data.query !== undefined) Object.assign(req.query, data.query);
		if (data.params !== undefined) Object.assign(req.params, data.params);

		next();
	};
};
