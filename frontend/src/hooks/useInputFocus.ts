import { useState } from 'react';

export function useInputFocus(
	onFocusProp?: (e: any) => void,
	onBlurProp?: (e: any) => void
)
{
	const [isFocused, setIsFocused] = useState(false);

	const handleFocus = (e: any) =>
	{
		setIsFocused(true);
		if (onFocusProp) onFocusProp(e);
	};

	const handleBlur = (e: any) =>
	{
		setIsFocused(false);
		if (onBlurProp) onBlurProp(e);
	};

	return {
		isFocused,
		handleFocus,
		handleBlur
	};
}
