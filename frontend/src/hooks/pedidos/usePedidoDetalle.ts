import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { PedidosService } from '../../services/PedidosService';
import { HistorialPedido } from '../../types';

export function usePedidoDetalle(id: string)
{
	const [historial, setHistorial] = useState<HistorialPedido[]>([]);
	const [loading, setLoading] = useState(true);

	const fetchHistorial = useCallback(async () =>
	{
		try
		{
			setLoading(true);
			const res = await PedidosService.obtenerHistorialPedido(id, 1, 50);
			setHistorial(res.data);
		} catch (error)
		{
			console.error('Error fetching historial', error);
		} finally
		{
			setLoading(false);
		}
	}, [id]);

	useFocusEffect(
		useCallback(() =>
		{
			if (id)
				fetchHistorial();
		}, [id, fetchHistorial])
	);

	return { historial, loading, fetchHistorial };
}
