import { Image } from 'expo-image';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/icon.png')}
        style={styles.logo}
      />
      <Image
        source={require('@/assets/images/pet.png')}
        style={styles.pet}
      />
      <Text style={styles.welcome}>Bienvenida Princesa</Text>
      <TouchableOpacity
        style={styles.loginButton}
        activeOpacity={0.8}
        onPress={() => router.push('../CalendarScreen')}
      >
        <Text style={styles.loginButtonText}>Ingresar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ff69b4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 480,
    height: 240,
    resizeMode: 'contain',
    marginBottom: 0,
  },
  welcome: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  loginButton: {
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  loginButtonText: {
    color: '#ff69b4',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 1,
  },
  pet: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
  },
});
