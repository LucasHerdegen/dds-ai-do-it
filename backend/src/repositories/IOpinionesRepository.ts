import { Opinion } from '../domain/Opinion';

export interface IOpinionesRepository
{
	// TODO: Esta interfaz será expandida cuando se implementen las calificaciones
	guardar(opinion: Opinion): Promise<void>;
	buscarPorGig(gigId: string): Promise<Opinion[]>;
}
