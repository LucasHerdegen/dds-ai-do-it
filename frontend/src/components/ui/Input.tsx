import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';
import { useInputFocus } from '../../hooks/useInputFocus';
import { cn } from './Button';

export interface InputProps extends TextInputProps
{
	label?: string;
	error?: string;
	leftIcon?: React.ReactNode;
	rightIcon?: React.ReactNode;
}

export function Input({
	label,
	error,
	leftIcon,
	rightIcon,
	className,
	onFocus,
	onBlur,
	...props
}: InputProps)
{
	const { isFocused, handleFocus, handleBlur } = useInputFocus(onFocus, onBlur);

	return (
		<View className='mb-4 w-full'>
			{label && (
				<Text className='mb-1.5 text-sm font-medium text-text'>
					{label}
				</Text>
			)}

			<View
				className={cn(
					'flex-row items-center border-2 rounded-xl bg-surface px-3 h-12 transition-colors',
					isFocused ? 'border-primary' : 'border-transparent',
					error ? 'border-red-500' : '',
					className
				)}
			>
				{leftIcon && <View className='mr-2'>{leftIcon}</View>}

				<TextInput
					className='flex-1 text-base text-text outline-none'
					style={{ outlineStyle: 'none' } as any}
					placeholderTextColor='#6B7280'
					onFocus={handleFocus}
					onBlur={handleBlur}
					{...props}
				/>

				{rightIcon && <View className='ml-2'>{rightIcon}</View>}
			</View>

			{error && (
				<Text className='mt-1 text-sm text-red-500'>
					{error}
				</Text>
			)}
		</View>
	);
}
