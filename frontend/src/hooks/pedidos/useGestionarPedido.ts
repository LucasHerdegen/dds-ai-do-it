import { useState } from 'react';
import { PedidosService } from '../../services/PedidosService';

export function useGestionarPedido(id: string, onSuccess?: () => void)
{
	const [loading, setLoading] = useState(false);

	const cancelarPedido = async () =>
	{
		try
		{
			setLoading(true);
			await PedidosService.cancelarPedido(id);
			if (onSuccess) onSuccess();
		} catch (error)
		{
			throw error;
		} finally
		{
			setLoading(false);
		}
	};

	const actualizarEstadoPedido = async (estado: string) =>
	{
		try
		{
			setLoading(true);
			await PedidosService.actualizarEstadoPedido(id, estado);
			if (onSuccess) onSuccess();
		} catch (error)
		{
			throw error;
		} finally
		{
			setLoading(false);
		}
	};

	const calificarPedido = async (puntuacion: number, detalle: string) =>
	{
		try
		{
			setLoading(true);
			await PedidosService.calificarPedido(id, puntuacion, detalle);
			if (onSuccess) onSuccess();
		} catch (error)
		{
			throw error;
		} finally
		{
			setLoading(false);
		}
	};

	return { loading, cancelarPedido, actualizarEstadoPedido, calificarPedido };
}
