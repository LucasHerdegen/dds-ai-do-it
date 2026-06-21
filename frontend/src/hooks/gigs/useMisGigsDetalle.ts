import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';
import { useGigDetalle } from '../../hooks/gigs/useGigDetalle';
import { useOpinionesGig } from '../../hooks/gigs/useOpinionesGig';
import { Gig } from '../../types';

export function useMisGigsDetalle()
{
	const { gig: gigString } = useLocalSearchParams();
	const router = useRouter();
	const [showDeletePopup, setShowDeletePopup] = useState(false);
	const { isDeleting, eliminarGig } = useGigDetalle();

	const gigParam = gigString as string | undefined;
	const gig: Gig | null = gigParam ? JSON.parse(gigParam) : null;

	const {
		opiniones,
		loading: loadingOpiniones,
		page,
		totalPages,
		loadMore
	} = useOpinionesGig(gig?.id || '');

	const handleDelete = async () =>
	{
		if (!gig) return;
		try
		{
			await eliminarGig(gig.id, () =>
			{
				setShowDeletePopup(false);
				router.back();
			});
		} catch
		{
			setShowDeletePopup(false);
			try
			{
				Alert.alert('Error', 'Hubo un problema al eliminar el Gig');
			} catch
			{
				window.alert('Hubo un problema al eliminar el Gig');
			}
		}
	};

	const handleEdit = () => {
		if (!gig) return;
		router.push({ pathname: `/gigs/editar/${gig.id}`, params: { id: gig.id, gig: gigString } } as any);
	};

	const handleCancel = () => {
		router.back();
	};

	return {
		gig,
		opiniones,
		loadingOpiniones,
		page,
		totalPages,
		loadMore,
		showDeletePopup,
		setShowDeletePopup,
		isDeleting,
		handleDelete,
		handleEdit,
		handleCancel
	};
}
