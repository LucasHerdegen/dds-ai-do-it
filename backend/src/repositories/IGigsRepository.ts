import { Gig } from '../domain/Gig';

export interface IGigsRepository
{
	buscarTodos(): Promise<Gig[]>;
	buscarPorCategoria(categoriaId: string): Promise<Gig[]>;
	buscarPorId(id: string): Promise<Gig | null>;
	buscarPorVendedor(vendedorId: string): Promise<Gig[]>;
	guardar(gig: Gig): Promise<void>;
	actualizar(gig: Gig): Promise<void>;
	eliminar(id: string): Promise<void>;
}
