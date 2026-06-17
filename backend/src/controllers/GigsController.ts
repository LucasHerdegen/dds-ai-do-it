import type { NextFunction, Request, Response } from 'express';
import { BuscarGigsQuerySchema } from '../dtos/GigDTOs';
import type { IGigsService } from '../services/IGigsService';

export class GigsController
{
	constructor(private gigsService: IGigsService)
	{}

	public buscarGigs = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const queryDTO = BuscarGigsQuerySchema.parse(req.query);
			const result = await this.gigsService.buscarGigs(queryDTO);
			res.status(200).json(result);
		}
		catch (error: any)
		{
			next(error);
		}
	};
}
