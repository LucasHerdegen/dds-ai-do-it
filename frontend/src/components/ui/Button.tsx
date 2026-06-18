import { clsx } from 'clsx';
import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[])
{
	return twMerge(clsx(inputs));
}

export interface ButtonProps extends TouchableOpacityProps
{
	variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
	size?: 'sm' | 'md' | 'lg';
	isLoading?: boolean;
	children: React.ReactNode;
}

export function Button({
	variant = 'primary',
	size = 'md',
	isLoading = false,
	children,
	className,
	disabled,
	...props
}: ButtonProps)
{
	const baseClasses = 'flex-row items-center justify-center rounded-xl active:opacity-80 transition-opacity';

	const variantClasses = {
		primary: 'bg-primary',
		secondary: 'bg-secondary',
		outline: 'border-2 border-primary bg-transparent',
		ghost: 'bg-transparent'
	};

	const sizeClasses = {
		sm: 'py-2 px-4',
		md: 'py-3 px-6',
		lg: 'py-4 px-8'
	};

	const textVariantClasses = {
		primary: 'text-background font-bold',
		secondary: 'text-background font-bold',
		outline: 'text-primary font-bold',
		ghost: 'text-primary font-bold'
	};

	const textSizeClasses = {
		sm: 'text-sm',
		md: 'text-base',
		lg: 'text-lg'
	};

	return (
		<TouchableOpacity
			className={cn(
				baseClasses,
				variantClasses[variant],
				sizeClasses[size],
				(disabled || isLoading) && 'opacity-50',
				className
			)}
			disabled={disabled || isLoading}
			{...props}
		>
			{isLoading
				? (
					<ActivityIndicator
						color={variant === 'outline' || variant === 'ghost' ? '#76D743' : '#FFFFFF'}
						className='mr-2'
					/>
				)
				: null}

			{typeof children === 'string'
				? (
					<Text className={cn(textVariantClasses[variant], textSizeClasses[size])}>
						{children}
					</Text>
				)
				: children}
		</TouchableOpacity>
	);
}
