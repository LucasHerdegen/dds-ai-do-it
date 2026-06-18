import { create } from 'zustand';
import { Usuario } from '../types';

interface AuthState
{
	token: string | null;
	user: Usuario | null;
	isAuthenticated: boolean;
	login: (token: string, user: Usuario) => void;
	logout: () => void;
}

export const useAuthStore = create<AuthState>(set => ({
	token: null,
	user: null,
	isAuthenticated: false,
	login: (token, user) => set({ token, user, isAuthenticated: true }),
	logout: () => set({ token: null, user: null, isAuthenticated: false })
}));
