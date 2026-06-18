import { Opinion } from '../domain/Opinion';

export interface IOpinionesRepository
{
	guardar(opinion: Opinion): Promise<void>;
	buscarPorGig(gigId: string): Promise<Opinion[]>;
}
