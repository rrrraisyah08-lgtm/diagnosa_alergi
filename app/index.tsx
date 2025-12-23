import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { HospitalPinkColors } from '@/constants/colors';

export default function HomeScreen() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');

  const currentDate = new Date().toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleStartScreening = () => {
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
        gender,
        date: currentDate,
      },
    });
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: HospitalPinkColors.background }]}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={[styles.hero, { backgroundColor: HospitalPinkColors.primary }]}>
            <ThemedText style={[styles.heroSubtitle, { color: HospitalPinkColors.textLight }]}>
              Isi data diri untuk memulai screening, atau login sebagai dokter untuk melihat dashboard.
            </ThemedText>
          </View>

          <View style={styles.content}>
            <View style={[styles.card, styles.patientCard]}>
              <ThemedText
                type="subtitle"
                style={[styles.cardTitle, { color: HospitalPinkColors.primary }]}>
                Data Pasien
              </ThemedText>
              <ThemedText style={[styles.cardSubtitle, { color: HospitalPinkColors.secondary }]}>
                Mohon lengkapi data berikut sebelum melakukan screening.
              </ThemedText>

              <View style={styles.form}>
                <View style={styles.inputGroup}>
                  <ThemedText style={[styles.label, { color: HospitalPinkColors.textPrimary }]}>
                    Nama Lengkap
                  </ThemedText>
                  <TextInput
                    style={[
                      styles.input,
                      {
                        color: HospitalPinkColors.textPrimary,
                        borderColor: HospitalPinkColors.inputBorder,
                        backgroundColor: HospitalPinkColors.inputBackground,
                      },
                    ]}
                    placeholder="Masukkan nama lengkap"
                    placeholderTextColor={HospitalPinkColors.secondary}
                    value={name}
                    onChangeText={setName}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <ThemedText style={[styles.label, { color: HospitalPinkColors.textPrimary }]}>
                    Tanggal
                  </ThemedText>
                  <View
                    style={[
                      styles.dateContainer,
                      {
                        backgroundColor: HospitalPinkColors.secondaryLight,
                        borderColor: HospitalPinkColors.inputBorder,
                      },
                    ]}>
                    <ThemedText
                      style={[styles.dateText, { color: HospitalPinkColors.textPrimary }]}>
                      {currentDate}
                    </ThemedText>
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <ThemedText style={[styles.label, { color: HospitalPinkColors.textPrimary }]}>
                    Usia
                  </ThemedText>
                  <TextInput
                    style={[
                      styles.input,
                      {
                        color: HospitalPinkColors.textPrimary,
                        borderColor: HospitalPinkColors.inputBorder,
                        backgroundColor: HospitalPinkColors.inputBackground,
                      },
                    ]}
                    placeholder="Masukkan usia"
                    placeholderTextColor={HospitalPinkColors.secondary}
                    value={age}
                    onChangeText={setAge}
                    keyboardType="number-pad"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <ThemedText style={[styles.label, { color: HospitalPinkColors.textPrimary }]}>
                    Jenis Kelamin
                  </ThemedText>
                  <View style={styles.genderContainer}>
                    <TouchableOpacity
                      style={[
                        styles.genderButton,
                        { borderColor: HospitalPinkColors.inputBorder },
                        gender === 'Laki-laki' && {
                          backgroundColor: HospitalPinkColors.primary,
                        },
                      ]}
                      onPress={() => setGender('Laki-laki')}>
                      <ThemedText
                        style={[
                          styles.genderText,
                          {
                            color:
                              gender === 'Laki-laki'
                                ? HospitalPinkColors.textLight
                                : HospitalPinkColors.textPrimary,
                          },
                        ]}>
                        Laki-laki
                      </ThemedText>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.genderButton,
                        { borderColor: HospitalPinkColors.inputBorder },
                        gender === 'Perempuan' && {
                          backgroundColor: HospitalPinkColors.primary,
                        },
                      ]}
                      onPress={() => setGender('Perempuan')}>
                      <ThemedText
                        style={[
                          styles.genderText,
                          {
                            color:
                              gender === 'Perempuan'
                                ? HospitalPinkColors.textLight
                                : HospitalPinkColors.textPrimary,
                          },
                        ]}>
                        Perempuan
                      </ThemedText>
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity
                  style={[styles.primaryButton, { backgroundColor: HospitalPinkColors.primary }]}
                  onPress={handleStartScreening}
                  activeOpacity={0.8}>
                  <ThemedText
                    style={[styles.primaryButtonText, { color: HospitalPinkColors.textLight }]}>
                    Mulai Screening
                  </ThemedText>
                </TouchableOpacity>
              </View>
            </View>

            <View style={[styles.card, styles.doctorCard]}>
              <View style={styles.doctorHeader}>
                <ThemedText
                  type="subtitle"
                  style={[styles.cardTitle, { color: HospitalPinkColors.primary }]}>
                  Login Dokter
                </ThemedText>
                <ThemedText style={[styles.cardSubtitle, { color: HospitalPinkColors.secondary }]}>
                  Akses dashboard hasil screening dan aturan sistem pakar.
                </ThemedText>
              </View>

              <TouchableOpacity
                style={[
                  styles.outlineButton,
                  {
                    borderColor: HospitalPinkColors.primary,
                  },
                ]}
                onPress={() => router.push('/doctor-login')}
                activeOpacity={0.8}>
                <ThemedText
                  style={[styles.outlineButtonText, { color: HospitalPinkColors.primary }]}>
                  Masuk sebagai Dokter
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  hero: {
    paddingTop: 80,
    paddingBottom: 40,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '500',
    opacity: 0.95,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    gap: 20,
  },
  card: {
    borderRadius: 20,
    padding: 20,
    backgroundColor: HospitalPinkColors.cardBackground,
    shadowColor: HospitalPinkColors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
    borderWidth: 1,
    borderColor: HospitalPinkColors.cardBorder,
  },
  patientCard: {
    gap: 12,
  },
  doctorCard: {
    gap: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  form: {
    marginTop: 8,
    gap: 16,
  },
  inputGroup: {
    marginBottom: 4,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  dateContainer: {
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  dateText: {
    fontSize: 15,
    fontWeight: '500',
  },
  genderContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  genderButton: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  genderText: {
    fontSize: 15,
    fontWeight: '600',
  },
  primaryButton: {
    marginTop: 8,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: HospitalPinkColors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  primaryButtonText: {
    fontSize: 17,
    fontWeight: '700',
  },
  doctorHeader: {
    gap: 4,
  },
  outlineButton: {
    marginTop: 4,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
  },
  outlineButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
});

