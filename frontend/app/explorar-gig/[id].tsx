import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Image, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../src/components/ui/Button';
import { Typography } from '../../src/components/ui/Typography';
import { Gig } from '../../src/types';

export default function ExplorarGigScreen()
{
	const { gig: gigString } = useLocalSearchParams();
	const router = useRouter();

	if (!gigString)
		return (
			<View className='flex-1 justify-center items-center bg-background'>
				<Typography variant='h3'>No se pudo cargar el Gig</Typography>
				<Button onPress={() => router.back()} className='mt-4'>Volver</Button>
			</View>
		);

	const gig: Gig = JSON.parse(gigString as string);

	const handleContratar = () =>
	{
		try
		{
			Alert.alert(
				'Próximamente',
				'La funcionalidad de crear Pedidos aún no está implementada. ¡Pronto podrás contratar este servicio!'
			);
		} catch (e)
		{
			window.alert(
				`La funcionalidad de crear Pedidos aún no está implementada. ¡Pronto podrás contratar este servicio! + ${e}`
			);
		}
	};

	return (
		<SafeAreaView className='flex-1 bg-background' edges={['bottom', 'left', 'right']}>
			<Stack.Screen options={{ title: 'Detalles del Servicio' }} />
			<ScrollView className='flex-1'>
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
							<Typography variant='h2' className='text-primary text-2xl'>${gig.precioDesde}</Typography>
						</View>

						<Typography variant='body' className='text-text-muted mb-6'>
							Contactá al vendedor para consultar detalles específicos y opciones de paquetes personalizados
							antes de contratar.
						</Typography>

						<Button
							className='w-full py-4 rounded-xl'
							onPress={handleContratar}
						>
							{`Continuar ($${gig.precioDesde})`}
						</Button>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
