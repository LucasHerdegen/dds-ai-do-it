import { Opinion } from '../domain/Opinion';
import type { IOpinionesRepository } from './IOpinionesRepository';

export class InMemoryOpinionesRepository implements IOpinionesRepository
{
	private opiniones: Opinion[] = [];

	public async guardar(opinion: Opinion): Promise<void>
	{
		this.opiniones.push(opinion);
	}

	public async buscarPorGig(gigId: string): Promise<Opinion[]>
	{
		return this.opiniones.filter(o => o.getGig().getId() === gigId);
	}
}
