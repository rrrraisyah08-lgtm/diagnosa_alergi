import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { HospitalPinkColors } from '@/constants/colors';

const QUESTIONS = [
  {
    id: 0,
    text: 'Apakah Anda sering mengalami gatal, ruam, atau iritasi kulit setelah menyentuh suatu benda (sabun, logam, kosmetik)?',
    weight: 2
  },
  {
    id: 1,
    text: '(Makanan) Apakah Anda pernah mengalami gatal pada mulut, pembengkakan bibir, atau reaksi pencernaan setelah makan makanan tertentu?',
    weight: 2
  },
  {
    id: 2,
    text: '(Pernapasan) Apakah Anda mudah bersin, batuk, atau hidung tersumbat saat berada di tempat berdebu?',
    weight: 3
  },
  {
    id: 3,
    text: '(Makanan) Apakah Anda pernah mengalami mual, muntah, atau diare setelah mengonsumsi makanan tertentu?',
    weight: 2
  },
  {
    id: 4,
    text: '(Lingkungan) Apakah mata Anda sering gatal, merah, atau berair ketika berada di luar (angin, serbuk sari)?',
    weight: 2
  },
  {
    id: 5,
    text: 'Apakah gejala Anda sering muncul berulang pada kondisi yang sama?',
    weight: 1
  },
  {
    id: 6,
    text: 'Apakah Anda atau keluarga Anda memiliki riwayat alergi sebelumnya?',
    weight: 2
  }
];

