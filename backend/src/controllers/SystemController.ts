import type { Request, Response } from 'express';

export class SystemController
{
	public getHome = (req: Request, res: Response) => res.json({ message: 'Backend is running!' });

	public getHealth = (req: Request, res: Response) => res.json({ status: 'ok' });
}
