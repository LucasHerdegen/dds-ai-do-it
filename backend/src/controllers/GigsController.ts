import type { NextFunction, Request, Response } from 'express';
import { ActualizarGigBodySchema, BuscarGigsQuerySchema, CrearGigBodySchema } from '../dtos/GigDTOs';
import type { IGigsService } from '../services/IGigsService';

export class GigsController
{
	constructor(private readonly gigsService: IGigsService)
	{}

	public buscarGigs = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const queryDTO = BuscarGigsQuerySchema.parse(req.query);
			const result = await this.gigsService.buscarGigs(queryDTO);
			res.status(200).json(result);
		} catch (error: any)
		{
			next(error);
		}
	};

	public crearGig = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const bodyDTO = CrearGigBodySchema.parse(req.body);
			const result = await this.gigsService.crearGig(bodyDTO);
			res.status(201).json(result);
		} catch (error: any)
		{
			next(error);
		}
	};

	public actualizarGig = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const bodyDTO = ActualizarGigBodySchema.parse(req.body);
			const id = req.params.id as string;
			const result = await this.gigsService.actualizarGig(id, bodyDTO);
			res.status(200).json(result);
		} catch (error: any)
		{
			next(error);
		}
	};

	public eliminarGig = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const id = req.params.id as string;
			await this.gigsService.eliminarGig(id);
			res.status(204).send();
		} catch (error: any)
		{
			next(error);
		}
	};

	public buscarPorVendedor = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const vendedorId = req.params.vendedorId as string;
			const queryParams = req.query as any;
			const page = Number(queryParams.page) || 1;
			const limit = Number(queryParams.limit) || 10;
			const result = await this.gigsService.buscarPorVendedor(vendedorId, page, limit);
			res.status(200).json(result);
		} catch (error: any)
		{
			next(error);
		}
	};

	public obtenerOpinionesDeGig = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const gigId = req.params.id as string;
			const { page, limit } = req.query as any;
			const result = await this.gigsService.obtenerOpinionesDeGig(gigId, Number(page), Number(limit));
			res.status(200).json(result);
		} catch (error: any)
		{
			next(error);
		}
	};
}
