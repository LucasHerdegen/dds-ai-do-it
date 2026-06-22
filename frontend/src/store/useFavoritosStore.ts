import { create } from 'zustand';
import { UsuariosService } from '../services/UsuariosService';
import { Gig } from '../types';

export interface FavoritosState
{
	favoritosIds: string[];
	initialized: boolean;
	fetchFavoritos: () => Promise<void>;
	addFavorito: (id: string) => void;
	removeFavorito: (id: string) => void;
	clear: () => void;
}

export const useFavoritosStore = create<FavoritosState>((set, get) => ({
	favoritosIds: [],
	initialized: false,
	fetchFavoritos: async () =>
	{
		if (get().initialized) return;
		try
		{
			const response = await UsuariosService.obtenerFavoritos(1, 1000);
			const ids = response.data.map((g: Gig) => g.id);
			set({ favoritosIds: ids, initialized: true });
		} catch (e)
		{
			console.error('Error fetching favoritos:', e);
		}
	},
	addFavorito: id => set(state => ({ favoritosIds: [...state.favoritosIds, id] })),
	removeFavorito: id => set(state => ({ favoritosIds: state.favoritosIds.filter(fId => fId !== id) })),
	clear: () => set({ favoritosIds: [], initialized: false })
}));
