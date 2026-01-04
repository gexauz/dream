import React from 'react';
import { Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';

const AnimatedText = Animated.createAnimatedComponent(Text);

const AnimatedCounter = ({ end = 0, duration = 1000, style }) => {
  const animatedValue = useSharedValue(0);

  useEffect(() => {
    animatedValue.value = withTiming(end, { duration });
  }, [end]);

  const animatedProps = useAnimatedProps(() => {
    return {
      text: Math.floor(animatedValue.value).toString(),
    };
  });

  return <AnimatedText animatedProps={animatedProps} style={style} />;
};

export default AnimatedCounter;
