import { Stack } from 'expo-router';
import { ActivityIndicator, Image, ScrollView, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../src/components/ui/Button';
import { Popup } from '../../src/components/ui/Popup';
import { Typography } from '../../src/components/ui/Typography';
import { Ionicons } from '@expo/vector-icons';
import { useExplorarGigDetalle } from '../../src/hooks/gigs/useExplorarGigDetalle';

export default function ExplorarGigScreen()
{
	const {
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
	} = useExplorarGigDetalle();

	if (!gig)
		return (
			<View className='flex-1 justify-center items-center bg-background'>
				<Typography variant='h3'>No se pudo cargar el Gig</Typography>
				<Button onPress={handleCancel} className='mt-4'>Volver</Button>
			</View>
		);

	return (
		<SafeAreaView className='flex-1 bg-background' edges={['bottom', 'left', 'right']}>
			<Stack.Screen options={{ title: 'Detalles del Servicio' }} />
			<ScrollView className='flex-1'>
				<View className="relative">
					{gig.multimedia && gig.multimedia.length > 0
						? (
							<Image
								source={{ uri: gig.multimedia[0] }}
								className='w-full h-64'
								resizeMode='cover'
							/>
						)
						: (
							<View className='w-full h-64 bg-surface items-center justify-center'>
								<Typography variant='body' className='text-text-muted'>Sin imagen disponible</Typography>
							</View>
						)}
						
					{/* Corazón en la esquina superior derecha */}
					<Pressable 
						onPress={toggleFavorito}
						disabled={togglingFavorito}
						className='absolute top-4 right-4 bg-black/30 rounded-full p-2'
					>
						<Ionicons 
							name={isFavorite ? "heart" : "heart-outline"} 
							size={24} 
							color={isFavorite ? "#EF4444" : "#FFFFFF"} 
						/>
					</Pressable>
				</View>

				<View className='p-6'>
					<View className='flex-row items-center justify-between mb-4'>
						<View className='bg-primary/10 px-3 py-1 rounded-full'>
							<Typography variant='body' className='text-primary text-xs font-bold'>
								{gig.categoria.nombre}
							</Typography>
						</View>
						<View className='flex-row items-center'>
							<Typography variant='body' className='text-yellow-500 font-bold mr-1'>★</Typography>
							<Typography variant='body' className='text-text-muted font-bold'>
								{gig.puntajePromedio > 0 ? gig.puntajePromedio.toFixed(1) : 'Nada por ahora'}
							</Typography>
						</View>
					</View>

					<Typography variant='h1' className='mb-6'>{gig.nombre}</Typography>

					<View className='flex-row items-center mb-6 p-4 bg-surface rounded-xl border border-border'>
						<View className='bg-primary/20 w-12 h-12 rounded-full items-center justify-center mr-4'>
							<Typography variant='h3' className='text-primary'>
								{gig.vendedor.nombre.charAt(0).toUpperCase()}
							</Typography>
						</View>
						<View>
							<Typography variant='body' className='text-text-muted text-xs mb-1'>Vendedor</Typography>
							<Typography variant='h3' className='text-text'>{gig.vendedor.nombre}</Typography>
						</View>
					</View>

					<Typography variant='h3' className='mb-2'>Acerca de este servicio</Typography>
					<Typography variant='body' className='text-text leading-relaxed mb-8'>
						{gig.descripcion}
					</Typography>

					<View className='bg-surface p-5 rounded-2xl border border-primary/20 shadow-sm mb-6'>
						<Typography variant='h3' className='mb-2 text-primary'>Paquete Inicial</Typography>

						<View className='flex-row items-center justify-between mb-4 pb-4 border-b border-border/50'>
							<Typography variant='body' className='text-text font-medium text-lg'>Precio Base</Typography>
							<Typography variant='h2' className='text-primary text-2xl'>
								${paqueteInicial ? paqueteInicial.precio : gig.precioDesde}
							</Typography>
						</View>

						<Typography variant='body' className='text-text-muted mb-6'>
							Contactá al vendedor para consultar detalles específicos y opciones de paquetes personalizados
							antes de contratar.
						</Typography>

						<Button
							className='w-full py-4 rounded-xl'
							onPress={handleContratar}
							disabled={contratando}
						>
							{contratando
								? 'Procesando...'
								: `Continuar ($${paqueteInicial ? paqueteInicial.precio : gig.precioDesde})`}
						</Button>
					</View>

					<Typography variant='h3' className='mb-4 text-text'>Valoraciones del servicio</Typography>
					{opiniones.length === 0 && !loadingOpiniones && (
						<Typography variant='body' className='text-text-muted mb-6 italic'>
							Aún no hay valoraciones para este servicio.
						</Typography>
					)}

					{opiniones.map(op => (
						<View key={op.id} className='bg-surface p-4 rounded-xl border border-border mb-4'>
							<View className='flex-row items-center justify-between mb-2'>
								<Typography variant='body' className='font-bold text-text'>{op.cliente.nombre}</Typography>
								<View className='flex-row items-center'>
									<Typography variant='body' className='text-yellow-500 font-bold mr-1'>★</Typography>
									<Typography variant='body' className='text-text-muted font-bold'>
										{op.puntuacion.toFixed(1)}
									</Typography>
								</View>
							</View>
							<Typography variant='body' className='text-text mb-2'>{op.detalle}</Typography>
							<Typography variant='body' className='text-text-muted text-xs'>
								{new Date(op.fechaCreacion).toLocaleDateString()}
							</Typography>
						</View>
					))}

					{loadingOpiniones && (
						<View className='py-4 items-center'>
							<ActivityIndicator size='small' color='#2F5233' />
						</View>
					)}

					{page < totalPages && !loadingOpiniones && (
						<Button onPress={loadMore} variant='secondary' className='mb-6'>
							Cargar más valoraciones
						</Button>
					)}
				</View>
			</ScrollView>

			<Popup
				isOpen={showConfirm}
				title='Confirmar Pedido'
				description={`¿Estás seguro de que deseas contratar el paquete "${paqueteInicial?.nombre}" por $${paqueteInicial?.precio}?`}
				buttons={[
					{ text: 'Cancelar', onPress: () => setShowConfirm(false), variant: 'secondary' },
					{ text: 'Confirmar', onPress: confirmContratar }
				]}
				onClose={() => setShowConfirm(false)}
			/>

			<Popup
				isOpen={showErrorPopup}
				title='Error al Contratar'
				description={errorMsg}
				buttons={[
					{ text: 'Entendido', onPress: () => setShowErrorPopup(false) }
				]}
				onClose={() => setShowErrorPopup(false)}
			/>
		</SafeAreaView>
	);
}
