import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { PedidosService } from '../../services/PedidosService';
import { useAuthStore } from '../../store/useAuthStore';
import { Pedido } from '../../types';

export const getEstadoConfig = (estado: string) =>
{
	switch (estado)
	{
		case 'PENDIENTE':
			return { color: 'text-yellow-500', bg: 'bg-yellow-500/10', label: 'Pendiente', dot: 'bg-yellow-500' };
		case 'CONFIRMADO':
			return { color: 'text-blue-500', bg: 'bg-blue-500/10', label: 'Confirmado', dot: 'bg-blue-500' };
		case 'EN_REVISION':
			return { color: 'text-purple-500', bg: 'bg-purple-500/10', label: 'En Revisión', dot: 'bg-purple-500' };
		case 'ENTREGADO':
			return { color: 'text-green-500', bg: 'bg-green-500/10', label: 'Entregado', dot: 'bg-green-500' };
		case 'CANCELADO':
			return { color: 'text-red-500', bg: 'bg-red-500/10', label: 'Cancelado', dot: 'bg-red-500' };
		default:
			return { color: 'text-gray-500', bg: 'bg-gray-500/10', label: estado, dot: 'bg-gray-500' };
	}
};

export function useMisPedidos()
{
	const router = useRouter();
	const usuario = useAuthStore(state => state.usuario);
	const isCliente = usuario?.rol === 'cliente';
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

	const handleVerPedido = (pedido: Pedido) =>
	{
		router.push({
			pathname: `/mis-pedidos/${pedido.id}`,
			params: { pedido: JSON.stringify(pedido) }
		} as any);
	};

	return {
		pedidos,
		loading,
		page,
		totalPages,
		fetchPedidos,
		filtroEstado,
		setFiltroEstado: handleSetFiltroEstado,
		usuario,
		isCliente,
		handleVerPedido,
		getEstadoConfig
	};
}
