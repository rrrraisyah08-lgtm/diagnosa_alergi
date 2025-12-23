// Import AsyncStorage dengan error handling
import AsyncStorageLib from '@react-native-async-storage/async-storage';

// Wrapper untuk AsyncStorage dengan fallback
const AsyncStorage = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      return await AsyncStorageLib.getItem(key);
    } catch (error) {
      console.warn('AsyncStorage getItem error:', error);
      return null;
    }
  },
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      await AsyncStorageLib.setItem(key, value);
    } catch (error) {
      console.warn('AsyncStorage setItem error:', error);
    }
  },
  removeItem: async (key: string): Promise<void> => {
    try {
      await AsyncStorageLib.removeItem(key);
    } catch (error) {
      console.warn('AsyncStorage removeItem error:', error);
    }
  },
};

export interface PatientData {
  id: string;
  name: string;
  date: string;
  age: number;
  gender: string;
  answers: boolean[];
  totalScore: number;
  allergyType: string | null;
  hasAllergy: boolean;
}

const PATIENTS_KEY = '@allergy_patients';
const DOCTOR_PASSWORD = 'dokter123'; // Password sederhana untuk akses dokter

export const savePatientData = async (data: PatientData): Promise<void> => {
  try {
    const existingData = await AsyncStorage.getItem(PATIENTS_KEY);
    const patients: PatientData[] = existingData ? JSON.parse(existingData) : [];
    patients.push(data);
    await AsyncStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
  } catch (error) {
    console.error('Error saving patient data:', error);
    throw error;
  }
};

export const getAllPatients = async (): Promise<PatientData[]> => {
  try {
    const data = await AsyncStorage.getItem(PATIENTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting patients:', error);
    return [];
  }
};

export const deletePatient = async (patientId: string): Promise<void> => {
  try {
    const existingData = await AsyncStorage.getItem(PATIENTS_KEY);
    const patients: PatientData[] = existingData ? JSON.parse(existingData) : [];
    const filteredPatients = patients.filter(patient => patient.id !== patientId);
    await AsyncStorage.setItem(PATIENTS_KEY, JSON.stringify(filteredPatients));
  } catch (error) {
    console.error('Error deleting patient:', error);
    throw error;
  }
};

export const verifyDoctorPassword = (password: string): boolean => {
  return password === DOCTOR_PASSWORD;
};

