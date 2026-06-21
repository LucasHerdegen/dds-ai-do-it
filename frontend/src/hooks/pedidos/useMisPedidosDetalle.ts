import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';
import { useAuthStore } from '../../store/useAuthStore';
import { Pedido } from '../../types';
import { useGestionarPedido } from './useGestionarPedido';
import { usePedidoDetalle } from './usePedidoDetalle';

export function useMisPedidosDetalle()
{
	const { pedido: pedidoString } = useLocalSearchParams();
	const router = useRouter();
	const usuario = useAuthStore(state => state.usuario);

	const [showCalificarPopup, setShowCalificarPopup] = useState(false);
	const [puntuacion, setPuntuacion] = useState(5);
	const [detalle, setDetalle] = useState('');
	const [showCancelarPopup, setShowCancelarPopup] = useState(false);
	const [showSuccessPopup, setShowSuccessPopup] = useState(false);

	const [showAceptarPopup, setShowAceptarPopup] = useState(false);
	const [showRechazarPopup, setShowRechazarPopup] = useState(false);
	const [showEntregarPopup, setShowEntregarPopup] = useState(false);
	const [showAceptarEntregaPopup, setShowAceptarEntregaPopup] = useState(false);

	const onUpdateSuccess = () =>
	{
		setShowSuccessPopup(true);
	};

	const pedidoParsed: Pedido | null = pedidoString ? JSON.parse(pedidoString as string) : null;
	const isCliente = usuario?.rol === 'cliente';

	const { historial, loading: loadingHistorial } = usePedidoDetalle(pedidoParsed?.id || '');
	const {
		loading: updating,
		cancelarPedido,
		actualizarEstadoPedido,
		calificarPedido
	} = useGestionarPedido(pedidoParsed?.id || '', onUpdateSuccess);

	const getPuntuacionLabel = (pts: number) =>
	{
		switch (pts)
		{
			case 1:
				return 'Pésimo';
			case 2:
				return 'Mejorable';
			case 3:
				return 'Bien';
			case 4:
				return 'Muy bien';
			case 5:
				return 'Excelente';
			default:
				return '';
		}
	};

	const handleCancelar = () =>
	{
		setShowCancelarPopup(true);
	};

	const confirmCancelar = async () =>
	{
		await cancelarPedido();
		setShowCancelarPopup(false);
	};

	const handleCalificar = async () =>
	{
		const pts = puntuacion;
		if (pts < 1 || pts > 5)
		{
			Alert.alert('Error', 'La puntuación debe ser un número entre 1 y 5.');
			return;
		}
		if (!detalle.trim())
		{
			Alert.alert('Error', 'Debes escribir un detalle o reseña.');
			return;
		}

		await calificarPedido(pts, detalle);
		setShowCalificarPopup(false);
	};

	const handleContactar = () =>
	{
		if (!pedidoParsed) return;
		const otroId = isCliente ? pedidoParsed.vendedor.id : pedidoParsed.cliente.id;
		const otroNombre = isCliente ? pedidoParsed.vendedor.nombre : pedidoParsed.cliente.nombre;
		router.push({ pathname: `/chat/${otroId}`, params: { nombre: otroNombre } } as any);
	};

	const handleAceptarPedido = () =>
	{
		setShowAceptarPopup(false);
		actualizarEstadoPedido('CONFIRMADO');
	};

	const handleRechazarPedido = () =>
	{
		setShowRechazarPopup(false);
		actualizarEstadoPedido('CANCELADO');
	};

	const handleEntregarPedido = () =>
	{
		setShowEntregarPopup(false);
		actualizarEstadoPedido('EN_REVISION');
	};

	const handleAceptarEntrega = () =>
	{
		setShowAceptarEntregaPopup(false);
		actualizarEstadoPedido('ENTREGADO');
	};

	const handleSuccessOk = () =>
	{
		setShowSuccessPopup(false);
		router.replace('/mis-pedidos' as any);
	};

	const handleCancel = () =>
	{
		router.back();
	};

	return {
		pedido: pedidoParsed,
		isCliente,
		historial,
		loadingHistorial,
		updating,
		showCalificarPopup,
		setShowCalificarPopup,
		puntuacion,
		setPuntuacion,
		detalle,
		setDetalle,
		showCancelarPopup,
		setShowCancelarPopup,
		showSuccessPopup,
		setShowSuccessPopup,
		showAceptarPopup,
		setShowAceptarPopup,
		showRechazarPopup,
		setShowRechazarPopup,
		showEntregarPopup,
		setShowEntregarPopup,
		showAceptarEntregaPopup,
		setShowAceptarEntregaPopup,
		getPuntuacionLabel,
		handleCancelar,
		confirmCancelar,
		handleCalificar,
		handleContactar,
		handleAceptarPedido,
		handleRechazarPedido,
		handleEntregarPedido,
		handleAceptarEntrega,
		handleSuccessOk,
		handleCancel
	};
}
