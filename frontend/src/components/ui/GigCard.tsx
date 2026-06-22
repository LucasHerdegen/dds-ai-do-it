import { Image, Pressable, View } from 'react-native';
import { Typography } from './Typography';
import { Gig } from '../../types';
import { Ionicons } from '@expo/vector-icons';
import { useToggleFavorito } from '../../hooks/favoritos/useToggleFavorito';

interface GigCardProps
{
	item: Gig;
	onPress: () => void;
}

export const GigCard = ({ item, onPress }: GigCardProps) =>
{
	const { isFavorite, toggleFavorito, isLoading } = useToggleFavorito(item.id);

	return (
		<Pressable
			onPress={onPress}
			className='flex-1 max-w-[50%] p-2'
		>
			<View className='bg-surface rounded-2xl border border-border overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full relative'>
				{item.multimedia && item.multimedia.length > 0
					? <Image source={{ uri: item.multimedia[0] }} className='w-full h-32' resizeMode='cover' />
					: (
						<View className='w-full h-32 bg-background items-center justify-center'>
							<Typography variant='body' className='text-text-muted text-xs'>Sin imagen</Typography>
						</View>
					)}
				
				<Pressable 
					onPress={toggleFavorito}
					disabled={isLoading}
					className='absolute top-2 right-2 bg-black/30 rounded-full p-1.5'
				>
					<Ionicons 
						name={isFavorite ? "heart" : "heart-outline"} 
						size={20} 
						color={isFavorite ? "#EF4444" : "#FFFFFF"} 
					/>
				</Pressable>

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
								{item.puntajePromedio > 0 ? item.puntajePromedio.toFixed(1) : 'Nuevo'}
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
};
