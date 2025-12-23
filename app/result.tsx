import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { HospitalPinkColors } from '@/constants/colors';
import { calculateAllergy, getAllergyInfo } from '@/utils/forwardChaining';
import { savePatientData, PatientData } from '@/utils/storage';

export default function ResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [saved, setSaved] = useState(false);

  // Safe parsing dengan default value
  let answers: boolean[] = [];
  try {
    if (params.answers && typeof params.answers === 'string') {
      answers = JSON.parse(params.answers) as boolean[];
    }
  } catch (error) {
    console.error('Error parsing answers:', error);
    answers = [];
  }

  const result = calculateAllergy(answers);
  const allergyInfo = getAllergyInfo(result.allergyType);

  useEffect(() => {
    // Auto save patient data - hanya sekali saat component mount
    if (!saved && params.name && params.age && params.gender && params.date && params.answers) {
      const patientData: PatientData = {
        id: Date.now().toString(),
        name: params.name as string,
        date: params.date as string,
        age: Number(params.age),
        gender: params.gender as string,
        answers: answers,
        totalScore: result.score,
        allergyType: result.allergyType,
        hasAllergy: result.hasAllergy
      };

      savePatientData(patientData)
        .then(() => {
          setSaved(true);
        })
        .catch((error) => {
          console.error('Error saving data:', error);
          // Jangan tampilkan alert jika AsyncStorage belum tersedia
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Hanya run sekali saat mount

  const getResultColor = () => {
    if (!result.hasAllergy) return HospitalPinkColors.success;
    if (result.confidence === 'Tinggi') return HospitalPinkColors.error;
    return HospitalPinkColors.warning;
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: HospitalPinkColors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.header, { backgroundColor: HospitalPinkColors.primary }]}>
          <ThemedText type="title" style={[styles.title, { color: HospitalPinkColors.textLight }]}>
            Hasil Diagnosis
          </ThemedText>
          <ThemedText style={[styles.patientInfo, { color: HospitalPinkColors.secondaryLight }]}>
            {params.name || 'N/A'} • {params.age || 'N/A'} tahun • {params.gender || 'N/A'}
          </ThemedText>
        </View>

        <View style={[styles.resultCard, { borderColor: getResultColor(), backgroundColor: HospitalPinkColors.cardBackground }]}>
          <ThemedText style={styles.resultTitle}>
            {result.hasAllergy ? 'Terdeteksi Alergi' : 'Tidak Terdeteksi Alergi'}
          </ThemedText>
          
          {result.hasAllergy && (
            <>
              <View style={styles.infoRow}>
                <ThemedText style={styles.infoLabel}>Jenis Alergi:</ThemedText>
                <ThemedText style={[styles.infoValue, { color: getResultColor() }]}>
                  {allergyInfo.description}
                </ThemedText>
              </View>
              
              <View style={styles.infoRow}>
                <ThemedText style={styles.infoLabel}>Tingkat Keyakinan:</ThemedText>
                <ThemedText style={styles.infoValue}>
                  {result.confidence}
                </ThemedText>
              </View>
            </>
          )}

          <View style={styles.infoRow}>
            <ThemedText style={styles.infoLabel}>Total Skor:</ThemedText>
            <ThemedText style={styles.infoValue}>
              {result.score} / 14
            </ThemedText>
          </View>
        </View>

        {result.hasAllergy && (
          <View style={[styles.preventionCard, { backgroundColor: HospitalPinkColors.secondaryLight }]}>
            <ThemedText type="subtitle" style={[styles.preventionTitle, { color: HospitalPinkColors.primary }]}>
              Cara Pencegahan
            </ThemedText>
            {allergyInfo.prevention.map((item, index) => (
              <View key={index} style={styles.preventionItem}>
                <ThemedText style={styles.preventionBullet}>•</ThemedText>
                <ThemedText style={styles.preventionText}>{item}</ThemedText>
              </View>
            ))}
          </View>
        )}

        <View style={[styles.explanationCard, { backgroundColor: HospitalPinkColors.cardBackground, borderColor: HospitalPinkColors.cardBorder }]}>
          <ThemedText type="subtitle" style={[styles.explanationTitle, { color: HospitalPinkColors.primary }]}>
            Penjelasan Forward Chaining
          </ThemedText>
          <ThemedText style={styles.explanationText}>
            Sistem menggunakan metode forward chaining untuk menganalisis jawaban Anda:
          </ThemedText>
          <ThemedText style={styles.explanationText}>
            1. Setiap jawaban "Ya" dikonversi menjadi skor berdasarkan bobot pertanyaan
          </ThemedText>
          <ThemedText style={styles.explanationText}>
            2. Sistem menerapkan aturan-aturan untuk menentukan jenis alergi yang paling sesuai
          </ThemedText>
          <ThemedText style={styles.explanationText}>
            3. Hasil ditentukan berdasarkan kombinasi skor total dan pola gejala yang muncul
          </ThemedText>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: HospitalPinkColors.primary }]}
            onPress={() => router.push('/')}
            activeOpacity={0.8}>
            <ThemedText style={[styles.buttonText, { color: HospitalPinkColors.textLight }]}>
              Kembali ke Beranda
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
    padding: 20,
    paddingTop: 60,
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
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  patientInfo: {
    fontSize: 16,
    opacity: 0.7,
  },
  resultCard: {
    borderWidth: 2,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: HospitalPinkColors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingVertical: 5,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  preventionCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: HospitalPinkColors.cardBorder,
  },
  preventionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
  },
  preventionItem: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  preventionBullet: {
    fontSize: 18,
    marginRight: 10,
    fontWeight: 'bold',
  },
  preventionText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
  },
  explanationCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
  },
  explanationTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  explanationText: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 8,
  },
  buttonContainer: {
    marginTop: 10,
  },
  button: {
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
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
});

