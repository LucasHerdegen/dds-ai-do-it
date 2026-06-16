import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

// In a real application, this should be an environment variable.
const JWT_SECRET = process.env.JWT_SECRET || 'secret-key';

export const authMiddleware = (req: Request, res: Response, next: NextFunction): void =>
{
	const authHeader = req.headers.authorization;
	if (!authHeader || !authHeader.startsWith('Bearer '))
	{
		res.status(401).json({ error: 'Token de autenticación no proporcionado o inválido' });
		return;
	}

	const token = authHeader.split(' ')[1] as string;

	try
	{
		const payload = jwt.verify(token, JWT_SECRET as string) as { id: string; role?: string; };
		(req as any).user = payload;
		next();
	} catch (error)
	{
		res.status(401).json({ error: 'Token expirado o inválido' });
	}
};
