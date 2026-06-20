import { useFocusEffect, useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useCallback } from 'react';
import { ActivityIndicator, FlatList, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography } from '../../src/components/ui/Typography';
import Colors from '../../src/constants/Colors';
import { useConversaciones } from '../../src/hooks/mensajes/useConversaciones';

export default function MensajesScreen()
{
	const { conversaciones, loading, refetch } = useConversaciones();
	const router = useRouter();

	useFocusEffect(
		useCallback(() =>
		{
			refetch();
		}, [refetch])
	);

	return (
		<SafeAreaView className='flex-1 bg-background' edges={['top']}>
			<View className='px-6 py-4 border-b border-border/50 bg-surface'>
				<Typography variant='h1' className='mb-1'>Mensajes</Typography>
				<Typography variant='body' className='text-text-muted'>
					Tus conversaciones recientes
				</Typography>
			</View>

			{loading
				? (
					<View className='flex-1 justify-center items-center'>
						<ActivityIndicator size='large' color={Colors.light.primary} />
					</View>
				)
				: conversaciones.length === 0
				? (
					<View className='flex-1 justify-center items-center px-6'>
						<SymbolView
							name={{ ios: 'tray', android: 'inbox', web: 'inbox' } as any}
							tintColor='#9CA3AF'
							size={48}
						/>
						<Typography variant='h3' className='text-text-muted text-center mt-4 mb-2'>Bandeja vacía</Typography>
						<Typography variant='body' className='text-text-muted text-center'>
							Aún no tienes mensajes. Los chats de tus pedidos aparecerán aquí.
						</Typography>
					</View>
				)
				: (
					<FlatList
						data={conversaciones}
						keyExtractor={item => item.otroUsuario.id}
						renderItem={({ item }) => (
							<Pressable
								onPress={() =>
									router.push(
										{
											pathname: `/chat/${item.otroUsuario.id}`,
											params: { nombre: item.otroUsuario.nombre }
										} as any
									)}
								className='flex-row items-center p-4 border-b border-border/50 bg-surface transition-colors hover:bg-background/50'
							>
								<View className='w-12 h-12 rounded-full bg-primary/20 items-center justify-center mr-4'>
									<Typography variant='h3' className='text-primary uppercase'>
										{item.otroUsuario.nombre.charAt(0)}
										{item.otroUsuario.apellido.charAt(0)}
									</Typography>
								</View>
								<View className='flex-1 mr-4'>
									<View className='flex-row justify-between items-center mb-1'>
										<Typography variant='body' className='font-bold text-text'>
											{item.otroUsuario.nombre} {item.otroUsuario.apellido}
										</Typography>
										<Typography variant='body' className='text-text-muted text-xs'>
											{new Date(item.ultimoMensaje.fechaEnvio).toLocaleDateString()}
										</Typography>
									</View>
									<Typography
										variant='body'
										className={`text-sm ${
											item.mensajesNoLeidos > 0 ? 'text-text font-bold' : 'text-text-muted'
										}`}
										numberOfLines={1}
									>
										{item.ultimoMensaje.emisorId === item.otroUsuario.id ? '' : 'Tú: '}
										{item.ultimoMensaje.contenido}
									</Typography>
								</View>
								{item.mensajesNoLeidos > 0 && (
									<View className='bg-primary rounded-full px-2 py-1 min-w-[24px] items-center justify-center'>
										<Typography variant='body' className='text-white text-xs font-bold'>
											{item.mensajesNoLeidos}
										</Typography>
									</View>
								)}
							</Pressable>
						)}
					/>
				)}
		</SafeAreaView>
	);
}
