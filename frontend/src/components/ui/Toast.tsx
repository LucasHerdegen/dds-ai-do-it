import React, { useEffect } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { useToastAnimation } from '../../hooks/useToastAnimation';
import { ToastMessage, useToastStore } from '../../store/useToastStore';
import { cn } from './Button';

function ToastItem({ toast }: { toast: ToastMessage; })
{
	const hideToast = useToastStore(state => state.hideToast);
	const startExitToast = useToastStore(state => state.startExitToast);
	const { opacity, translateY, exitAnimation } = useToastAnimation();

	const bgClasses = {
		success: 'bg-green-500',
		error: 'bg-red-500',
		info: 'bg-gray-800'
	};

	useEffect(() =>
	{
		if (toast.isExiting)
		{
			exitAnimation().then(() => hideToast(toast.id));
		}
	}, [toast.isExiting, toast.id, exitAnimation, hideToast]);

	return (
		<Animated.View
			style={{ opacity, transform: [{ translateY }] }}
			className={cn(
				'm-2 p-4 rounded-xl shadow-lg flex-row items-center justify-between',
				bgClasses[toast.type]
			)}
		>
			<Text className='text-white font-medium flex-1 mr-4'>{toast.message}</Text>
			<TouchableOpacity onPress={() => startExitToast(toast.id)}>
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
