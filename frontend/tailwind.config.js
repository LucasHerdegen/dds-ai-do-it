/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
	presets: [require('nativewind/preset')],
	theme: {
		extend: {
			colors: {
				primary: {
					DEFAULT: '#76D743',
					dark: '#5ba934',
					light: '#91df68'
				},
				secondary: {
					DEFAULT: '#1A1A1A',
					dark: '#0f0f0f',
					light: '#333333'
				},
				background: '#FFFFFF',
				surface: '#F5F5F5',
				text: '#111827',
				textMuted: '#6B7280'
			}
		}
	},
	plugins: []
};
