import { useState } from 'react';
import { NativeSyntheticEvent, TextInputFocusEventData } from 'react-native';

export function useInputFocus(
  onFocusProp?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void,
  onBlurProp?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void
) {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
    setIsFocused(true);
    if (onFocusProp) onFocusProp(e);
  };

  const handleBlur = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
    setIsFocused(false);
    if (onBlurProp) onBlurProp(e);
  };

  return {
    isFocused,
    handleFocus,
    handleBlur,
  };
}
