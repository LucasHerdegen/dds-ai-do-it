import type { Request, Response, NextFunction } from 'express';
import type { ICategoriasRepository } from '../repositories/ICategoriasRepository';

export class CategoriasController
{
	constructor(private readonly categoriasRepository: ICategoriasRepository)
	{}

	public obtenerCategorias = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const categorias = await this.categoriasRepository.buscarTodas();
			// Convert to simple objects to avoid sending methods
			const response = categorias.map(c => ({
				id: c.getId(),
				nombre: c.getNombre(),
				descripcion: c.getDescripcion()
			}));
			res.status(200).json(response);
		} catch (error: any)
		{
			next(error);
		}
	};
}
