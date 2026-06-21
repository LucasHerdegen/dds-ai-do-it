import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Alert } from 'react-native';
import { z } from 'zod';
import { GigsService } from '../../services/GigsService';
import { useAuthStore } from '../../store/useAuthStore';
import { Categoria, Gig } from '../../types';

const editarGigSchema = z.object({
	nombre: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
	descripcion: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
	categoriaId: z.string().min(1, 'Debes seleccionar una categoría'),
	multimediaUrl: z.url('Debe ser una URL válida').or(z.literal('')),
	paqueteNombre: z.string().min(1, 'El nombre del paquete es requerido'),
	paqueteDescripcion: z.string().min(1, 'La descripción del paquete es requerida'),
	paquetePrecio: z.coerce.number().min(1, 'El precio debe ser mayor a 0'),
	paqueteDias: z.coerce.number().min(1, 'Debe ser al menos 1 día')
});

type EditarGigForm = z.infer<typeof editarGigSchema>;

export function useEditarGig()
{
	const { usuario } = useAuthStore();
	const router = useRouter();
	const { gig: gigString } = useLocalSearchParams();

	let gig: Gig | null = null;
	try
	{
		if (gigString) gig = JSON.parse(gigString as string);
	} catch (e)
	{
		console.error('Error parsing gig', e);
	}

	const [categorias, setCategorias] = useState<Categoria[]>([]);
	const [loadingCats, setLoadingCats] = useState(true);
	const [submitting, setSubmitting] = useState(false);
	const [showConfirmPopup, setShowConfirmPopup] = useState(false);
	const [formData, setFormData] = useState<EditarGigForm | null>(null);

	const { control, handleSubmit, formState: { errors }, setValue } = useForm<EditarGigForm>({
		resolver: zodResolver(editarGigSchema) as any,
		defaultValues: {
			nombre: gig?.nombre || '',
			descripcion: gig?.descripcion || '',
			categoriaId: gig?.categoria?.id || '',
			multimediaUrl: gig?.multimedia?.[0] || '',
			paqueteNombre: 'Básico',
			paqueteDescripcion: 'Descripción del paquete',
			paquetePrecio: gig?.precioDesde || 0,
			paqueteDias: 1
		}
	});

	const selectedCategoria = useWatch({ control, name: 'categoriaId' });

	useEffect(() =>
	{
		GigsService.getCategorias()
			.then(cats =>
			{
				setCategorias(cats);
				setLoadingCats(false);
			})
			.catch(err =>
			{
				console.error(err);
				setLoadingCats(false);
			});
	}, []);

	const onPreSubmit = (data: EditarGigForm) =>
	{
		setFormData(data);
		setShowConfirmPopup(true);
	};

	const handleConfirm = async () =>
	{
		if (!formData || !usuario?.id || !gig) return;
		try
		{
			setSubmitting(true);
			await GigsService.actualizarGig(gig.id, {
				nombre: formData.nombre,
				descripcion: formData.descripcion,
				categoriaId: formData.categoriaId,
				multimedia: formData.multimediaUrl ? [formData.multimediaUrl] : [],
				paquetes: [
					{
						nombre: formData.paqueteNombre,
						descripcion: formData.paqueteDescripcion,
						precio: formData.paquetePrecio,
						diasEntrega: formData.paqueteDias
					}
				]
			});
			try
			{
				Alert.alert('¡Éxito!', 'Tu Gig ha sido actualizado');
			} catch
			{
				window.alert('¡Éxito! Tu Gig ha sido actualizado');
			}
			router.replace('/(tabs)/mis-gigs');
		} catch (error)
		{
			console.error(error);
			try
			{
				Alert.alert('Error', 'Hubo un problema al actualizar el Gig');
			} catch
			{
				window.alert('Hubo un problema al actualizar el Gig');
			}
		} finally
		{
			setSubmitting(false);
			setShowConfirmPopup(false);
		}
	};

	const handleCancel = () =>
	{
		router.back();
	};

	return {
		gig,
		categorias,
		loadingCats,
		submitting,
		showConfirmPopup,
		setShowConfirmPopup,
		control,
		handleSubmit,
		errors,
		setValue,
		selectedCategoria,
		onPreSubmit,
		handleConfirm,
		handleCancel
	};
}
