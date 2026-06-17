import { Gig } from '../domain/Gig';
import type { IGigsRepository } from './IGigsRepository';

export class InMemoryGigsRepository implements IGigsRepository
{
	private gigs: Gig[] = [];

	public async buscarTodos(): Promise<Gig[]>
	{
		return this.gigs;
	}

	public async buscarPorCategoria(categoriaId: string): Promise<Gig[]>
	{
		return this.gigs.filter(gig => gig.getCategoria().getId() === categoriaId);
	}

	public async buscarPorId(id: string): Promise<Gig | null>
	{
		const gig = this.gigs.find(g => g.getId() === id);
		return gig || null;
	}

	// Helper for testing
	public addGig(gig: Gig): void
	{
		this.gigs.push(gig);
	}

	public async buscarPorVendedor(vendedorId: string): Promise<Gig[]>
	{
		return this.gigs.filter(gig => gig.getVendedor().getId() === vendedorId);
	}

	public async guardar(gig: Gig): Promise<void>
	{
		this.gigs.push(gig);
	}

	public async actualizar(gig: Gig): Promise<void>
	{
		const index = this.gigs.findIndex(g => g.getId() === gig.getId());
		if (index !== -1)
			this.gigs[index] = gig;
	}

	public async eliminar(id: string): Promise<void>
	{
		this.gigs = this.gigs.filter(gig => gig.getId() !== id);
	}
}
