import { Opinion } from '../domain/Opinion';

export interface IOpinionesRepository
{
	// TODO: Esta interfaz será expandida cuando se implementen las calificaciones
	buscarPorGig(gigId: string): Promise<Opinion[]>;
}
