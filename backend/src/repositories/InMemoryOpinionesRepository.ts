import { Opinion } from '../domain/Opinion';
import type { IOpinionesRepository } from './IOpinionesRepository';

export class InMemoryOpinionesRepository implements IOpinionesRepository
{
	private opiniones: Opinion[] = [];

	// TODO: Completar métodos de agregar y editar en el futuro
	public async buscarPorGig(gigId: string): Promise<Opinion[]>
	{
		return this.opiniones.filter(o => o.getGig().getId() === gigId);
	}

	// Helper para tests
	public addOpinion(opinion: Opinion): void
	{
		this.opiniones.push(opinion);
	}
}
