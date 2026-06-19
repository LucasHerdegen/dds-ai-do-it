import React, { useState } from 'react';
import { Stack, useRouter } from 'expo-router';
import { ActivityIndicator, FlatList, Image, Pressable, ScrollView, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Pagination } from '../../src/components/ui/Pagination';
import { Typography } from '../../src/components/ui/Typography';
import { FiltersModal } from '../../src/components/ui/FiltersModal';
import { useExplorarGigs } from '../../src/hooks/gigs/useExplorarGigs';
import { Gig } from '../../src/types';

export default function ExplorarScreen()
{
	const router = useRouter();
	const [isFiltersVisible, setFiltersVisible] = useState(false);
	
	const {
		gigs,
		categorias,
		loading,
		page,
		totalPages,
		query,
		categoriaId,
		ordenarPor,
		ordenDireccion,
		precioMin,
		precioMax,
		setQuery,
		setCategoriaId,
		setOrdenarPor,
		setOrdenDireccion,
		setPrecioMin,
		setPrecioMax,
		fetchGigs
	} = useExplorarGigs();

	const renderItem = ({ item }: { item: Gig; }) => (
		<Pressable
			onPress={() =>
				router.push({ pathname: `/explorar-gig/${item.id}`, params: { gig: JSON.stringify(item) } } as any)}
			className='flex-1 max-w-[50%] p-2'
		>
			<View className='bg-surface rounded-2xl border border-border overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full'>
				{item.multimedia && item.multimedia.length > 0
					? <Image source={{ uri: item.multimedia[0] }} className='w-full h-32' resizeMode='cover' />
					: (
						<View className='w-full h-32 bg-background items-center justify-center'>
							<Typography variant='body' className='text-text-muted text-xs'>Sin imagen</Typography>
						</View>
					)}
				<View className='p-3 flex-1 flex-col justify-between'>
					<View>
						<View className='flex-row items-center mb-1'>
							<View className='bg-primary/10 w-5 h-5 rounded-full items-center justify-center mr-1'>
								<Typography variant='body' className='text-primary text-[10px] font-bold'>
									{item.vendedor.nombre.charAt(0).toUpperCase()}
								</Typography>
							</View>
							<Typography variant='body' className='text-text-muted text-xs' numberOfLines={1}>
								{item.vendedor.nombre}
							</Typography>
						</View>
						<Typography variant='h3' className='mb-1 text-sm leading-tight' numberOfLines={2}>
							{item.nombre}
						</Typography>
					</View>
					<View className='flex-row items-center justify-between mt-2 pt-2 border-t border-border/50'>
						<View className='flex-row items-center'>
							<Typography variant='body' className='text-yellow-500 text-xs font-bold mr-1'>★</Typography>
							<Typography variant='body' className='text-text-muted text-xs'>
								{item.puntajePromedio > 0 ? item.puntajePromedio.toFixed(1) : 'Nada por ahora'}
							</Typography>
						</View>
						<Typography variant='h3' className='text-primary text-sm'>
							Desde ${item.precioDesde}
						</Typography>
					</View>
				</View>
			</View>
		</Pressable>
	);

	return (
		<SafeAreaView className='flex-1 bg-background' edges={['top']}>
			<Stack.Screen options={{ headerShown: false }} />

			<View className='px-4 py-3 bg-surface border-b border-border z-10 shadow-sm'>
				<View className='flex-row items-center gap-2'>
					<TextInput
						className='flex-1 bg-background border border-border rounded-xl px-4 py-3 text-text font-body'
						placeholder='¿Qué servicio estás buscando?'
						placeholderTextColor='#9CA3AF'
						value={query}
						onChangeText={setQuery}
					/>
					<TouchableOpacity 
						onPress={() => setFiltersVisible(true)}
						className='bg-background border border-border rounded-xl p-3'
					>
						<Ionicons name="options-outline" size={24} color="#0F172A" />
					</TouchableOpacity>
				</View>

				<ScrollView
					horizontal
					showsHorizontalScrollIndicator={false}
					className='mt-3 -mx-4 px-4'
					contentContainerStyle={{ paddingRight: 32 }}
				>
					<View className='flex-row gap-2'>
						<TouchableOpacity
							onPress={() => setCategoriaId('')}
							className={`px-4 py-1.5 rounded-full border ${
								!categoriaId ? 'bg-primary border-primary' : 'bg-background border-border'
							}`}
						>
							<Typography
								variant='body'
								className={!categoriaId ? 'text-white font-bold text-sm' : 'text-text-muted text-sm'}
							>
								Todos
							</Typography>
						</TouchableOpacity>

						{categorias.map(cat => (
							<TouchableOpacity
								key={cat.id}
								onPress={() => setCategoriaId(cat.id)}
								className={`px-4 py-1.5 rounded-full border ${
									categoriaId === cat.id ? 'bg-primary border-primary' : 'bg-background border-border'
								}`}
							>
								<Typography
									variant='body'
									className={categoriaId === cat.id
										? 'text-white font-bold text-sm'
										: 'text-text-muted text-sm'}
								>
									{cat.nombre}
								</Typography>
							</TouchableOpacity>
						))}
					</View>
				</ScrollView>
			</View>

			{loading && gigs.length === 0
				? (
					<View className='flex-1 justify-center items-center'>
						<ActivityIndicator size='large' color='#10B981' />
					</View>
				)
				: (
					<View className='flex-1'>
						<FlatList
							data={gigs}
							keyExtractor={item => item.id}
							renderItem={renderItem}
							numColumns={2}
							contentContainerStyle={{ padding: 8 }}
							columnWrapperStyle={{ justifyContent: 'space-between' }}
							ListEmptyComponent={!loading
								? (
									<View className='flex-1 justify-center items-center py-20 px-6'>
										<Typography variant='h3' className='text-text-muted text-center mb-2'>
											No se encontraron resultados
										</Typography>
										<Typography variant='body' className='text-text-muted text-center'>
											Probá cambiando los filtros o buscando con otras palabras.
										</Typography>
									</View>
								)
								: null}
						/>
						<Pagination page={page} totalPages={totalPages} onPageChange={fetchGigs} />
					</View>
				)}

			<FiltersModal
				visible={isFiltersVisible}
				onClose={() => setFiltersVisible(false)}
				currentOrdenarPor={ordenarPor}
				currentOrdenDireccion={ordenDireccion}
				currentPrecioMin={precioMin}
				currentPrecioMax={precioMax}
				onApply={(filters) => {
					setOrdenarPor(filters.ordenarPor);
					setOrdenDireccion(filters.ordenDireccion);
					setPrecioMin(filters.precioMin);
					setPrecioMax(filters.precioMax);
					setFiltersVisible(false);
				}}
			/>
		</SafeAreaView>
	);
}
