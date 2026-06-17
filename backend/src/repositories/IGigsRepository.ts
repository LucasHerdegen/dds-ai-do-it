import { Gig } from '../domain/Gig';

export interface IGigsRepository
{
	buscarTodos(): Promise<Gig[]>;
	buscarPorCategoria(categoriaId: string): Promise<Gig[]>;
	buscarPorId(id: string): Promise<Gig | null>;
}
