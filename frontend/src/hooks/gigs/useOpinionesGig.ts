import { useCallback, useEffect, useState } from 'react';
import { GigsService } from '../../services/GigsService';
import { Opinion } from '../../types';

export function useOpinionesGig(gigId: string)
{
	const [opiniones, setOpiniones] = useState<Opinion[]>([]);
	const [loading, setLoading] = useState(true);
	const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);

	const fetchOpiniones = useCallback(async (targetPage: number = 1) =>
	{
		try
		{
			setLoading(true);
			const res = await GigsService.obtenerOpinionesDeGig(gigId, targetPage, 10);
			if (targetPage === 1)
			{
				setOpiniones(res.data);
			} else
			{
				setOpiniones(prev => [...prev, ...res.data]);
			}
			setPage(res.page);
			setTotalPages(res.totalPages);
		} catch
		{
			// Silently fail to avoid unhandled promise rejections crashing web view overlay
		} finally
		{
			setLoading(false);
		}
	}, [gigId]);

	const loadMore = useCallback(() =>
	{
		if (page < totalPages && !loading)
		{
			fetchOpiniones(page + 1);
		}
	}, [page, totalPages, loading, fetchOpiniones]);

	useEffect(() =>
	{
		if (gigId)
		{
			// eslint-disable-next-line react-hooks/set-state-in-effect
			fetchOpiniones(1);
		}
	}, [gigId, fetchOpiniones]);

	return {
		opiniones,
		loading,
		page,
		totalPages,
		fetchOpiniones,
		loadMore
	};
}