export default function ScreeningScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [answers, setAnswers] = useState<(boolean | null)[]>(new Array(7).fill(null));
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const handleAnswer = (answer: boolean) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);

    // Auto move to next question after a short delay
    setTimeout(() => {
      if (currentQuestion < QUESTIONS.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      }
    }, 300);
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleSubmit = () => {
    const unanswered = answers.filter(a => a === null).length;
    if (unanswered > 0) {
      Alert.alert(
        'Peringatan',
        `Masih ada ${unanswered} pertanyaan yang belum dijawab. Apakah Anda yakin ingin melanjutkan?`,
        [
          { text: 'Batal', style: 'cancel' },
          { text: 'Ya, Lanjutkan', onPress: () => calculateResult() }
        ]
      );
      return;
    }
    calculateResult();
  };

  const calculateResult = () => {
    const booleanAnswers = answers.map(a => a === true);
    router.push({
      pathname: '/result',
      params: {
        name: params.name as string || '',
        age: params.age as string || '',
        gender: params.gender as string || '',
        date: params.date as string || '',
        answers: JSON.stringify(booleanAnswers)
      }
    });
  };

  const answeredCount = answers.filter(a => a !== null).length;
  const progress = (answeredCount / QUESTIONS.length) * 100;

  return (
    <ThemedView style={[styles.container, { backgroundColor: HospitalPinkColors.background }]}>
      <View style={[styles.header, { backgroundColor: HospitalPinkColors.primary }]}>
        <ThemedText type="title" style={[styles.title, { color: HospitalPinkColors.textLight }]}>
          Screening Alergi
        </ThemedText>
        <ThemedText style={[styles.subtitle, { color: HospitalPinkColors.secondaryLight }]}>
          Pertanyaan {currentQuestion + 1} dari {QUESTIONS.length}
        </ThemedText>
        <View style={[styles.progressBar, { backgroundColor: HospitalPinkColors.secondaryLight }]}>
          <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: HospitalPinkColors.textLight }]} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.questionContainer, { backgroundColor: HospitalPinkColors.secondaryLight }]}>
          <ThemedText style={[styles.questionText, { color: HospitalPinkColors.textPrimary }]}>
            {QUESTIONS[currentQuestion].text}
          </ThemedText>
          <ThemedText style={[styles.weightText, { color: HospitalPinkColors.primary }]}>
            Bobot: {QUESTIONS[currentQuestion].weight}
          </ThemedText>
        </View>

        <View style={styles.answerContainer}>
          <TouchableOpacity
            style={[
              styles.answerButton,
              { borderColor: HospitalPinkColors.inputBorder },
              answers[currentQuestion] === true && { backgroundColor: HospitalPinkColors.primary }
            ]}
            onPress={() => handleAnswer(true)}
            activeOpacity={0.8}>
            <ThemedText style={[
              styles.answerText,
              { color: answers[currentQuestion] === true ? HospitalPinkColors.textLight : HospitalPinkColors.textPrimary }
            ]}>
              Ya
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.answerButton,
              { borderColor: HospitalPinkColors.inputBorder },
              answers[currentQuestion] === false && { backgroundColor: HospitalPinkColors.primary }
            ]}
            onPress={() => handleAnswer(false)}
            activeOpacity={0.8}>
            <ThemedText style={[
              styles.answerText,
              { color: answers[currentQuestion] === false ? HospitalPinkColors.textLight : HospitalPinkColors.textPrimary }
            ]}>
              Tidak
            </ThemedText>
          </TouchableOpacity>
        </View>

        <View style={styles.navigationContainer}>
          <TouchableOpacity
            style={[styles.navButton, currentQuestion === 0 && styles.navButtonDisabled]}
            onPress={handlePrevious}
            disabled={currentQuestion === 0}
            activeOpacity={0.8}>
            <ThemedText style={[styles.navButtonText, currentQuestion === 0 && styles.navButtonTextDisabled]}>
              Sebelumnya
            </ThemedText>
          </TouchableOpacity>

          {currentQuestion < QUESTIONS.length - 1 ? (
            <TouchableOpacity
              style={[styles.navButton, styles.navButtonPrimary, { backgroundColor: HospitalPinkColors.primary }]}
              onPress={handleNext}
              activeOpacity={0.8}>
              <ThemedText style={[styles.navButtonText, { color: HospitalPinkColors.textLight }]}>
                Selanjutnya
              </ThemedText>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.navButton, styles.navButtonPrimary, { backgroundColor: HospitalPinkColors.primary }]}
              onPress={handleSubmit}
              activeOpacity={0.8}>
              <ThemedText style={[styles.navButtonText, { color: HospitalPinkColors.textLight }]}>
                Hasil
              </ThemedText>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.questionList}>
          <ThemedText style={styles.questionListTitle}>Daftar Pertanyaan:</ThemedText>
          {QUESTIONS.map((q, index) => (
            <TouchableOpacity
              key={q.id}
              style={[
                styles.questionItem,
                { borderColor: HospitalPinkColors.cardBorder },
                index === currentQuestion && { backgroundColor: HospitalPinkColors.secondaryLight }
              ]}
              onPress={() => setCurrentQuestion(index)}>
              <ThemedText style={styles.questionItemText}>
                {index + 1}. {answers[index] !== null ? (answers[index] ? '✓ Ya' : '✗ Tidak') : '○ Belum dijawab'}
              </ThemedText>
            </TouchableOpacity>
          ))}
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
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
    marginBottom: 15,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  content: {
    padding: 20,
  },
  questionContainer: {
    marginBottom: 30,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: HospitalPinkColors.cardBorder,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '500',
    lineHeight: 26,
    marginBottom: 10,
  },
  weightText: {
    fontSize: 14,
    opacity: 0.7,
    fontStyle: 'italic',
  },
  answerContainer: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 30,
  },
  answerButton: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    backgroundColor: HospitalPinkColors.cardBackground,
  },
  answerText: {
    fontSize: 18,
    fontWeight: '600',
  },
  navigationContainer: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 30,
  },
  navButton: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: HospitalPinkColors.inputBorder,
    backgroundColor: HospitalPinkColors.cardBackground,
  },
  navButtonPrimary: {
    borderWidth: 0,
  },
  navButtonDisabled: {
    opacity: 0.5,
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  navButtonTextDisabled: {
    opacity: 0.5,
  },
  questionList: {
    marginTop: 20,
  },
  questionListTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  questionItem: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    backgroundColor: HospitalPinkColors.cardBackground,
  },
  questionItemText: {
    fontSize: 14,
  },
});

