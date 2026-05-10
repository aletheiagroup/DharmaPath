import { View, Text, StyleSheet } from 'react-native';

export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🕉 DharmaPath</Text>
      <Text style={styles.sub}>Your spiritual learning journey begins here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5EFE0',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#3D1F00',
  },
  sub: {
    marginTop: 12,
    fontSize: 16,
    color: '#8B5E3C',
  },
});
