import {
  Easing,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

export const fadeIn = (duration = 300, delay = 0) =>
  withDelay(delay, withTiming(1, {duration, easing: Easing.out(Easing.ease)}));

export const fadeOut = (duration = 300) =>
  withTiming(0, {duration, easing: Easing.in(Easing.ease)});

export const springBounce = (toValue: number) =>
  withSpring(toValue, {
    damping: 6,
    stiffness: 200,
    mass: 0.5,
  });

export const slideIn = (duration = 400) =>
  withTiming(0, {
    duration,
    easing: Easing.out(Easing.back(1.5)),
  });

export const slideOut = (toValue: number, duration = 300) =>
  withTiming(toValue, {
    duration,
    easing: Easing.in(Easing.cubic),
  });

export const pulse = (amount = 1.08) =>
  withRepeat(
    withSequence(
      withTiming(amount, {duration: 600, easing: Easing.inOut(Easing.ease)}),
      withTiming(1, {duration: 600, easing: Easing.inOut(Easing.ease)}),
    ),
    -1,
  );

export const shake = (intensity = 10) =>
  withSequence(
    withTiming(-intensity, {duration: 60}),
    withRepeat(withTiming(intensity, {duration: 100}), 5, true),
    withTiming(0, {duration: 60}),
  );
