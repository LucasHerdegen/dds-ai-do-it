import { useState, useCallback, useEffect } from 'react';
import { useFavoritosStore } from '../../store/useFavoritosStore';
import { UsuariosService } from '../../services/UsuariosService';

export const useToggleFavorito = (gigId: string) =>
{
	const { favoritosIds, fetchFavoritos, addFavorito, removeFavorito } = useFavoritosStore();
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() =>
	{
		fetchFavoritos();
	}, [fetchFavoritos]);

	const isFavorite = favoritosIds.includes(gigId);

	const toggleFavorito = useCallback(async () =>
	{
		setIsLoading(true);
		try
		{
			if (isFavorite)
			{
				await UsuariosService.removerFavorito(gigId);
				removeFavorito(gigId);
			} else
			{
				await UsuariosService.agregarFavorito(gigId);
				addFavorito(gigId);
			}
		} catch (error)
		{
			console.error('Error toggling favorito:', error);
			// Idealmente mostrar una alerta o un toast aquí
		} finally
		{
			setIsLoading(false);
		}
	}, [gigId, isFavorite, addFavorito, removeFavorito]);

	return {
		isFavorite,
		toggleFavorito,
		isLoading
	};
};
