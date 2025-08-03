import { View, StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const AuthBackground = ({ children }) => {
  return (
    <View style={styles.container}>
      {/* Top left purple shape */}
      <View style={styles.topShape} />

      {/* Bottom right yellow shape */}
      <View style={styles.bottomShape} />

      {/* Content */}
      <View style={styles.content}>{children}</View>
    </View>
  );
};

export default AuthBackground;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topShape: {
    position: 'absolute',
    top: -height * 0.15,
    left: -width * 0.2,
    width: width * 0.9,
    height: height * 0.4,
    backgroundColor: '#944f9d',
    borderBottomRightRadius: 300,
    zIndex: -1,
  },
  bottomShape: {
    position: 'absolute',
    bottom: -height * 0.15,
    right: -width * 0.2,
    width: width * 0.9,
    height: height * 0.4,
    backgroundColor: '#f4ecaa',
    borderTopLeftRadius: 300,
    zIndex: -1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 40,
  },
});
