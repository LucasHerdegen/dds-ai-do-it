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
}
