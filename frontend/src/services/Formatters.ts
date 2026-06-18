export const Formatters = {
	currency: (amount: number, currency: string = 'USD') =>
	{
		return new Intl.NumberFormat('es-AR', {
			style: 'currency',
			currency,
			minimumFractionDigits: 0,
			maximumFractionDigits: 2
		}).format(amount);
	},

	date: (dateString: string) =>
	{
		const date = new Date(dateString);
		return new Intl.DateTimeFormat('es-AR', {
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		}).format(date);
	},

	relativeTime: (dateString: string) =>
	{
		const date = new Date(dateString);
		const now = new Date();
		const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

		if (diffInSeconds < 60) return 'Hace un momento';
		if (diffInSeconds < 3600) return `Hace ${Math.floor(diffInSeconds / 60)} min`;
		if (diffInSeconds < 86400) return `Hace ${Math.floor(diffInSeconds / 3600)} horas`;
		return Formatters.date(dateString);
	}
};
