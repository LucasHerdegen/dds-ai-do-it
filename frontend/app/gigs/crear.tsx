import { Controller } from 'react-hook-form';
import { ActivityIndicator, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../src/components/ui/Button';
import { Input } from '../../src/components/ui/Input';
import { Popup } from '../../src/components/ui/Popup';
import { Typography } from '../../src/components/ui/Typography';
import { useCrearGig } from '../../src/hooks/gigs/useCrearGig';

export default function CrearGigScreen()
{
	const {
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
	} = useCrearGig();

	return (
		<SafeAreaView className='flex-1 bg-background' edges={['top', 'bottom']}>
			<View className='px-6 py-4 flex-row justify-between items-center border-b border-border'>
				<Typography variant='h2' className='m-0'>Publicar Gig</Typography>
				<Button variant='ghost' size='sm' onPress={handleCancel}>
					Cancelar
				</Button>
			</View>

			<ScrollView
				className='flex-1 p-6'
				contentContainerStyle={{ paddingBottom: 100 }}
				keyboardShouldPersistTaps='handled'
			>
				<Typography variant='h3' className='mb-4 text-text'>Información Principal</Typography>

				<Controller
					control={control}
					name='nombre'
					render={({ field: { onChange, onBlur, value } }) => (
						<Input
							label='Título de tu servicio'
							placeholder='Ej: Haré el diseño de tu logo profesional'
							onBlur={onBlur}
							onChangeText={onChange}
							value={value}
							error={errors.nombre?.message as string}
						/>
					)}
				/>

				<Controller
					control={control}
					name='descripcion'
					render={({ field: { onChange, onBlur, value } }) => (
						<Input
							label='Descripción'
							placeholder='Explicá detalladamente qué incluye tu servicio...'
							multiline
							numberOfLines={4}
							onBlur={onBlur}
							onChangeText={onChange}
							value={value}
							error={errors.descripcion?.message as string}
							className='min-h-[100px] text-left'
						/>
					)}
				/>

				<Typography variant='body' className='font-bold mb-2 mt-4 text-text'>Categoría</Typography>
				{loadingCats
					? <ActivityIndicator size='small' color='#10B981' />
					: (
						<ScrollView horizontal showsHorizontalScrollIndicator={false} className='mb-2'>
							<View className='flex-row gap-2'>
								{categorias.map(cat => (
									<TouchableOpacity
										key={cat.id}
										onPress={() => setValue('categoriaId', cat.id, { shouldValidate: true })}
										className={`px-4 py-2 rounded-full border ${
											selectedCategoria === cat.id
												? 'bg-primary/20 border-primary'
												: 'bg-surface border-border'
										}`}
									>
										<Typography
											variant='body'
											className={selectedCategoria === cat.id ? 'text-primary font-bold' : 'text-text'}
										>
											{cat.nombre}
										</Typography>
									</TouchableOpacity>
								))}
							</View>
						</ScrollView>
					)}
				{errors.categoriaId && (
					<Typography variant='body' className='text-red-500 text-sm mb-4'>
						{errors.categoriaId.message as string}
					</Typography>
				)}

				<Controller
					control={control}
					name='multimediaUrl'
					render={({ field: { onChange, onBlur, value } }) => (
						<Input
							label='URL de Imagen de Portada (Opcional)'
							placeholder='https://ejemplo.com/imagen.jpg'
							onBlur={onBlur}
							onChangeText={onChange}
							value={value}
							error={errors.multimediaUrl?.message as string}
						/>
					)}
				/>

				<View className='h-[1px] bg-border my-6' />

				<Typography variant='h3' className='mb-4 text-text'>Detalles del Paquete</Typography>

				<Controller
					control={control}
					name='paqueteNombre'
					render={({ field: { onChange, onBlur, value } }) => (
						<Input
							label='Nombre del Paquete'
							placeholder='Ej: Básico / Premium'
							onBlur={onBlur}
							onChangeText={onChange}
							value={value}
							error={errors.paqueteNombre?.message as string}
						/>
					)}
				/>

				<Controller
					control={control}
					name='paqueteDescripcion'
					render={({ field: { onChange, onBlur, value } }) => (
						<Input
							label='¿Qué incluye este paquete?'
							placeholder='Ej: Logo en PNG alta resolución + 1 revisión'
							onBlur={onBlur}
							onChangeText={onChange}
							value={value}
							error={errors.paqueteDescripcion?.message as string}
						/>
					)}
				/>

				<View className='flex-row gap-4'>
					<View className='flex-1'>
						<Controller
							control={control}
							name='paquetePrecio'
							render={({ field: { onChange, onBlur, value } }) => (
								<Input
									label='Precio ($)'
									keyboardType='numeric'
									placeholder='0'
									onBlur={onBlur}
									onChangeText={onChange}
									value={String(value || '')}
									error={errors.paquetePrecio?.message as string}
								/>
							)}
						/>
					</View>
					<View className='flex-1'>
						<Controller
							control={control}
							name='paqueteDias'
							render={({ field: { onChange, onBlur, value } }) => (
								<Input
									label='Días de Entrega'
									keyboardType='numeric'
									placeholder='1'
									onBlur={onBlur}
									onChangeText={onChange}
									value={String(value || '')}
									error={errors.paqueteDias?.message as string}
								/>
							)}
						/>
					</View>
				</View>

				<Button
					className='mt-8 mb-4'
					onPress={handleSubmit(onPreSubmit, errors => console.log('Validation errors:', errors))}
				>
					Publicar Gig
				</Button>
			</ScrollView>

			<Popup
				isOpen={showConfirmPopup}
				title='¿Publicar Gig?'
				description='Una vez publicado, tu Gig será visible para los clientes.'
				onClose={() => !submitting && setShowConfirmPopup(false)}
				buttons={[
					{
						text: 'Revisar',
						variant: 'ghost',
						onPress: () => setShowConfirmPopup(false)
					},
					{
						text: submitting ? 'Publicando...' : 'Sí, Publicar',
						onPress: handleConfirm
					}
				]}
			/>
		</SafeAreaView>
	);
}
