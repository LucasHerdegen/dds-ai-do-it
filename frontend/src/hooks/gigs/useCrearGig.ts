import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Alert } from 'react-native';
import { z } from 'zod';
import { GigsService } from '../../services/GigsService';
import { useAuthStore } from '../../store/useAuthStore';
import { Categoria } from '../../types';

const crearGigSchema = z.object({
	nombre: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
	descripcion: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
	categoriaId: z.string().min(1, 'Debes seleccionar una categoría'),
	multimediaUrl: z.string().url('Debe ser una URL válida').or(z.literal('')),
	paqueteNombre: z.string().min(1, 'El nombre del paquete es requerido'),
	paqueteDescripcion: z.string().min(1, 'La descripción del paquete es requerida'),
	paquetePrecio: z.coerce.number().min(1, 'El precio debe ser mayor a 0'),
	paqueteDias: z.coerce.number().min(1, 'Debe ser al menos 1 día')
});

type CrearGigForm = z.infer<typeof crearGigSchema>;

export function useCrearGig()
{
	const { usuario } = useAuthStore();
	const router = useRouter();
	const [categorias, setCategorias] = useState<Categoria[]>([]);
	const [loadingCats, setLoadingCats] = useState(true);
	const [submitting, setSubmitting] = useState(false);
	const [showConfirmPopup, setShowConfirmPopup] = useState(false);
	const [formData, setFormData] = useState<CrearGigForm | null>(null);

	const { control, handleSubmit, formState: { errors }, setValue } = useForm<CrearGigForm>({
		resolver: zodResolver(crearGigSchema) as any,
		defaultValues: {
			nombre: '',
			descripcion: '',
			categoriaId: '',
			multimediaUrl: '',
			paqueteNombre: 'Básico',
			paqueteDescripcion: '',
			paquetePrecio: 0,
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

	const onPreSubmit = (data: CrearGigForm) =>
	{
		setFormData(data);
		setShowConfirmPopup(true);
	};

	const handleConfirm = async () =>
	{
		if (!formData || !usuario?.id) return;
		try
		{
			setSubmitting(true);
			await GigsService.crearGig({
				nombre: formData.nombre,
				descripcion: formData.descripcion,
				categoriaId: formData.categoriaId,
				vendedorId: usuario.id,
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
				Alert.alert('¡Éxito!', 'Tu Gig ha sido publicado');
			} catch (e)
			{
				window.alert('¡Éxito! Tu Gig ha sido publicado' + e);
			}
			router.back();
		} catch (error)
		{
			console.error(error);
			try
			{
				Alert.alert('Error', 'Hubo un problema al crear el Gig');
			} catch (e)
			{
				window.alert('Hubo un problema al crear el Gig' + e);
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
