import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Keyboard, KeyboardAvoidingView, Platform, View } from 'react-native';
import { TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../src/components/ui/Button';
import { Typography } from '../../src/components/ui/Typography';
import Colors from '../../src/constants/Colors';
import { useChat } from '../../src/hooks/mensajes/useChat';
import { useAuthStore } from '../../src/store/useAuthStore';

export default function ChatScreen()
{
	const { userId, nombre } = useLocalSearchParams();
	const otroUsuarioId = userId as string;
	const router = useRouter();
	const usuario = useAuthStore(state => state.usuario);
	const [nuevoMensaje, setNuevoMensaje] = useState('');

	const { mensajes, loading, loadMore, enviarMensaje, isSending } = useChat(otroUsuarioId);

	const flatListRef = useRef<FlatList>(null);

	const handleSend = () =>
	{
		if (!nuevoMensaje.trim()) return;
		enviarMensaje(nuevoMensaje);
		setNuevoMensaje('');
		Keyboard.dismiss();
	};

	const renderMensaje = ({ item }: { item: any; }) =>
	{
		const isMine = item.emisorId === usuario?.id;
		return (
			<View className={`w-full flex-row my-1 ${isMine ? 'justify-end' : 'justify-start'}`}>
				<View
					className={`max-w-[80%] px-4 py-2 rounded-2xl ${
						isMine
							? 'bg-primary rounded-tr-sm'
							: 'bg-surface border border-border/50 rounded-tl-sm'
					}`}
				>
					<Typography variant='body' className={`${isMine ? 'text-white' : 'text-text'}`}>
						{item.contenido}
					</Typography>
					<Typography
						variant='body'
						className={`text-[10px] mt-1 text-right ${isMine ? 'text-white/70' : 'text-text-muted'}`}
					>
						{new Date(item.fechaEnvio).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
					</Typography>
				</View>
			</View>
		);
	};

	if (!userId)
	{
		return (
			<View className='flex-1 justify-center items-center bg-background'>
				<Typography variant='h3'>Usuario no válido</Typography>
				<Button onPress={() => router.back()} className='mt-4'>Volver</Button>
			</View>
		);
	}

	return (
		<SafeAreaView className='flex-1 bg-background' edges={['bottom', 'left', 'right']}>
			<Stack.Screen options={{ title: (nombre as string) || 'Chat' }} />

			<KeyboardAvoidingView
				className='flex-1'
				behavior={Platform.OS === 'ios' ? 'padding' : undefined}
				keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
			>
				<FlatList
					ref={flatListRef}
					style={{ flex: 1, paddingHorizontal: 16 }}
					data={mensajes}
					inverted
					keyExtractor={item => item.id}
					renderItem={renderMensaje}
					onEndReached={loadMore}
					onEndReachedThreshold={0.2}
					ListFooterComponent={loading
						? (
							<View className='py-4 items-center'>
								<ActivityIndicator size='small' color={Colors.light.primary} />
							</View>
						)
						: null}
				/>

				<View className='flex-row items-end p-3 bg-surface border-t border-border/50'>
					<View className='flex-1 mr-3'>
						<TextInput
							value={nuevoMensaje}
							onChangeText={setNuevoMensaje}
							placeholder='Escribe un mensaje...'
							multiline
							className='max-h-32 min-h-[40px] bg-background border border-border/50 rounded-2xl px-4 pt-3 pb-3 text-text text-base'
							style={{ outlineStyle: 'none' } as any}
							onKeyPress={(e: any) =>
							{
								if (Platform.OS === 'web' && e.nativeEvent.key === 'Enter' && !e.nativeEvent.shiftKey)
								{
									e.preventDefault();
									handleSend();
								}
							}}
						/>
					</View>
					<Button
						onPress={handleSend}
						disabled={!nuevoMensaje.trim() || isSending}
						className='w-12 h-12 rounded-full items-center justify-center p-0 mb-1'
					>
						{isSending
							? <ActivityIndicator size='small' color='white' />
							: <Typography variant='body' className='text-white font-bold'>→</Typography>}
					</Button>
				</View>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}
