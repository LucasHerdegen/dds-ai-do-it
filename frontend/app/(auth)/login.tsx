import { Link } from 'expo-router';
import { Controller } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button } from '../../src/components/ui/Button';
import { Input } from '../../src/components/ui/Input';
import { Typography } from '../../src/components/ui/Typography';
import { useLogin } from '../../src/hooks/useLogin';

export default function LoginScreen()
{
	const { control, handleSubmit, isLoading, errorMsg } = useLogin();

	return (
		<KeyboardAvoidingView
			style={styles.container}
			className='bg-background'
			behavior={Platform.OS === 'ios' ? 'padding' : undefined}
		>
			<View style={styles.content}>
				<View className='bg-surface rounded-2xl p-6 shadow-xl shadow-black/10 mx-4 max-w-md w-full self-center'>
					<Typography variant='h2' className='mb-2 text-center text-text'>
						Bienvenido
					</Typography>
					<Typography variant='body' className='mb-8 text-center text-text-muted'>
						Ingresá tus credenciales para continuar
					</Typography>

					<Controller
						control={control}
						name='email'
						render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
							<Input
								label='Email'
								placeholder='tu@email.com'
								value={value}
								onBlur={onBlur}
								onChangeText={onChange}
								keyboardType='email-address'
								autoCapitalize='none'
								error={error?.message}
							/>
						)}
					/>

					<Controller
						control={control}
						name='password'
						render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
							<Input
								label='Contraseña'
								placeholder='••••••••'
								value={value}
								onBlur={onBlur}
								onChangeText={onChange}
								secureTextEntry
								error={error?.message}
							/>
						)}
					/>

					{errorMsg && (
						<Typography variant='body' className='text-red-500 mt-4 text-center font-bold'>
							{errorMsg}
						</Typography>
					)}

					<Button
						onPress={handleSubmit}
						isLoading={isLoading}
						className='mt-6'
					>
						Iniciar Sesión
					</Button>

					<View style={styles.footer}>
						<Typography variant='body' className='text-text-muted'>
							¿No tenés cuenta?{' '}
						</Typography>
						<Link href={'/(auth)/register' as any} asChild>
							<TouchableOpacity>
								<Typography variant='body' className='text-primary font-bold'>
									Registrate acá
								</Typography>
							</TouchableOpacity>
						</Link>
					</View>
				</View>
			</View>
		</KeyboardAvoidingView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1
	},
	content: {
		flex: 1,
		justifyContent: 'center'
	},
	footer: {
		flexDirection: 'row',
		justifyContent: 'center',
		marginTop: 24
	}
});
