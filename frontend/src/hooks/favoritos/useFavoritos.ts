import { useState, useCallback } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import { UsuariosService } from '../../services/UsuariosService';
import { Gig } from '../../types';

export const useFavoritos = () =>
{
	const [favoritos, setFavoritos] = useState<Gig[]>([]);
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const [page, setPage] = useState(1);
	const [hasMore, setHasMore] = useState(true);
	const router = useRouter();

	const fetchFavoritos = async (pageNumber: number = 1, shouldRefresh: boolean = false) =>
	{
		try
		{
			if (pageNumber === 1 && !shouldRefresh) setLoading(true);

			const response = await UsuariosService.obtenerFavoritos(pageNumber, 10);
			const data = response.data;

			setFavoritos(prev => (pageNumber === 1 ? data : [...prev, ...data]));
			setHasMore(data.length === 10);
			setPage(pageNumber);
		} catch (error)
		{
			console.error('Error al obtener favoritos:', error);
		} finally
		{
			setLoading(false);
			setRefreshing(false);
		}
	};

	useFocusEffect(
		useCallback(() =>
		{
			fetchFavoritos(1);
		}, [])
	);

	const handleRefresh = () =>
	{
		setRefreshing(true);
		fetchFavoritos(1, true);
	};

	const handleLoadMore = () =>
	{
		if (!loading && hasMore && !refreshing)
		{
			fetchFavoritos(page + 1);
		}
	};

	const handleVerGig = (gig: Gig) => {
		router.push(`/explorar-gig/${gig.id}`);
	};

	return {
		favoritos,
		loading,
		refreshing,
		handleRefresh,
		handleLoadMore,
		handleVerGig
	};
};
