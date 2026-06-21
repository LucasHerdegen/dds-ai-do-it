import { useCallback, useEffect, useState } from 'react';
import { Keyboard } from 'react-native';
import { MensajesService } from '../../services/MensajesService';
import { socketService } from '../../services/SocketService';
import { Mensaje } from '../../types';

export function useChat(otroUsuarioId: string)
{
	const [mensajes, setMensajes] = useState<Mensaje[]>([]);
	const [loading, setLoading] = useState(true);
	const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [isSending, setIsSending] = useState(false);
	const [nuevoMensaje, setNuevoMensaje] = useState('');

	const fetchHistorial = useCallback(async (pageNum: number = 1) =>
	{
		try
		{
			if (pageNum === 1) setLoading(true);
			const data = await MensajesService.obtenerHistorial(otroUsuarioId, pageNum, 20);
			if (pageNum === 1)
				setMensajes(data.data);
			else
				setMensajes(prev => [...prev, ...data.data]);

			setTotalPages(data.totalPages);
			setPage(pageNum);
		} catch (error)
		{
			console.error('Error fetching historial:', error);
		} finally
		{
			setLoading(false);
		}
	}, [otroUsuarioId]);

	useEffect(() =>
	{
		// eslint-disable-next-line react-hooks/set-state-in-effect
		fetchHistorial(1);
		MensajesService.marcarComoLeidos(otroUsuarioId).catch(console.error);

		const socket = socketService.getSocket();
		if (!socket) return;

		const handleNuevoMensaje = (nuevoMsj: Mensaje) =>
		{
			if (nuevoMsj.emisorId === otroUsuarioId || nuevoMsj.receptorId === otroUsuarioId)
			{
				setMensajes(prev =>
				{
					// Prevent duplicates just in case
					if (prev.find(m => m.id === nuevoMsj.id)) return prev;
					return [nuevoMsj, ...prev];
				});
				if (nuevoMsj.emisorId === otroUsuarioId)
					MensajesService.marcarComoLeidos(otroUsuarioId).catch(console.error);
			}
		};

		socket.on('nuevo_mensaje', handleNuevoMensaje);
		socket.on('mensaje_enviado', handleNuevoMensaje);

		return () =>
		{
			socket.off('nuevo_mensaje', handleNuevoMensaje);
			socket.off('mensaje_enviado', handleNuevoMensaje);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [otroUsuarioId]);

	const loadMore = () =>
	{
		if (page < totalPages && !loading)
			fetchHistorial(page + 1);
	};

	const enviarMensaje = async (contenido: string) =>
	{
		if (!contenido.trim()) return;

		const socket = socketService.getSocket();
		if (socket)
		{
			setIsSending(true);
			socket.emit('enviar_mensaje', { receptorId: otroUsuarioId, contenido });
			setIsSending(false);
		} else
			console.error('Socket not connected');
	};

	const handleSend = () =>
	{
		if (!nuevoMensaje.trim()) return;
		enviarMensaje(nuevoMensaje);
		setNuevoMensaje('');
		Keyboard.dismiss();
	};

	return {
		mensajes,
		loading,
		loadMore,
		page,
		totalPages,
		isSending,
		nuevoMensaje,
		setNuevoMensaje,
		handleSend
	};
}
