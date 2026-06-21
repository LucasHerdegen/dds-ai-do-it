import { useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GigsService } from '../../services/GigsService';
import { Categoria, Gig } from '../../types';

export function useExplorarGigs()
{
	const router = useRouter();
	const [isFiltersVisible, setFiltersVisible] = useState(false);
	const [gigs, setGigs] = useState<Gig[]>([]);
	const [categorias, setCategorias] = useState<Categoria[]>([]);
	const [loading, setLoading] = useState(true);
	const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);

	// Filters
	const [query, setQuery] = useState('');
	const [categoriaId, setCategoriaId] = useState('');
	const [ordenarPor, setOrdenarPor] = useState<'precio' | 'puntaje' | 'fechaPublicacion' | undefined>();
	const [ordenDireccion, setOrdenDireccion] = useState<'asc' | 'desc'>('desc');
	const [precioMin, setPrecioMin] = useState<number | undefined>();
	const [precioMax, setPrecioMax] = useState<number | undefined>();

	const filters = useRef({ query, categoriaId, ordenarPor, ordenDireccion, precioMin, precioMax });

	useEffect(() =>
	{
		filters.current = { query, categoriaId, ordenarPor, ordenDireccion, precioMin, precioMax };
	}, [query, categoriaId, ordenarPor, ordenDireccion, precioMin, precioMax]);

	const fetchGigs = useCallback(async (targetPage: number = 1) =>
	{
		try
		{
			setLoading(true);
			const f = filters.current;
			const res = await GigsService.buscarGigs({
				page: targetPage,
				limit: 10,
				query: f.query || undefined,
				categoriaId: f.categoriaId || undefined,
				ordenarPor: f.ordenarPor || undefined,
				ordenDireccion: f.ordenDireccion,
				precioMin: f.precioMin,
				precioMax: f.precioMax
			});
			setGigs(res.data);
			setPage(res.page);
			setTotalPages(res.totalPages);
		} catch (error)
		{
			console.error('Error fetching gigs:', error);
		} finally
		{
			setLoading(false);
		}
	}, []);

	// Debounce for query changes to avoid spamming the API
	useEffect(() =>
	{
		const handler = setTimeout(() =>
		{
			fetchGigs(1);
		}, 500);
		return () => clearTimeout(handler);
	}, [query, fetchGigs]);

	useEffect(() =>
	{
		// eslint-disable-next-line react-hooks/set-state-in-effect
		fetchGigs(1);
	}, [categoriaId, ordenarPor, ordenDireccion, precioMin, precioMax, fetchGigs]);

	useEffect(() =>
	{
		const fetchCategorias = async () =>
		{
			try
			{
				const cats = await GigsService.getCategorias();
				setCategorias(cats);
			} catch (error)
			{
				console.error('Error fetching categories:', error);
			}
		};
		fetchCategorias();
	}, []);

	const handleVerGig = (gig: Gig) =>
	{
		router.push({ pathname: `/explorar-gig/${gig.id}`, params: { gig: JSON.stringify(gig) } } as any);
	};

	const handleApplyFilters = (newFilters: { ordenarPor: any, ordenDireccion: any, precioMin: any, precioMax: any }) =>
	{
		setOrdenarPor(newFilters.ordenarPor);
		setOrdenDireccion(newFilters.ordenDireccion);
		setPrecioMin(newFilters.precioMin);
		setPrecioMax(newFilters.precioMax);
		setFiltersVisible(false);
	};

	return {
		gigs,
		categorias,
		loading,
		page,
		totalPages,
		query,
		categoriaId,
		ordenarPor,
		ordenDireccion,
		precioMin,
		precioMax,
		isFiltersVisible,
		setFiltersVisible,
		setQuery,
		setCategoriaId,
		fetchGigs,
		handleVerGig,
		handleApplyFilters
	};
}
