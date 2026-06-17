export class InvalidCredentialsError extends Error
{
	constructor()
	{
		super('Email o contraseña incorrectos');
		this.name = 'InvalidCredentialsError';
	}
}

export class UserAlreadyExistsError extends Error
{
	constructor(email: string)
	{
		super(`El usuario con el email ${email} ya existe`);
		this.name = 'UserAlreadyExistsError';
	}
}
