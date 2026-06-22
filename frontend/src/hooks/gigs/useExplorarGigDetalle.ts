import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';
import { useOpinionesGig } from '../../hooks/gigs/useOpinionesGig';
import { useCrearPedido } from '../../hooks/pedidos/useCrearPedido';
import { useToggleFavorito } from '../../hooks/favoritos/useToggleFavorito';
import { Gig } from '../../types';

export function useExplorarGigDetalle()
{
	const { gig: gigString } = useLocalSearchParams();
	const router = useRouter();
	const { crearPedido, loading: contratando } = useCrearPedido();
	const [showConfirm, setShowConfirm] = useState(false);
	const [showErrorPopup, setShowErrorPopup] = useState(false);
	const [errorMsg, setErrorMsg] = useState('');

	const gigParam = gigString as string | undefined;
	const gig: Gig | null = gigParam ? JSON.parse(gigParam) : null;

	const {
		opiniones,
		loading: loadingOpiniones,
		page,
		totalPages,
		loadMore
	} = useOpinionesGig(gig?.id || '');

	const { isFavorite, toggleFavorito, isLoading: togglingFavorito } = useToggleFavorito(gig?.id || '');

	const paqueteInicial = gig?.paquetes && gig.paquetes.length > 0 ? gig.paquetes[0] : null;

	const handleContratar = () =>
	{
		if (!paqueteInicial)
		{
			Alert.alert('Error', 'Este servicio no tiene paquetes disponibles.');
			return;
		}
		setShowConfirm(true);
	};

	const confirmContratar = async () =>
	{
		if (!gig || !paqueteInicial) return;
		try
		{
			await crearPedido(gig.id, paqueteInicial.id);
			setShowConfirm(false);
			Alert.alert('¡Éxito!', 'Tu pedido ha sido creado correctamente.');
		} catch (error: any)
		{
			setShowConfirm(false);
			const errorText = error.response?.data?.message || error.message || 'Hubo un problema al crear tu pedido.';
			setErrorMsg(errorText);
			setShowErrorPopup(true);
		}
	};

	const handleCancel = () =>
	{
		router.back();
	};

	return {
		gig,
		paqueteInicial,
		opiniones,
		loadingOpiniones,
		page,
		totalPages,
		loadMore,
		contratando,
		showConfirm,
		setShowConfirm,
		showErrorPopup,
		setShowErrorPopup,
		errorMsg,
		handleContratar,
		confirmContratar,
		handleCancel,
		isFavorite,
		toggleFavorito,
		togglingFavorito
	};
}
