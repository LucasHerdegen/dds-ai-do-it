import React from 'react';
import { View, ViewProps } from 'react-native';
import { cn } from './Button';

export interface CardProps extends ViewProps
{
	children: React.ReactNode;
}

export function Card({ children, className, ...props }: CardProps)
{
	return (
		<View
			className={cn(
				'bg-background rounded-2xl p-4 shadow-sm border border-gray-100',
				className
			)}
			{...props}
		>
			{children}
		</View>
	);
}
