import type { NextFunction, Request, Response } from 'express';
import type { IUsuariosService } from '../services/IUsuariosService';

export class UsuariosController
{
	constructor(private readonly usuariosService: IUsuariosService)
	{}

	public register = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const result = await this.usuariosService.registrarUsuario(req.body);
			res.status(201).json(result);
		} catch (error: any)
		{
			next(error);
		}
	};

	public login = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const result = await this.usuariosService.loginUsuario(req.body);
			res.status(200).json(result);
		} catch (error: any)
		{
			next(error);
		}
	};
}
