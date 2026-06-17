import type { NextFunction, Request, Response } from 'express';
import { InvalidCredentialsError, UserAlreadyExistsError } from '../domain/errors/AuthErrors';
import { NotFoundError } from '../domain/errors/NotFoundError';
import { ValidationError } from '../domain/errors/ValidationError';

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction): void =>
{
	if (err instanceof ValidationError) res.status(400).json({ error: err.message });
	else if (err instanceof NotFoundError) res.status(404).json({ error: err.message });
	else if (err instanceof InvalidCredentialsError) res.status(401).json({ error: err.message });
	else if (err instanceof UserAlreadyExistsError) res.status(409).json({ error: err.message });
	else
	{
		console.error(err);
		res.status(500).json({ error: 'Internal Server Error' });
	}
};
