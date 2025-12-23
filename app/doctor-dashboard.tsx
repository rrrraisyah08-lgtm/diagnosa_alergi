import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { HospitalPinkColors } from '@/constants/colors';
import { getAllPatients, PatientData, deletePatient } from '@/utils/storage';
import { getAllergyInfo } from '@/utils/forwardChaining';

export default function DoctorDashboardScreen() {
  const router = useRouter();
  const [patients, setPatients] = useState<PatientData[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [summary, setSummary] = useState({
    total: 0,
    withAllergy: 0,
    withoutAllergy: 0,
    allergyTypes: {} as Record<string, number>,
    ageGroups: { '0-18': 0, '19-40': 0, '41-60': 0, '60+': 0 },
    gender: { 'Laki-laki': 0, 'Perempuan': 0 }
  });

  const loadPatients = async () => {
    try {
      const data = await getAllPatients();
      setPatients(data);

      // Calculate summary
      const newSummary = {
        total: data.length,
        withAllergy: data.filter(p => p.hasAllergy).length,
        withoutAllergy: data.filter(p => !p.hasAllergy).length,
        allergyTypes: {} as Record<string, number>,
        ageGroups: { '0-18': 0, '19-40': 0, '41-60': 0, '60+': 0 },
        gender: { 'Laki-laki': 0, 'Perempuan': 0 }
      };

      data.forEach(patient => {
        // Count allergy types
        if (patient.allergyType) {
          const info = getAllergyInfo(patient.allergyType);
          newSummary.allergyTypes[info.description] = (newSummary.allergyTypes[info.description] || 0) + 1;
        }

        // Count age groups
        if (patient.age <= 18) newSummary.ageGroups['0-18']++;
        else if (patient.age <= 40) newSummary.ageGroups['19-40']++;
        else if (patient.age <= 60) newSummary.ageGroups['41-60']++;
        else newSummary.ageGroups['60+']++;

        // Count gender
        if (patient.gender === 'Laki-laki' || patient.gender === 'Perempuan') {
          newSummary.gender[patient.gender]++;
        }
      });

      setSummary(newSummary);
    } catch (error) {
      console.error('Error loading patients:', error);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPatients();
    setRefreshing(false);
  };

  const getMostCommonAllergy = () => {
    const entries = Object.entries(summary.allergyTypes);
    if (entries.length === 0) return 'Tidak ada data';
    return entries.sort((a, b) => b[1] - a[1])[0][0];
  };

  const handleDeletePatient = async (patientId: string) => {
    try {
      await deletePatient(patientId);
      await loadPatients(); // Reload data setelah menghapus
    } catch (error) {
      console.error('Error deleting patient:', error);
    }
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: HospitalPinkColors.background }]}>
      <View style={[styles.header, { backgroundColor: HospitalPinkColors.primary }]}>
        <ThemedText type="title" style={[styles.title, { color: HospitalPinkColors.textLight }]}>
          Dashboard Dokter
        </ThemedText>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => router.push('/')}>
          <ThemedText style={[styles.logoutText, { color: HospitalPinkColors.textLight }]}>
            Logout
          </ThemedText>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
        
        {/* Summary Cards */}
        <View style={styles.summarySection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Ringkasan Data
          </ThemedText>
          
          <View style={styles.summaryGrid}>
            <View style={[styles.summaryCard, { backgroundColor: HospitalPinkColors.cardBackground, borderColor: HospitalPinkColors.cardBorder }]}>
              <ThemedText style={[styles.summaryNumber, { color: HospitalPinkColors.primary }]}>{summary.total}</ThemedText>
              <ThemedText style={[styles.summaryLabel, { color: HospitalPinkColors.textPrimary }]}>Total Pasien</ThemedText>
            </View>
            
            <View style={[styles.summaryCard, { backgroundColor: HospitalPinkColors.secondaryLight, borderColor: HospitalPinkColors.cardBorder }]}>
              <ThemedText style={[styles.summaryNumber, { color: HospitalPinkColors.success }]}>{summary.withAllergy}</ThemedText>
              <ThemedText style={[styles.summaryLabel, { color: HospitalPinkColors.textPrimary }]}>Dengan Alergi</ThemedText>
            </View>
            
            <View style={[styles.summaryCard, { backgroundColor: HospitalPinkColors.cardBackground, borderColor: HospitalPinkColors.cardBorder }]}>
              <ThemedText style={[styles.summaryNumber, { color: HospitalPinkColors.warning }]}>{summary.withoutAllergy}</ThemedText>
              <ThemedText style={[styles.summaryLabel, { color: HospitalPinkColors.textPrimary }]}>Tanpa Alergi</ThemedText>
            </View>
          </View>
        </View>

        {/* Statistics */}
        <View style={styles.statsSection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Statistik
          </ThemedText>

          <View style={[styles.statCard, { backgroundColor: HospitalPinkColors.secondaryLight, borderColor: HospitalPinkColors.cardBorder }]}>
            <ThemedText style={[styles.statLabel, { color: HospitalPinkColors.textPrimary }]}>Jenis Alergi yang Sering Memicu:</ThemedText>
            <ThemedText style={[styles.statValue, { color: HospitalPinkColors.primary }]}>{getMostCommonAllergy()}</ThemedText>
          </View>

          <View style={[styles.statCard, { backgroundColor: HospitalPinkColors.cardBackground, borderColor: HospitalPinkColors.cardBorder }]}>
            <ThemedText style={[styles.statLabel, { color: HospitalPinkColors.textPrimary }]}>Distribusi Usia:</ThemedText>
            <View style={styles.statRow}>
              <ThemedText style={styles.statItem}>0-18: {summary.ageGroups['0-18']}</ThemedText>
              <ThemedText style={styles.statItem}>19-40: {summary.ageGroups['19-40']}</ThemedText>
              <ThemedText style={styles.statItem}>41-60: {summary.ageGroups['41-60']}</ThemedText>
              <ThemedText style={styles.statItem}>60+: {summary.ageGroups['60+']}</ThemedText>
            </View>
          </View>

          <View style={[styles.statCard, { backgroundColor: HospitalPinkColors.cardBackground, borderColor: HospitalPinkColors.cardBorder }]}>
            <ThemedText style={[styles.statLabel, { color: HospitalPinkColors.textPrimary }]}>Distribusi Jenis Kelamin:</ThemedText>
            <View style={styles.statRow}>
              <ThemedText style={styles.statItem}>Laki-laki: {summary.gender['Laki-laki']}</ThemedText>
              <ThemedText style={styles.statItem}>Perempuan: {summary.gender['Perempuan']}</ThemedText>
            </View>
          </View>
        </View>

        {/* Patient List */}
        <View style={styles.patientsSection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Daftar Pasien ({patients.length})
          </ThemedText>

          {patients.length === 0 ? (
            <View style={styles.emptyState}>
              <ThemedText style={styles.emptyText}>Belum ada data pasien</ThemedText>
            </View>
          ) : (
            patients.map((patient) => {
              const allergyInfo = getAllergyInfo(patient.allergyType);
              return (
                <View key={patient.id} style={[styles.patientCard, { 
                  backgroundColor: HospitalPinkColors.cardBackground,
                  borderColor: HospitalPinkColors.cardBorder
                }]}>
                  <TouchableOpacity 
                    style={styles.patientHeader}
                    onPress={() => handleDeletePatient(patient.id)}
                    activeOpacity={0.7}>
                    <ThemedText style={styles.patientName}>{patient.name}</ThemedText>
                    <ThemedText style={styles.patientDate}>{patient.date}</ThemedText>
                  </TouchableOpacity>
                  
                  <View style={styles.patientInfo}>
                    <ThemedText style={styles.patientDetail}>
                      Usia: {patient.age} tahun
                    </ThemedText>
                    <ThemedText style={styles.patientDetail}>
                      Jenis Kelamin: {patient.gender}
                    </ThemedText>
                    <ThemedText style={styles.patientDetail}>
                      Skor: {patient.totalScore} / 14
                    </ThemedText>
                  </View>

                  <View style={styles.patientResult}>
                    <ThemedText style={styles.patientResultLabel}>Hasil:</ThemedText>
                    <ThemedText style={[
                      styles.patientResultValue,
                      { color: patient.hasAllergy ? '#F44336' : '#4CAF50' }
                    ]}>
                      {patient.hasAllergy ? allergyInfo.description : 'Tidak Terdeteksi Alergi'}
                    </ThemedText>
                  </View>
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    paddingBottom: 25,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  logoutButton: {
    padding: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
  },
  scrollContent: {
    padding: 20,
  },
  summarySection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  summaryCard: {
    flex: 1,
    minWidth: '30%',
    padding: 15,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    shadowColor: HospitalPinkColors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  summaryLabel: {
    fontSize: 12,
    opacity: 0.7,
    textAlign: 'center',
  },
  statsSection: {
    marginBottom: 25,
  },
  statCard: {
    padding: 15,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    shadowColor: HospitalPinkColors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '500',
  },
  statRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  statItem: {
    fontSize: 15,
  },
  patientsSection: {
    marginBottom: 20,
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    opacity: 0.5,
  },
  patientCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 15,
    marginBottom: 15,
    shadowColor: HospitalPinkColors.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  patientHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(167, 139, 250, 0.05)',
  },
  patientName: {
    fontSize: 18,
    fontWeight: '600',
  },
  patientDate: {
    fontSize: 14,
    opacity: 0.7,
  },
  patientInfo: {
    marginBottom: 10,
    gap: 5,
  },
  patientDetail: {
    fontSize: 14,
    opacity: 0.8,
  },
  patientResult: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 5,
  },
  patientResultLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  patientResultValue: {
    fontSize: 14,
    fontWeight: '600',
  },
});

