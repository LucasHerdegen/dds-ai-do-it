import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import { ActivityIndicator, FlatList, ScrollView, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FiltersModal } from '../../src/components/ui/FiltersModal';
import { Pagination } from '../../src/components/ui/Pagination';
import { Typography } from '../../src/components/ui/Typography';
import { GigCard } from '../../src/components/ui/GigCard';
import { useExplorarGigs } from '../../src/hooks/gigs/useExplorarGigs';

export default function ExplorarScreen()
{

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
		isFiltersVisible,
		setFiltersVisible,
		setQuery,
		setCategoriaId,
		fetchGigs,
		handleVerGig,
		handleApplyFilters
	} = useExplorarGigs();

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
						<Ionicons name='options-outline' size={24} color='#0F172A' />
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
							renderItem={({ item }) => <GigCard item={item} onPress={() => handleVerGig(item)} />}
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
				onApply={handleApplyFilters}
			/>
		</SafeAreaView>
	);
}
