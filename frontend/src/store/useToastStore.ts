import { create } from 'zustand';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage
{
	id: string;
	type: ToastType;
	message: string;
	isExiting?: boolean;
}

interface ToastState
{
	toasts: ToastMessage[];
	showToast: (message: string, type?: ToastType) => void;
	startExitToast: (id: string) => void;
	hideToast: (id: string) => void;
}

export const useToastStore = create<ToastState>(set => ({
	toasts: [],
	showToast: (message, type = 'info') =>
	{
		const id = Math.random().toString(36).substring(2, 9);
		set(state => ({
			toasts: [...state.toasts, { id, message, type }]
		}));

		setTimeout(() =>
		{
			set(state => ({
				toasts: state.toasts.map(t => t.id === id ? { ...t, isExiting: true } : t)
			}));
		}, 3000);
	},
	startExitToast: id =>
		set(state => ({
			toasts: state.toasts.map(t => t.id === id ? { ...t, isExiting: true } : t)
		})),
	hideToast: id =>
		set(state => ({
			toasts: state.toasts.filter(t => t.id !== id)
		}))
}));
