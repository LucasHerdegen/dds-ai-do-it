import { StorageService } from '../services/StorageService';
import { useAuthStore } from '../store/useAuthStore';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';

interface RequestOptions extends RequestInit
{
	data?: any;
}

export const apiClient = async <T = any>(endpoint: string, options: RequestOptions = {}): Promise<T> =>
{
	const token = await StorageService.getItemAsync('jwt_token');

	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
		...(options.headers as Record<string, string> || {})
	};

	if (token)
	{
		headers['Authorization'] = `Bearer ${token}`;
	}

	const url = `${API_BASE_URL}${endpoint}`;

	const fetchOptions: RequestInit = {
		...options,
		headers
	};

	if (options.data)
	{
		fetchOptions.body = JSON.stringify(options.data);
	}

	try
	{
		const response = await fetch(url, fetchOptions);

		if (response.status === 401)
		{
			await StorageService.deleteItemAsync('jwt_token');
			useAuthStore.getState().logout();
		}

		let responseData;
		const contentType = response.headers.get('content-type');
		if (contentType && contentType.includes('application/json'))
		{
			responseData = await response.json();
		} else
		{
			responseData = await response.text();
		}

		if (!response.ok)
		{
			const errorMessage = responseData?.error || responseData?.message || 'Error en la petición HTTP';
			throw new Error(errorMessage);
		}

		return responseData as T;
	} catch (error)
	{
		console.warn(`[API Error] ${options.method || 'GET'} ${url}:`, error.message || error);
		throw error;
	}
};
