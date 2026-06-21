import { useCallback, useEffect, useState } from 'react';
import { Animated } from 'react-native';

export function useToastAnimation()
{
	const [opacity] = useState(() => new Animated.Value(0));
	const [translateY] = useState(() => new Animated.Value(-20));

	useEffect(() =>
	{
		Animated.parallel([
			Animated.timing(opacity, {
				toValue: 1,
				duration: 300,
				useNativeDriver: true
			}),
			Animated.spring(translateY, {
				toValue: 0,
				friction: 5,
				useNativeDriver: true
			})
		]).start();
	}, [opacity, translateY]);

	const exitAnimation = useCallback(() =>
	{
		return new Promise<void>(resolve =>
		{
			Animated.parallel([
				Animated.timing(opacity, {
					toValue: 0,
					duration: 200,
					useNativeDriver: true
				}),
				Animated.timing(translateY, {
					toValue: -20,
					duration: 200,
					useNativeDriver: true
				})
			]).start(() => resolve());
		});
	}, [opacity, translateY]);

	return { opacity, translateY, exitAnimation };
}
