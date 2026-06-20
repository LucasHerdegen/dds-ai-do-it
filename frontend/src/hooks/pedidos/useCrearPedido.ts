import { useRouter } from 'expo-router';
import { useState } from 'react';
import { PedidosService } from '../../services/PedidosService';

export function useCrearPedido()
{
	const [loading, setLoading] = useState(false);
	const router = useRouter();

	const crearPedido = async (gigId: string, paqueteId: string) =>
	{
		try
		{
			setLoading(true);
			await PedidosService.crearPedido(gigId, paqueteId);
			router.replace('/mis-pedidos');
		} catch (error)
		{
			throw error;
		} finally
		{
			setLoading(false);
		}
	};

	return { crearPedido, loading };
}
