import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { MensajesService } from '../../services/MensajesService';
import { Conversacion } from '../../types';

export function useConversaciones()
{
	const router = useRouter();
	const [conversaciones, setConversaciones] = useState<Conversacion[]>([]);
	const [loading, setLoading] = useState(true);

	const fetchConversaciones = useCallback(async () =>
	{
		try
		{
			setLoading(true);
			const data = await MensajesService.obtenerConversaciones();
			setConversaciones(data);
		} catch (error)
		{
			console.error('Error fetching conversaciones:', error);
		} finally
		{
			setLoading(false);
		}
	}, []);

	useEffect(() =>
	{
		// eslint-disable-next-line react-hooks/set-state-in-effect
		fetchConversaciones();
	}, [fetchConversaciones]);

	const handleVerChat = (usuarioId: string, nombre: string) =>
	{
		router.push({
			pathname: `/chat/${usuarioId}`,
			params: { nombre }
		} as any);
	};

	return { conversaciones, loading, refetch: fetchConversaciones, handleVerChat };
}
