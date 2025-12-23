// Forward Chaining Logic untuk Menentukan Jenis Alergi

export interface ScreeningAnswer {
  question: number;
  answer: boolean;
  weight: number;
}

export interface AllergyResult {
  hasAllergy: boolean;
  allergyType: string | null;
  score: number;
  confidence: string;
}

// Bobot pertanyaan sesuai urutan
const QUESTION_WEIGHTS = [2, 2, 3, 2, 2, 1, 2];

// Rules untuk forward chaining
const ALLERGY_RULES = {
  SKIN: {
    minScore: 4,
    questions: [0, 6], // Pertanyaan 1 dan 7
    description: 'Alergi Kulit',
    prevention: [
      'Hindari kontak langsung dengan bahan yang menyebabkan iritasi (sabun, logam, kosmetik)',
      'Gunakan produk hypoallergenic',
      'Gunakan pelembab kulit secara rutin',
      'Hindari menggaruk area yang gatal',
      'Konsultasi dengan dokter kulit untuk perawatan yang tepat'
    ]
  },
  FOOD: {
    minScore: 5,
    questions: [1, 3], // Pertanyaan 2 dan 4
    description: 'Alergi Makanan',
    prevention: [
      'Hindari makanan yang menyebabkan reaksi alergi',
      'Baca label makanan dengan teliti',
      'Bawa epinephrine auto-injector jika diperlukan',
      'Informasikan alergi makanan saat makan di restoran',
      'Konsultasi dengan ahli gizi untuk alternatif makanan'
    ]
  },
  RESPIRATORY: {
    minScore: 5,
    questions: [2], // Pertanyaan 3
    description: 'Alergi Pernapasan',
    prevention: [
      'Hindari tempat berdebu dan polusi',
      'Gunakan masker saat berada di luar ruangan',
      'Bersihkan rumah secara rutin',
      'Gunakan air purifier di dalam ruangan',
      'Hindari paparan serbuk sari pada musim tertentu'
    ]
  },
  ENVIRONMENTAL: {
    minScore: 4,
    questions: [4], // Pertanyaan 5
    description: 'Alergi Lingkungan',
    prevention: [
      'Hindari paparan angin dan serbuk sari',
      'Gunakan kacamata pelindung saat di luar',
      'Tutup jendela saat musim serbuk sari tinggi',
      'Cuci tangan dan wajah setelah dari luar',
      'Gunakan obat tetes mata jika diperlukan'
    ]
  }
};

export const calculateAllergy = (answers: boolean[]): AllergyResult => {
  // Hitung total skor
  let totalScore = 0;
  const answeredQuestions: number[] = [];

  answers.forEach((answer, index) => {
    if (answer) {
      totalScore += QUESTION_WEIGHTS[index];
      answeredQuestions.push(index);
    }
  });

  // Forward Chaining: Evaluasi rules secara berurutan
  const possibleAllergies: Array<{ type: string; score: number; match: number }> = [];

  // Cek Alergi Kulit
  const skinMatches = ALLERGY_RULES.SKIN.questions.filter(q => answers[q]).length;
  if (totalScore >= ALLERGY_RULES.SKIN.minScore && skinMatches > 0) {
    possibleAllergies.push({
      type: 'SKIN',
      score: totalScore,
      match: skinMatches
    });
  }

  // Cek Alergi Makanan
  const foodMatches = ALLERGY_RULES.FOOD.questions.filter(q => answers[q]).length;
  if (totalScore >= ALLERGY_RULES.FOOD.minScore && foodMatches > 0) {
    possibleAllergies.push({
      type: 'FOOD',
      score: totalScore,
      match: foodMatches
    });
  }

  // Cek Alergi Pernapasan
  const respiratoryMatches = ALLERGY_RULES.RESPIRATORY.questions.filter(q => answers[q]).length;
  if (totalScore >= ALLERGY_RULES.RESPIRATORY.minScore && respiratoryMatches > 0) {
    possibleAllergies.push({
      type: 'RESPIRATORY',
      score: totalScore,
      match: respiratoryMatches
    });
  }

  // Cek Alergi Lingkungan
  const envMatches = ALLERGY_RULES.ENVIRONMENTAL.questions.filter(q => answers[q]).length;
  if (totalScore >= ALLERGY_RULES.ENVIRONMENTAL.minScore && envMatches > 0) {
    possibleAllergies.push({
      type: 'ENVIRONMENTAL',
      score: totalScore,
      match: envMatches
    });
  }

  // Tentukan alergi dengan skor tertinggi atau match terbanyak
  if (possibleAllergies.length === 0) {
    return {
      hasAllergy: totalScore >= 6, // Jika skor >= 6 tapi tidak match rule spesifik
      allergyType: totalScore >= 6 ? 'UMUM' : null,
      score: totalScore,
      confidence: totalScore >= 6 ? 'Sedang' : 'Rendah'
    };
  }

  // Sort berdasarkan match count dan score
  possibleAllergies.sort((a, b) => {
    if (b.match !== a.match) return b.match - a.match;
    return b.score - a.score;
  });

  const topAllergy = possibleAllergies[0];
  const confidence = topAllergy.match >= 2 ? 'Tinggi' : topAllergy.score >= 8 ? 'Tinggi' : 'Sedang';

  return {
    hasAllergy: true,
    allergyType: topAllergy.type,
    score: totalScore,
    confidence
  };
};

export const getAllergyInfo = (allergyType: string | null): { description: string; prevention: string[] } => {
  if (!allergyType) {
    return {
      description: 'Tidak Terdeteksi',
      prevention: ['Tetap jaga kesehatan', 'Konsultasi dengan dokter jika ada gejala']
    };
  }

  if (allergyType === 'UMUM') {
    return {
      description: 'Alergi Umum',
      prevention: [
        'Hindari pemicu alergi yang diketahui',
        'Konsultasi dengan dokter untuk tes alergi lebih lanjut',
        'Gunakan obat antihistamin jika diperlukan',
        'Jaga kebersihan lingkungan',
        'Monitor gejala secara rutin'
      ]
    };
  }

  const rule = ALLERGY_RULES[allergyType as keyof typeof ALLERGY_RULES];
  return {
    description: rule.description,
    prevention: rule.prevention
  };
};

