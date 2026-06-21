import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../src/components/ui/Button';
import { Input } from '../../src/components/ui/Input';
import { Popup } from '../../src/components/ui/Popup';
import { Typography } from '../../src/components/ui/Typography';
import Colors from '../../src/constants/Colors';
import { useGestionarPedido } from '../../src/hooks/pedidos/useGestionarPedido';
import { usePedidoDetalle } from '../../src/hooks/pedidos/usePedidoDetalle';
import { useAuthStore } from '../../src/store/useAuthStore';
import { Pedido } from '../../src/types';

const getEstadoConfig = (estado: string) =>
{
	switch (estado)
	{
		case 'PENDIENTE':
			return { color: 'text-yellow-500', bg: 'bg-yellow-500/10', label: 'Pendiente', dot: 'bg-yellow-500' };
		case 'CONFIRMADO':
			return { color: 'text-blue-500', bg: 'bg-blue-500/10', label: 'Confirmado', dot: 'bg-blue-500' };
		case 'EN_REVISION':
			return { color: 'text-purple-500', bg: 'bg-purple-500/10', label: 'En Revisión', dot: 'bg-purple-500' };
		case 'ENTREGADO':
			return { color: 'text-green-500', bg: 'bg-green-500/10', label: 'Entregado', dot: 'bg-green-500' };
		case 'CANCELADO':
			return { color: 'text-red-500', bg: 'bg-red-500/10', label: 'Cancelado', dot: 'bg-red-500' };
		default:
			return { color: 'text-gray-500', bg: 'bg-gray-500/10', label: estado, dot: 'bg-gray-500' };
	}
};

