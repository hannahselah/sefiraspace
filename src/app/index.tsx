import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sefiraspace</Text>
      <Text style={styles.subtitle}>Your journey begins here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAFAF9',
  },
  title: {
    fontSize: 30,
    fontWeight: '600',
    color: '#292524',
  },
  subtitle: {
    fontSize: 16,
    color: '#57534E',
    marginTop: 8,
  },
});
