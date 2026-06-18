import React from 'react';
import { Text, TextProps } from 'react-native';
import { cn } from './Button';

export interface TypographyProps extends TextProps
{
	variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption';
	color?: 'default' | 'muted' | 'primary' | 'error';
	align?: 'left' | 'center' | 'right';
	weight?: 'normal' | 'medium' | 'bold';
	children: React.ReactNode;
}

export function Typography({
	variant = 'body',
	color = 'default',
	align = 'left',
	weight,
	className,
	children,
	...props
}: TypographyProps)
{
	const variantClasses = {
		h1: 'text-3xl font-bold',
		h2: 'text-2xl font-bold',
		h3: 'text-xl font-semibold',
		body: 'text-base',
		caption: 'text-sm'
	};

	const colorClasses = {
		default: 'text-text',
		muted: 'text-textMuted',
		primary: 'text-primary',
		error: 'text-red-500'
	};

	const alignClasses = {
		left: 'text-left',
		center: 'text-center',
		right: 'text-right'
	};

	const weightClasses = {
		normal: 'font-normal',
		medium: 'font-medium',
		bold: 'font-bold'
	};

	return (
		<Text
			className={cn(
				variantClasses[variant],
				colorClasses[color],
				alignClasses[align],
				weight ? weightClasses[weight] : '',
				className
			)}
			{...props}
		>
			{children}
		</Text>
	);
}
