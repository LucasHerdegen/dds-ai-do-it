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

		next();
	};
};
