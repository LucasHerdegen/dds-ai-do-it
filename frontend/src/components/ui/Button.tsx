import { clsx } from 'clsx';
import React from 'react';
import { ActivityIndicator, Text, Pressable, PressableProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[])
{
	return twMerge(clsx(inputs));
}

export interface ButtonProps extends PressableProps
{
	variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
	size?: 'sm' | 'md' | 'lg';
	isLoading?: boolean;
	children: React.ReactNode;
	className?: string;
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
	const baseClasses = 'flex-row items-center justify-center rounded-xl transition-all duration-200';

	const variantClasses = {
		primary: 'bg-primary border border-primary active:bg-[#5ea835] active:border-[#5ea835]',
		secondary: 'bg-secondary border border-secondary active:bg-slate-700 active:border-slate-700',
		outline: 'border-2 border-primary bg-transparent active:bg-primary/10',
		ghost: 'bg-transparent active:bg-slate-800/50'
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
		<Pressable
			className={cn(
				baseClasses,
				variantClasses[variant],
				sizeClasses[size],
				'active:scale-[0.98]', // slight scale down effect
				(disabled || isLoading) && 'opacity-50',
				className
			)}
			disabled={disabled || isLoading}
			{...props}
		>
			{isLoading
				? (
					<ActivityIndicator
						color={variant === 'outline' || variant === 'ghost' ? '#76D743' : '#0F172A'}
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
		</Pressable>
	);
}
