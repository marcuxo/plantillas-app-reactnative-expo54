import Animated from 'react-native-reanimated';

export function HelloWave() {
  return (
    <Animated.Text
      style={{
        fontSize: 28,
        lineHeight: 32,
        marginTop: -6,
        animationName: {
          '50%': { transform: [{ rotate: '50deg' }] },
        },
        animationIterationCount: 100,
        animationDuration: '3s',
        animationTimingFunction: 'ease-in-out',
      }}>
    🪅
    </Animated.Text>
  );
}