export default function PedidoDetalleScreen()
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

	const pedidoParsed: Pedido | null = pedidoString ? JSON.parse(pedidoString as string) : null;
	const { historial, loading: loadingHistorial } = usePedidoDetalle(pedidoParsed?.id || '');
	const {
		loading: updating,
		cancelarPedido,
		actualizarEstadoPedido,
		calificarPedido
	} = useGestionarPedido(pedidoParsed?.id || '', onUpdateSuccess);

	if (!pedidoParsed)
	{
		return (
			<View className='flex-1 justify-center items-center bg-background'>
				<Typography variant='h3'>No se pudo cargar el Pedido</Typography>
				<Button onPress={() => router.back()} className='mt-4'>Volver</Button>
			</View>
		);
	}

	const pedido = pedidoParsed;
	const isCliente = usuario?.rol === 'cliente';
	const config = getEstadoConfig(pedido.estado);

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

	return (
		<SafeAreaView className='flex-1 bg-background' edges={['bottom', 'left', 'right']}>
			<Stack.Screen options={{ title: 'Detalle del Pedido' }} />
			<ScrollView className='flex-1'>
				<View className='p-6'>
					<View className='flex-row items-center justify-between mb-6'>
						<Typography variant='h2'>Pedido #{pedido.id.substring(0, 8)}</Typography>
						<View className={`${config.bg} px-3 py-1 rounded-full`}>
							<Typography variant='body' className={`${config.color} font-bold text-sm`}>
								{config.label}
							</Typography>
						</View>
					</View>

					<View className='bg-surface p-5 rounded-xl border border-border/50 mb-6'>
						<Typography variant='body' className='text-text-muted text-xs mb-1'>Servicio</Typography>
						<Typography variant='h3' className='mb-4'>{pedido.gig.nombre}</Typography>

						<View className='flex-row items-center justify-between mb-4'>
							<View>
								<Typography variant='body' className='text-text-muted text-xs mb-1'>Paquete</Typography>
								<Typography variant='body' className='font-medium'>{pedido.paquete.nombre}</Typography>
							</View>
							<View className='items-end'>
								<Typography variant='body' className='text-text-muted text-xs mb-1'>
									Total abonado
								</Typography>
								<Typography variant='h3' className='text-primary'>${pedido.total}</Typography>
							</View>
						</View>

						<View className='h-px bg-border/50 w-full mb-4' />

						<View>
							<Typography variant='body' className='text-text-muted text-xs mb-1'>
								{isCliente ? 'Vendedor' : 'Cliente'}
							</Typography>
							<Typography variant='body' className='font-medium'>
								{isCliente
									? pedido.vendedor.nombre
									: pedido.cliente.nombre}
							</Typography>
						</View>

						<View className='h-px bg-border/50 w-full my-4' />
						<Button
							onPress={() =>
							{
								const otroId = isCliente ? pedido.vendedor.id : pedido.cliente.id;
								const otroNombre = isCliente ? pedido.vendedor.nombre : pedido.cliente.nombre;
								router.push({ pathname: `/chat/${otroId}`, params: { nombre: otroNombre } } as any);
							}}
							variant='secondary'
							className='w-full'
						>
							{isCliente ? 'Contactar Vendedor' : 'Contactar Cliente'}
						</Button>
					</View>

					{/* ACCIONES */}
					{pedido.estado === 'PENDIENTE' && isCliente && (
						<Button
							onPress={handleCancelar}
							disabled={updating}
							className='bg-red-500 mb-4'
						>
							{updating ? 'Procesando...' : 'Cancelar Pedido'}
						</Button>
					)}

					{pedido.estado === 'ENTREGADO' && isCliente && !pedido.puntuacion && (
						<Button
							onPress={() => setShowCalificarPopup(true)}
							disabled={updating}
							className='mb-4'
						>
							Calificar Servicio
						</Button>
					)}

					{pedido.estado === 'PENDIENTE' && !isCliente && (
						<View className='flex-row space-x-4 mb-4 gap-4'>
							<Button
								onPress={() => setShowAceptarPopup(true)}
								disabled={updating}
								className='flex-1'
							>
								Aceptar
							</Button>
							<Button
								onPress={() => setShowRechazarPopup(true)}
								disabled={updating}
								className='flex-1 bg-red-500'
							>
								Rechazar
							</Button>
						</View>
					)}

					{pedido.estado === 'CONFIRMADO' && !isCliente && (
						<Button
							onPress={() => setShowEntregarPopup(true)}
							disabled={updating}
							className='mb-4 bg-green-600'
						>
							Marcar como Entregado
						</Button>
					)}

					{pedido.estado === 'EN_REVISION' && isCliente && (
						<Button
							onPress={() => setShowAceptarEntregaPopup(true)}
							disabled={updating}
							className='mb-4 bg-green-600'
						>
							Aceptar Entrega
						</Button>
					)}

					{/* HISTORIAL */}
					<Typography variant='h3' className='mt-6 mb-4'>Historial de Estados</Typography>
					{loadingHistorial
						? <ActivityIndicator size='small' color={Colors.light.primary} />
						: historial.length > 0
						? (
							<View className='bg-surface rounded-xl border border-border/50 p-4'>
								{historial.map((h, index) => (
									<View
										key={h.id}
										className={`flex-row items-start ${index !== historial.length - 1 ? 'mb-4' : ''}`}
									>
										<View
											className={`w-2 h-2 rounded-full ${getEstadoConfig(h.estado).dot} mt-1.5 mr-3`}
										/>
										<View>
											<Typography variant='body' className='font-bold'>{h.estado}</Typography>
											<Typography variant='body' className='text-text-muted text-xs'>
												Por {h.quien.nombre} el {new Date(h.fechaCreacion).toLocaleDateString()}{' '}
												a las {new Date(h.fechaCreacion).toLocaleTimeString([], {
													hour: '2-digit',
													minute: '2-digit'
												})}
											</Typography>
										</View>
									</View>
								))}
							</View>
						)
						: <Typography variant='body' className='text-text-muted'>No hay historial disponible.</Typography>}
				</View>
			</ScrollView>

			{/* MODAL CALIFICAR */}
			<Popup
				isOpen={showCalificarPopup}
				title='Calificar Servicio'
				onClose={() => setShowCalificarPopup(false)}
			>
				<View className='mb-6 items-center'>
					<Typography variant='body' className='mb-3 text-text'>Puntuación</Typography>
					<View className='flex-row gap-2 mb-2'>
						{[1, 2, 3, 4, 5].map(star => (
							<TouchableOpacity
								key={star}
								onPress={() => setPuntuacion(star)}
							>
								<Typography
									variant='h1'
									className={star <= puntuacion ? 'text-yellow-500' : 'text-gray-300'}
								>
									★
								</Typography>
							</TouchableOpacity>
						))}
					</View>
					<Typography variant='h3' className='text-primary'>{getPuntuacionLabel(puntuacion)}</Typography>
				</View>
				<View className='mb-6'>
					<Typography variant='body' className='mb-2'>Tu Reseña</Typography>
					<Input
						value={detalle}
						onChangeText={setDetalle}
						placeholder='Escribe qué te pareció el servicio...'
						multiline
						className='h-24'
					/>
				</View>
				<Button onPress={handleCalificar} disabled={updating}>
					{updating ? 'Enviando...' : 'Enviar Calificación'}
				</Button>
			</Popup>

			<Popup
				isOpen={showCancelarPopup}
				title='Cancelar Pedido'
				description='¿Estás seguro que deseas cancelar este pedido? Esta acción no se puede deshacer.'
				buttons={[
					{ text: 'Mantener', onPress: () => setShowCancelarPopup(false), variant: 'secondary' },
					{ text: 'Cancelar', onPress: confirmCancelar, danger: true }
				]}
				onClose={() => setShowCancelarPopup(false)}
			/>

			<Popup
				isOpen={showAceptarPopup}
				title='Aceptar Pedido'
				description='¿Estás seguro que deseas aceptar este pedido? Deberás comenzar a trabajar en él.'
				buttons={[
					{ text: 'Cancelar', onPress: () => setShowAceptarPopup(false), variant: 'secondary' },
					{
						text: 'Aceptar',
						onPress: () =>
						{
							setShowAceptarPopup(false);
							actualizarEstadoPedido('CONFIRMADO');
						}
					}
				]}
				onClose={() => setShowAceptarPopup(false)}
			/>

			<Popup
				isOpen={showRechazarPopup}
				title='Rechazar Pedido'
				description='¿Estás seguro que deseas rechazar este pedido? Esta acción no se puede deshacer.'
				buttons={[
					{ text: 'Cancelar', onPress: () => setShowRechazarPopup(false), variant: 'secondary' },
					{
						text: 'Rechazar',
						onPress: () =>
						{
							setShowRechazarPopup(false);
							actualizarEstadoPedido('CANCELADO');
						},
						danger: true
					}
				]}
				onClose={() => setShowRechazarPopup(false)}
			/>

			<Popup
				isOpen={showEntregarPopup}
				title='Entregar Pedido'
				description='¿Terminaste el trabajo? Se enviará al cliente para que revise y confirme la entrega final.'
				buttons={[
					{ text: 'Cancelar', onPress: () => setShowEntregarPopup(false), variant: 'secondary' },
					{
						text: 'Enviar',
						onPress: () =>
						{
							setShowEntregarPopup(false);
							actualizarEstadoPedido('EN_REVISION');
						}
					}
				]}
				onClose={() => setShowEntregarPopup(false)}
			/>

			<Popup
				isOpen={showAceptarEntregaPopup}
				title='Aceptar Entrega'
				description='¿Estás conforme con la entrega? Una vez aceptada, el pedido quedará como finalizado.'
				buttons={[
					{ text: 'Cancelar', onPress: () => setShowAceptarEntregaPopup(false), variant: 'secondary' },
					{
						text: 'Aceptar',
						onPress: () =>
						{
							setShowAceptarEntregaPopup(false);
							actualizarEstadoPedido('ENTREGADO');
						}
					}
				]}
				onClose={() => setShowAceptarEntregaPopup(false)}
			/>

			<Popup
				isOpen={showSuccessPopup}
				title='¡Éxito!'
				description='El pedido ha sido actualizado correctamente.'
				buttons={[
					{
						text: 'OK',
						onPress: () =>
						{
							setShowSuccessPopup(false);
							router.replace('/mis-pedidos');
						}
					}
				]}
				onClose={() =>
				{
					setShowSuccessPopup(false);
					router.replace('/mis-pedidos');
				}}
			/>
		</SafeAreaView>
	);
}
