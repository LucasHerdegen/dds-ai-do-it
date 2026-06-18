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

	public agregarFavorito = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const usuarioId = (req as any).user.id;
			const gigId = req.params.gigId as string;
			await this.usuariosService.agregarFavorito(usuarioId, gigId);
			res.status(201).send();
		} catch (error: any)
		{
			next(error);
		}
	};

	public removerFavorito = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const usuarioId = (req as any).user.id;
			const gigId = req.params.gigId as string;
			await this.usuariosService.removerFavorito(usuarioId, gigId);
			res.status(204).send();
		} catch (error: any)
		{
			next(error);
		}
	};

	public obtenerFavoritos = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const usuarioId = (req as any).user.id;
			const { page, limit } = req.query as any;
			const favoritos = await this.usuariosService.obtenerFavoritos(usuarioId, Number(page), Number(limit));
			res.status(200).json(favoritos);
		} catch (error: any)
		{
			next(error);
		}
	};
}
