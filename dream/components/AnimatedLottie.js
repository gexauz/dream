import React, { useRef, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';

const AnimatedLottie = ({
  sourceJson,
  width = 100,
  height = 100,
  loop = true,
  autoPlay = true,
  style,
}) => {
  const animationRef = useRef(null);

  if (!sourceJson) {
    console.warn('AnimatedLottie ERROR: Lottie "source" is undefined');
  }

  useEffect(() => {
    if (autoPlay) {
      animationRef.current?.play();
    }
    return () => {
      animationRef.current?.reset();
    };
  }, []);

  return (
    <View
      style={[
        styles.container,
        { width, height },
        style // allow parent to override size as well
      ]}
    >
      {sourceJson && (
        <LottieView
          ref={animationRef}
          source={sourceJson}
          autoPlay={autoPlay}
          loop={loop}
          style={{ width: '100%', height: '100%' }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AnimatedLottie;
