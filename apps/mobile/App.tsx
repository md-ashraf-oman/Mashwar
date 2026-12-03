import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>هلا بك في مشوار</Text>
      <Text style={styles.subtitle}>كل مشوار يبدأ بخطوة</Text>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f3ea',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: { fontSize: 32, fontWeight: '700', color: '#195641', textAlign: 'center' },
  subtitle: { fontSize: 18, marginTop: 12, color: '#182e27', textAlign: 'center' },
});
