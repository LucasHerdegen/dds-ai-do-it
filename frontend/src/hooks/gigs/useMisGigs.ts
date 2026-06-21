import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { GigsService } from '../../services/GigsService';
import { useAuthStore } from '../../store/useAuthStore';
import { Gig } from '../../types';

export function useMisGigs()
{
	const { usuario } = useAuthStore();
	const router = useRouter();
	const [gigs, setGigs] = useState<Gig[]>([]);
	const [loading, setLoading] = useState(true);
	const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);

	const fetchGigs = useCallback(async (pageNumber: number) =>
	{
		if (!usuario?.id) return;
		try
		{
			setLoading(true);
			const response = await GigsService.buscarMisGigs(usuario.id, pageNumber, 10);
			setGigs(response.data);
			setPage(response.page);
			setTotalPages(response.totalPages || 1);
		} catch (error: any)
		{
			console.warn('Error fetching gigs:', error.message || error);
		} finally
		{
			setLoading(false);
		}
	}, [usuario]);

	useFocusEffect(
		useCallback(() =>
		{
			fetchGigs(1);
		}, [fetchGigs])
	);

	const handleCrearGig = () => {
		router.push('/gigs/crear' as any);
	};

	const handleVerGig = (gig: Gig) => {
		router.push({ pathname: `/mis-gigs/${gig.id}`, params: { gig: JSON.stringify(gig) } } as any);
	};

	return {
		gigs,
		loading,
		page,
		totalPages,
		fetchGigs,
		handleCrearGig,
		handleVerGig
	};
}
