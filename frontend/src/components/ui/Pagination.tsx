import { View } from 'react-native';
import { Button } from './Button';
import { Typography } from './Typography';

export interface PaginationProps
{
	page: number;
	totalPages: number;
	onPageChange: (newPage: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps)
{
	if (totalPages <= 1) return null;

	return (
		<View className='flex-row items-center justify-between px-6 py-4 border-t border-surface bg-background'>
			<Button
				variant='outline'
				size='sm'
				onPress={() => onPageChange(page - 1)}
				disabled={page <= 1}
			>
				Anterior
			</Button>
			<Typography variant='body' className='text-text-muted text-sm font-medium'>
				Página {page} de {totalPages}
			</Typography>
			<Button
				variant='outline'
				size='sm'
				onPress={() => onPageChange(page + 1)}
				disabled={page >= totalPages}
			>
				Siguiente
			</Button>
		</View>
	);
}
