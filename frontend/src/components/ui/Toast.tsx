import React from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { ToastMessage, useToastStore } from '../../store/useToastStore';
import { cn } from './Button';
import { useToastAnimation } from '../../hooks/useToastAnimation';

function ToastItem({ toast }: { toast: ToastMessage; })
{
	const hideToast = useToastStore(state => state.hideToast);
	const { opacity, translateY } = useToastAnimation();

	const bgClasses = {
		success: 'bg-green-500',
		error: 'bg-red-500',
		info: 'bg-gray-800'
	};

	return (
		<Animated.View
			style={{ opacity, transform: [{ translateY }] }}
			className={cn(
				'm-2 p-4 rounded-xl shadow-lg flex-row items-center justify-between',
				bgClasses[toast.type]
			)}
		>
			<Text className='text-white font-medium flex-1 mr-4'>{toast.message}</Text>
			<TouchableOpacity onPress={() => hideToast(toast.id)}>
				<Text className='text-white font-bold text-lg leading-none'>×</Text>
			</TouchableOpacity>
		</Animated.View>
	);
}

export function ToastProvider()
{
	const toasts = useToastStore(state => state.toasts);

	if (toasts.length === 0) return null;

	return (
		<View className='absolute top-12 left-0 right-0 z-50 px-4 pointer-events-none'>
			<View className='pointer-events-auto'>
				{toasts.map(toast => <ToastItem key={toast.id} toast={toast} />)}
			</View>
		</View>
	);
}
