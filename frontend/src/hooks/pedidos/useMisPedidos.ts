import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { PedidosService } from '../../services/PedidosService';
import { Pedido } from '../../types';

export function useMisPedidos()
{
	const [pedidos, setPedidos] = useState<Pedido[]>([]);
	const [loading, setLoading] = useState(true);
	const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [filtroEstado, setFiltroEstado] = useState<string | null>(null);

	const fetchPedidos = useCallback(async (targetPage: number = 1, forceEstado?: string | null) =>
	{
		try
		{
			setLoading(true);

			const currentEstado = forceEstado !== undefined ? forceEstado : filtroEstado;
			const res = await PedidosService.obtenerPedidos(targetPage, 10, currentEstado);
			setPedidos(res.data);
			setPage(res.page);
			setTotalPages(res.totalPages);
		} catch
		{
			// Silently fail to avoid unhandled promise rejections crashing web view overlay
		} finally
		{
			setLoading(false);
		}
	}, [filtroEstado]);

	const handleSetFiltroEstado = (estado: string | null) =>
	{
		setFiltroEstado(estado);
		fetchPedidos(1, estado);
	};

	useFocusEffect(
		useCallback(() =>
		{
			fetchPedidos(1);
		}, [fetchPedidos])
	);

	return {
		pedidos,
		loading,
		page,
		totalPages,
		fetchPedidos,
		filtroEstado,
		setFiltroEstado: handleSetFiltroEstado
	};
}
