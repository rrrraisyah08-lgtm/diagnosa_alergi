import React, { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { HospitalPinkColors } from '@/constants/colors';

export default function PersonalDataScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');

  const currentDate = new Date().toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleContinue = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Mohon isi nama Anda');
      return;
    }
    if (!age.trim() || isNaN(Number(age)) || Number(age) < 1 || Number(age) > 120) {
      Alert.alert('Error', 'Mohon isi usia yang valid (1-120)');
      return;
    }
    if (!gender) {
      Alert.alert('Error', 'Mohon pilih jenis kelamin');
      return;
    }

    router.push({
      pathname: '/screening',
      params: {
        name: name.trim(),
        age: age.trim(),
        gender: gender,
        date: currentDate
      }
    });
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: HospitalPinkColors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.header, { backgroundColor: HospitalPinkColors.primary }]}>
          <ThemedText type="title" style={[styles.title, { color: HospitalPinkColors.textLight }]}>
            Data Diri
          </ThemedText>
          <ThemedText style={[styles.subtitle, { color: HospitalPinkColors.secondaryLight }]}>
            Mohon lengkapi data diri Anda
          </ThemedText>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <ThemedText style={[styles.label, { color: HospitalPinkColors.textPrimary }]}>Nama Lengkap</ThemedText>
            <TextInput
              style={[styles.input, { 
                color: HospitalPinkColors.textPrimary,
                borderColor: HospitalPinkColors.inputBorder,
                backgroundColor: HospitalPinkColors.inputBackground
              }]}
              placeholder="Masukkan nama lengkap"
              placeholderTextColor={HospitalPinkColors.secondary}
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={[styles.label, { color: HospitalPinkColors.textPrimary }]}>Tanggal</ThemedText>
            <View style={[styles.dateContainer, { 
              backgroundColor: HospitalPinkColors.secondaryLight,
              borderColor: HospitalPinkColors.inputBorder
            }]}>
              <ThemedText style={[styles.dateText, { color: HospitalPinkColors.textPrimary }]}>{currentDate}</ThemedText>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={[styles.label, { color: HospitalPinkColors.textPrimary }]}>Usia</ThemedText>
            <TextInput
              style={[styles.input, { 
                color: HospitalPinkColors.textPrimary,
                borderColor: HospitalPinkColors.inputBorder,
                backgroundColor: HospitalPinkColors.inputBackground
              }]}
              placeholder="Masukkan usia"
              placeholderTextColor={HospitalPinkColors.secondary}
              value={age}
              onChangeText={setAge}
              keyboardType="number-pad"
            />
          </View>

          <View style={styles.inputGroup}>
            <ThemedText style={[styles.label, { color: HospitalPinkColors.textPrimary }]}>Jenis Kelamin</ThemedText>
            <View style={styles.genderContainer}>
              <TouchableOpacity
                style={[
                  styles.genderButton,
                  { borderColor: HospitalPinkColors.inputBorder },
                  gender === 'Laki-laki' && { backgroundColor: HospitalPinkColors.primary }
                ]}
                onPress={() => setGender('Laki-laki')}>
                <ThemedText style={[
                  styles.genderText,
                  { color: gender === 'Laki-laki' ? HospitalPinkColors.textLight : HospitalPinkColors.textPrimary }
                ]}>
                  Laki-laki
                </ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.genderButton,
                  { borderColor: HospitalPinkColors.inputBorder },
                  gender === 'Perempuan' && { backgroundColor: HospitalPinkColors.primary }
                ]}
                onPress={() => setGender('Perempuan')}>
                <ThemedText style={[
                  styles.genderText,
                  { color: gender === 'Perempuan' ? HospitalPinkColors.textLight : HospitalPinkColors.textPrimary }
                ]}>
                  Perempuan
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: HospitalPinkColors.primary }]}
            onPress={handleContinue}
            activeOpacity={0.8}>
            <ThemedText style={[styles.buttonText, { color: HospitalPinkColors.textLight }]}>
              Lanjut
            </ThemedText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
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
  dateContainer: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 14,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '500',
  },
  genderContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  genderButton: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  genderText: {
    fontSize: 16,
    fontWeight: '600',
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
    fontSize: 18,
    fontWeight: '700',
  },
});
