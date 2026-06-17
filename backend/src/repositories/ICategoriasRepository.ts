import { Categoria } from '../domain/Categoria';

export interface ICategoriasRepository
{
	buscarTodas(): Promise<Categoria[]>;
	buscarPorId(id: string): Promise<Categoria | null>;
}
