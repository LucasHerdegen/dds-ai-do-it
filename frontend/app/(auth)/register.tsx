import { Link } from 'expo-router';
import { Controller } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button } from '../../src/components/ui/Button';
import { Input } from '../../src/components/ui/Input';
import { Typography } from '../../src/components/ui/Typography';
import { useRegister } from '../../src/hooks/useRegister';

export default function RegisterScreen()
{
	const { control, handleSubmit, isLoading } = useRegister();

	return (
		<KeyboardAvoidingView
			style={styles.container}
			className='bg-background'
			behavior={Platform.OS === 'ios' ? 'padding' : undefined}
		>
			<ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
				<View style={styles.content}>
					<View className='bg-surface rounded-2xl p-6 shadow-xl shadow-black/10 mx-4 max-w-md w-full self-center'>
						<Typography variant='h2' className='mb-2 text-center text-text'>
							Crear Cuenta
						</Typography>
						<Typography variant='body' className='mb-8 text-center text-text-muted'>
							Sumate a la plataforma
						</Typography>

						<Controller
							control={control}
							name='rol'
							render={({ field: { onChange, value } }) => (
								<View className='flex-row justify-center gap-8 mb-8'>
									<TouchableOpacity
										onPress={() => onChange('cliente')}
										className='flex-row items-center gap-3'
									>
										<View className='w-6 h-6 rounded-full border-2 border-primary items-center justify-center'>
											{value === 'cliente' && <View className='w-3 h-3 rounded-full bg-primary' />}
										</View>
										<Typography
											variant='body'
											className={value === 'cliente' ? 'text-text font-bold' : 'text-text-muted'}
										>
											Quiero contratar
										</Typography>
									</TouchableOpacity>

									<TouchableOpacity
										onPress={() => onChange('freelancer')}
										className='flex-row items-center gap-3'
									>
										<View className='w-6 h-6 rounded-full border-2 border-primary items-center justify-center'>
											{value === 'freelancer' && <View className='w-3 h-3 rounded-full bg-primary' />}
										</View>
										<Typography
											variant='body'
											className={value === 'freelancer' ? 'text-text font-bold' : 'text-text-muted'}
										>
											Quiero trabajar
										</Typography>
									</TouchableOpacity>
								</View>
							)}
						/>

						<Controller
							control={control}
							name='nombre'
							render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
								<Input
									label='Nombre'
									placeholder='Tu nombre'
									value={value}
									onBlur={onBlur}
									onChangeText={onChange}
									autoCapitalize='words'
									error={error?.message}
								/>
							)}
						/>

						<Controller
							control={control}
							name='apellido'
							render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
								<Input
									label='Apellido'
									placeholder='Tu apellido'
									value={value}
									onBlur={onBlur}
									onChangeText={onChange}
									autoCapitalize='words'
									error={error?.message}
								/>
							)}
						/>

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
									placeholder='Mínimo 8 caracteres'
									value={value}
									onBlur={onBlur}
									onChangeText={onChange}
									secureTextEntry
									error={error?.message}
								/>
							)}
						/>

						<Button
							onPress={handleSubmit}
							isLoading={isLoading}
							className='mt-6'
						>
							Registrarme
						</Button>

						<View style={styles.footer}>
							<Typography variant='body' className='text-text-muted'>
								¿Ya tenés cuenta?{' '}
							</Typography>
							<Link href={'/(auth)/login' as any} asChild>
								<TouchableOpacity>
									<Typography variant='body' className='text-primary font-bold'>
										Iniciá Sesión
									</Typography>
								</TouchableOpacity>
							</Link>
						</View>
					</View>
				</View>
			</ScrollView>
		</KeyboardAvoidingView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1
	},
	scrollContent: {
		flexGrow: 1,
		justifyContent: 'center',
		paddingVertical: 32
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
