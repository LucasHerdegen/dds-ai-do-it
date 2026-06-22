import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import { ActivityIndicator, FlatList, RefreshControl, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pagination } from '../../src/components/ui/Pagination';
import { GigCard } from '../../src/components/ui/GigCard';
import { Typography } from '../../src/components/ui/Typography';
import { useColorScheme } from '../../src/components/useColorScheme';
import Colors from '../../src/constants/Colors';
import { useFavoritos } from '../../src/hooks/favoritos/useFavoritos';

export default function FavoritosScreen()
{
	const {
		favoritos,
		loading,
		refreshing,
		page,
		totalPages,
		fetchFavoritos,
		handleRefresh,
		handleVerGig
	} = useFavoritos();
	const colorScheme = useColorScheme();

	return (
		<SafeAreaView className='flex-1 bg-background' edges={['top']}>
			<Stack.Screen options={{ headerShown: false }} />

			<View className='px-4 py-4 bg-surface border-b border-border shadow-sm'>
				<Typography variant='h2' className='text-text'>Favoritos</Typography>
			</View>

			{loading && favoritos.length === 0
				? (
					<View className='flex-1 justify-center items-center'>
						<ActivityIndicator size='large' color={Colors[colorScheme].tint} />
					</View>
				)
				: (
					<View className='flex-1'>
						<FlatList
							data={favoritos}
							keyExtractor={item => item.id}
							renderItem={({ item }) => <GigCard item={item} onPress={() => handleVerGig(item)} />}
							numColumns={2}
							contentContainerStyle={{ padding: 8, flexGrow: 1 }}
							columnWrapperStyle={{ justifyContent: 'space-between' }}
							refreshControl={
								<RefreshControl
									refreshing={refreshing}
									onRefresh={handleRefresh}
									tintColor={Colors[colorScheme].tint}
								/>
							}
							ListEmptyComponent={!loading
								? (
									<View className='flex-1 justify-center items-center py-20 px-6'>
										<Ionicons name='heart-dislike-outline' size={64} color='#9CA3AF' className='mb-4' />
										<Typography variant='h3' className='text-text-muted text-center mb-2'>
											Aún no tienes favoritos
										</Typography>
										<Typography variant='body' className='text-text-muted text-center'>
											Explora servicios y guarda los que más te gusten para verlos aquí.
										</Typography>
									</View>
								)
								: null}
						/>
						<Pagination page={page} totalPages={totalPages} onPageChange={fetchFavoritos} />
					</View>
				)}
		</SafeAreaView>
	);
}
