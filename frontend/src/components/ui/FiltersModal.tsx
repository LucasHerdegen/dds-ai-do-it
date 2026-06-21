import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, TextInput, View } from 'react-native';
import { Button } from './Button';
import { Typography } from './Typography';

interface FiltersModalProps
{
	visible: boolean;
	onClose: () => void;

	currentOrdenarPor: 'precio' | 'fechaPublicacion' | 'puntaje' | undefined;
	currentOrdenDireccion: 'asc' | 'desc';
	currentPrecioMin: number | undefined;
	currentPrecioMax: number | undefined;

	onApply: (filters: {
		ordenarPor: 'precio' | 'fechaPublicacion' | 'puntaje' | undefined;
		ordenDireccion: 'asc' | 'desc';
		precioMin: number | undefined;
		precioMax: number | undefined;
	}) => void;
}

const SortOption = ({
	label,
	field,
	direction,
	ordenarPor,
	ordenDireccion,
	onSelect
}: {
	label: string;
	field: 'precio' | 'fechaPublicacion' | 'puntaje' | undefined;
	direction: 'asc' | 'desc';
	ordenarPor: 'precio' | 'fechaPublicacion' | 'puntaje' | undefined;
	ordenDireccion: 'asc' | 'desc';
	onSelect: (field: 'precio' | 'fechaPublicacion' | 'puntaje' | undefined, direction: 'asc' | 'desc') => void;
}) =>
{
	const isSelected = ordenarPor === field && ordenDireccion === direction;
	return (
		<Pressable
			onPress={() => onSelect(field, direction)}
			className={`py-3 px-4 rounded-xl border mb-2 flex-row justify-between items-center ${
				isSelected ? 'border-primary bg-primary/10' : 'border-border bg-surface'
			}`}
		>
			<Typography variant='body' className={isSelected ? 'text-primary font-bold' : 'text-text'}>{label}</Typography>
			{isSelected && <Ionicons name='checkmark-circle' size={20} color='#76D743' />}
		</Pressable>
	);
};

export function FiltersModal({
	visible,
	onClose,
	currentOrdenarPor,
	currentOrdenDireccion,
	currentPrecioMin,
	currentPrecioMax,
	onApply
}: FiltersModalProps)
{
	const [ordenarPor, setOrdenarPor] = useState(currentOrdenarPor);
	const [ordenDireccion, setOrdenDireccion] = useState(currentOrdenDireccion);

	const [minPrice, setMinPrice] = useState(currentPrecioMin ? String(currentPrecioMin) : '');
	const [maxPrice, setMaxPrice] = useState(currentPrecioMax ? String(currentPrecioMax) : '');

	// Reset local state when opened
	useEffect(() =>
	{
		if (visible)
		{
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setOrdenarPor(currentOrdenarPor);
			setOrdenDireccion(currentOrdenDireccion);
			setMinPrice(currentPrecioMin ? String(currentPrecioMin) : '');
			setMaxPrice(currentPrecioMax ? String(currentPrecioMax) : '');
		}
	}, [visible, currentOrdenarPor, currentOrdenDireccion, currentPrecioMin, currentPrecioMax]);

	const handleApply = () =>
	{
		const parsedMin = minPrice ? parseFloat(minPrice) : undefined;
		const parsedMax = maxPrice ? parseFloat(maxPrice) : undefined;

		onApply({
			ordenarPor,
			ordenDireccion,
			precioMin: parsedMin && !isNaN(parsedMin) ? parsedMin : undefined,
			precioMax: parsedMax && !isNaN(parsedMax) ? parsedMax : undefined
		});
	};

	const handleSelectSort = (field: 'precio' | 'fechaPublicacion' | 'puntaje' | undefined, direction: 'asc' | 'desc') =>
	{
		setOrdenarPor(field);
		setOrdenDireccion(direction);
	};

	return (
		<Modal
			visible={visible}
			animationType='slide'
			transparent={true}
			onRequestClose={onClose}
		>
			<View className='flex-1 bg-black/50 justify-end'>
				<View className='bg-background rounded-t-3xl h-[80%] pt-2'>
					{/* Drag Handle */}
					<View className='items-center mb-2'>
						<View className='w-12 h-1.5 bg-border rounded-full' />
					</View>

					<View className='flex-row items-center justify-between px-6 pb-4 border-b border-border'>
						<Typography variant='h2'>Filtros</Typography>
						<View className='flex-row items-center'>
							<Pressable
								onPress={() =>
								{
									setOrdenarPor(undefined);
									setOrdenDireccion('desc');
									setMinPrice('');
									setMaxPrice('');
								}}
								className='mr-4'
							>
								<Typography variant='body' className='text-primary font-bold text-sm'>Limpiar</Typography>
							</Pressable>
							<Pressable onPress={onClose} className='p-2 -mr-2'>
								<Ionicons name='close' size={24} color='#0F172A' />
							</Pressable>
						</View>
					</View>

					<ScrollView className='flex-1 px-6 pt-4'>
						<Typography variant='h3' className='mb-4 text-text-muted'>Rango de Precios</Typography>

						<View className='flex-row items-center justify-between mb-8'>
							<View className='flex-1'>
								<Typography variant='body' className='text-xs text-text-muted mb-1 ml-1'>
									Mínimo ($)
								</Typography>
								<TextInput
									className='bg-surface border border-border rounded-xl px-4 py-3 text-text text-base'
									keyboardType='numeric'
									placeholder='Ej: 50'
									value={minPrice}
									onChangeText={setMinPrice}
								/>
							</View>
							<View className='w-4 h-[1px] bg-border mx-4 mt-6' />
							<View className='flex-1'>
								<Typography variant='body' className='text-xs text-text-muted mb-1 ml-1'>
									Máximo ($)
								</Typography>
								<TextInput
									className='bg-surface border border-border rounded-xl px-4 py-3 text-text text-base'
									keyboardType='numeric'
									placeholder='Ej: 500'
									value={maxPrice}
									onChangeText={setMaxPrice}
								/>
							</View>
						</View>

						<Typography variant='h3' className='mb-4 text-text-muted'>Ordenar Por</Typography>

						<SortOption
							label='Más Recientes'
							field='fechaPublicacion'
							direction='desc'
							ordenarPor={ordenarPor}
							ordenDireccion={ordenDireccion}
							onSelect={handleSelectSort}
						/>
						<SortOption
							label='Más Antiguos'
							field='fechaPublicacion'
							direction='asc'
							ordenarPor={ordenarPor}
							ordenDireccion={ordenDireccion}
							onSelect={handleSelectSort}
						/>
						<SortOption
							label='Precio: Menor a Mayor'
							field='precio'
							direction='asc'
							ordenarPor={ordenarPor}
							ordenDireccion={ordenDireccion}
							onSelect={handleSelectSort}
						/>
						<SortOption
							label='Precio: Mayor a Menor'
							field='precio'
							direction='desc'
							ordenarPor={ordenarPor}
							ordenDireccion={ordenDireccion}
							onSelect={handleSelectSort}
						/>
						<SortOption
							label='Relevancia'
							field={undefined}
							direction='desc'
							ordenarPor={ordenarPor}
							ordenDireccion={ordenDireccion}
							onSelect={handleSelectSort}
						/>

						<View className='h-20' />
					</ScrollView>

					<View className='p-6 border-t border-border bg-background'>
						<Button onPress={handleApply} className='w-full'>
							Aplicar Filtros
						</Button>
					</View>
				</View>
			</View>
		</Modal>
	);
}
