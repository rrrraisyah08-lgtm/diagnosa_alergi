import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { HospitalPinkColors } from '@/constants/colors';
import { verifyDoctorPassword } from '@/utils/storage';

export default function DoctorLoginScreen() {
  const router = useRouter();
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!password.trim()) {
      Alert.alert('Error', 'Mohon masukkan password');
      return;
    }

    if (verifyDoctorPassword(password)) {
      router.push('/doctor-dashboard');
    } else {
      Alert.alert('Error', 'Password salah');
      setPassword('');
    }
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: HospitalPinkColors.background }]}>
      <View style={styles.content}>
        <View style={[styles.header, { backgroundColor: HospitalPinkColors.primary }]}>
          <ThemedText type="title" style={[styles.title, { color: HospitalPinkColors.textLight }]}>
            Login Dokter
          </ThemedText>
          <ThemedText style={[styles.subtitle, { color: HospitalPinkColors.secondaryLight }]}>
            Masukkan password untuk mengakses dashboard
          </ThemedText>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <ThemedText style={[styles.label, { color: HospitalPinkColors.textPrimary }]}>Password</ThemedText>
            <TextInput
              style={[styles.input, { 
                color: HospitalPinkColors.textPrimary,
                borderColor: HospitalPinkColors.inputBorder,
                backgroundColor: HospitalPinkColors.inputBackground
              }]}
              placeholder="Masukkan password"
              placeholderTextColor={HospitalPinkColors.secondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: HospitalPinkColors.primary }]}
            onPress={handleLogin}
            activeOpacity={0.8}>
            <ThemedText style={[styles.buttonText, { color: HospitalPinkColors.textLight }]}>
              Login
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.8}>
            <ThemedText style={[styles.backButtonText, { color: HospitalPinkColors.primary }]}>
              Kembali
            </ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '500',
  },
  form: {
    padding: 20,
    gap: 20,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
  },
  button: {
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: HospitalPinkColors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  backButton: {
    padding: 12,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
});

