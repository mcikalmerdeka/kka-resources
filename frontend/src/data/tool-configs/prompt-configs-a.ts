import {
  bool,
  languageInstruction,
  num,
  str,
  type ToolPromptConfig,
} from "./types";

const story: ToolPromptConfig = {
  fields: [
    {
      name: "character",
      type: "text",
      required: true,
      label: { id: "Karakter Utama", en: "Main Character" },
      placeholder: {
        id: "Contoh: Seekor kelinci pemberani",
        en: "Example: A brave little rabbit",
      },
    },
    {
      name: "setting",
      type: "text",
      required: true,
      label: { id: "Latar / Tempat", en: "Setting / Place" },
      placeholder: {
        id: "Contoh: Hutan ajaib",
        en: "Example: A magical forest",
      },
    },
    {
      name: "theme",
      type: "select",
      defaultValue: "Adventure",
      label: { id: "Tema Cerita", en: "Story Theme" },
      options: [
        { value: "Adventure", label: { id: "Petualangan", en: "Adventure" } },
        { value: "Friendship", label: { id: "Persahabatan", en: "Friendship" } },
        { value: "Courage", label: { id: "Keberanian", en: "Courage" } },
        { value: "Mystery", label: { id: "Misteri", en: "Mystery" } },
        { value: "Science", label: { id: "Sains", en: "Science" } },
      ],
    },
  ],
  examples: [
    {
      label: {
        id: "Robot kecil di kota masa depan",
        en: "Little robot in a future city",
      },
      values: {
        character: "Robot kecil",
        setting: "Kota masa depan",
        theme: "Friendship",
      },
      valuesEn: {
        character: "A little robot",
        setting: "A future city",
        theme: "Friendship",
      },
    },
    {
      label: {
        id: "Anak petani di desa pegunungan",
        en: "Farmer's child in a mountain village",
      },
      values: {
        character: "Anak petani",
        setting: "Desa pegunungan",
        theme: "Courage",
      },
      valuesEn: {
        character: "A farmer's child",
        setting: "A mountain village",
        theme: "Courage",
      },
    },
    {
      label: {
        id: "Kucing detektif di perpustakaan tua",
        en: "Detective cat in an old library",
      },
      values: {
        character: "Kucing detektif",
        setting: "Perpustakaan tua",
        theme: "Mystery",
      },
      valuesEn: {
        character: "A detective cat",
        setting: "An old library",
        theme: "Mystery",
      },
    },
  ],
  buildPrompt: (v, locale) =>
    `Write an engaging short story for school-age children.\n` +
    `- Main character: ${str(v, "character")}\n` +
    `- Setting: ${str(v, "setting")}\n` +
    `- Theme: ${str(v, "theme")}\n\n` +
    `Make it creative, age-appropriate, and vivid, with a clear beginning, middle, and ending. ` +
    `Use markdown headings and short paragraphs.\n${languageInstruction(locale)}`,
  submitLabel: { id: "Buat Cerita", en: "Generate Story" },
  outputTitle: { id: "Cerita Anda", en: "Your Story" },
  loadingLabel: { id: "Sedang Menulis...", en: "Writing..." },
};

const mathTutor: ToolPromptConfig = {
  fields: [
    {
      name: "topic",
      type: "select",
      defaultValue: "Algebra",
      label: { id: "Topik Matematika", en: "Math Topic" },
      options: [
        { value: "Algebra", label: { id: "Aljabar", en: "Algebra" } },
        { value: "Geometry", label: { id: "Geometri", en: "Geometry" } },
        { value: "Arithmetic", label: { id: "Aritmatika", en: "Arithmetic" } },
        { value: "Statistics", label: { id: "Statistika", en: "Statistics" } },
        { value: "Ratio & Proportion", label: { id: "Perbandingan", en: "Ratio & Proportion" } },
        { value: "Numbers", label: { id: "Bilangan", en: "Numbers" } },
      ],
    },
    {
      name: "problem",
      type: "textarea",
      required: true,
      label: { id: "Soal Matematika", en: "Math Problem" },
      placeholder: {
        id: "Contoh: Jika 2x + 5 = 15, berapakah nilai x?",
        en: "Example: If 2x + 5 = 15, what is the value of x?",
      },
    },
    {
      name: "showSteps",
      type: "checkbox",
      defaultValue: true,
      label: {
        id: "Tampilkan langkah demi langkah",
        en: "Show step-by-step solution",
      },
    },
  ],
  examples: [
    {
      label: {
        id: "Jika 2x + 5 = 15, berapakah nilai x?",
        en: "If 2x + 5 = 15, what is the value of x?",
      },
      values: {
        topic: "Algebra",
        problem: "Jika 2x + 5 = 15, berapakah nilai x?",
        showSteps: true,
      },
      valuesEn: {
        topic: "Algebra",
        problem: "If 2x + 5 = 15, what is the value of x?",
        showSteps: true,
      },
    },
    {
      label: {
        id: "Luas segitiga alas 10 cm tinggi 8 cm",
        en: "Area of a triangle with base 10 cm and height 8 cm",
      },
      values: {
        topic: "Geometry",
        problem: "Hitung luas segitiga dengan alas 10 cm dan tinggi 8 cm",
        showSteps: true,
      },
      valuesEn: {
        topic: "Geometry",
        problem: "Calculate the area of a triangle with base 10 cm and height 8 cm",
        showSteps: true,
      },
    },
    {
      label: {
        id: "Rata-rata 7, 8, 9, 10, 11",
        en: "Average of 7, 8, 9, 10, 11",
      },
      values: {
        topic: "Statistics",
        problem: "Tentukan rata-rata dari angka: 7, 8, 9, 10, 11",
        showSteps: true,
      },
      valuesEn: {
        topic: "Statistics",
        problem: "Find the average of the numbers: 7, 8, 9, 10, 11",
        showSteps: true,
      },
    },
  ],
  buildPrompt: (v, locale) => {
    const steps = bool(v, "showSteps")
      ? "Explain the solution step by step. For each step, explain why it is needed and show the calculation clearly."
      : "Give a concise direct answer, then briefly verify it.";
    return (
      `You are a patient, clear math tutor for school students.\n` +
      `Topic: ${str(v, "topic")}\nProblem: ${str(v, "problem")}\n\n` +
      `${steps} Use simple analogies when helpful. Use LaTeX or clear notation for formulas. ` +
      `If the problem is ambiguous or missing information, say so instead of guessing.\n` +
      languageInstruction(locale)
    );
  },
  submitLabel: { id: "Selesaikan Soal", en: "Solve Problem" },
  outputTitle: { id: "Solusi", en: "Solution" },
  loadingLabel: { id: "Sedang Menghitung...", en: "Calculating..." },
};

const quizGenerator: ToolPromptConfig = {
  fields: [
    {
      name: "topic",
      type: "text",
      required: true,
      label: { id: "Topik Kuis", en: "Quiz Topic" },
      placeholder: {
        id: "Contoh: Sejarah Indonesia, Biologi",
        en: "Example: Indonesian History, Biology",
      },
    },
    {
      name: "difficulty",
      type: "select",
      defaultValue: "Medium",
      label: { id: "Tingkat Kesulitan", en: "Difficulty Level" },
      options: [
        { value: "Easy", label: { id: "Mudah", en: "Easy" } },
        { value: "Medium", label: { id: "Sedang", en: "Medium" } },
        { value: "Hard", label: { id: "Sulit", en: "Hard" } },
      ],
    },
    {
      name: "numQuestions",
      type: "slider",
      min: 3,
      max: 10,
      step: 1,
      defaultValue: 5,
      label: { id: "Jumlah Soal", en: "Number of Questions" },
    },
    {
      name: "questionType",
      type: "select",
      defaultValue: "Multiple Choice",
      label: { id: "Tipe Soal", en: "Question Type" },
      options: [
        { value: "Multiple Choice", label: { id: "Pilihan Ganda", en: "Multiple Choice" } },
        { value: "True/False", label: { id: "Benar/Salah", en: "True/False" } },
        { value: "Short Answer", label: { id: "Isian Singkat", en: "Short Answer" } },
      ],
    },
  ],
  examples: [
    {
      label: { id: "Dasar Python", en: "Python Basics" },
      values: {
        topic: "Python Basics",
        difficulty: "Easy",
        numQuestions: 5,
        questionType: "Multiple Choice",
      },
    },
    {
      label: { id: "Sejarah Indonesia", en: "Indonesian History" },
      values: {
        topic: "Sejarah Indonesia",
        difficulty: "Medium",
        numQuestions: 5,
        questionType: "True/False",
      },
      valuesEn: {
        topic: "Indonesian History",
        difficulty: "Medium",
        numQuestions: 5,
        questionType: "True/False",
      },
    },
    {
      label: { id: "Sistem Tata Surya", en: "The Solar System" },
      values: {
        topic: "Sistem Tata Surya",
        difficulty: "Medium",
        numQuestions: 5,
        questionType: "Multiple Choice",
      },
      valuesEn: {
        topic: "The Solar System",
        difficulty: "Medium",
        numQuestions: 5,
        questionType: "Multiple Choice",
      },
    },
  ],
  buildPrompt: (v, locale) =>
    `Create ${num(v, "numQuestions", 5)} ${str(v, "questionType")} quiz questions about ` +
    `"${str(v, "topic")}" at ${str(v, "difficulty")} difficulty for school students.\n\n` +
    `For every question include:\n1. The question\n2. Answer choices when applicable\n` +
    `3. The correct answer\n4. A short explanation.\n\n` +
    `Number the questions clearly and make them educational and age-appropriate.\n` +
    languageInstruction(locale),
  submitLabel: { id: "Buat Kuis", en: "Generate Quiz" },
  outputTitle: { id: "Kuis Anda", en: "Your Quiz" },
  loadingLabel: { id: "Sedang Membuat...", en: "Creating..." },
};

const promptPlayground: ToolPromptConfig = {
  fields: [
    {
      name: "goal",
      type: "textarea",
      required: true,
      label: { id: "Tugas / Tujuan", en: "Task / Goal" },
      placeholder: {
        id: "Contoh: Jelaskan fotosintesis untuk siswa kelas 5",
        en: "Example: Explain photosynthesis for grade 5 students",
      },
    },
    {
      name: "audience",
      type: "text",
      label: { id: "Audiens", en: "Audience" },
      placeholder: {
        id: "Contoh: Siswa SD kelas 5",
        en: "Example: Grade 5 elementary students",
      },
    },
    {
      name: "context",
      type: "textarea",
      label: { id: "Konteks Tambahan", en: "Extra Context" },
      placeholder: {
        id: "Contoh: Mereka baru belajar tentang tumbuhan",
        en: "Example: They just learned about plants",
      },
    },
    {
      name: "format",
      type: "select",
      defaultValue: "Step-by-step",
      label: { id: "Format Output", en: "Output Format" },
      options: [
        { value: "Paragraph", label: { id: "Paragraf", en: "Paragraph" } },
        { value: "Bullet points", label: { id: "Poin-poin", en: "Bullet points" } },
        { value: "Step-by-step", label: { id: "Langkah demi langkah", en: "Step-by-step" } },
        { value: "Table", label: { id: "Tabel", en: "Table" } },
      ],
    },
    {
      name: "tone",
      type: "select",
      defaultValue: "Friendly",
      label: { id: "Nada", en: "Tone" },
      options: [
        { value: "Friendly", label: { id: "Ramah", en: "Friendly" } },
        { value: "Formal", label: { id: "Formal", en: "Formal" } },
        { value: "Playful", label: { id: "Menyenangkan", en: "Playful" } },
        { value: "Encouraging", label: { id: "Memotivasi", en: "Encouraging" } },
      ],
    },
  ],
  examples: [
    {
      label: {
        id: "Menjelaskan fotosintesis untuk kelas 5",
        en: "Explain photosynthesis for grade 5",
      },
      values: {
        goal: "Jelaskan fotosintesis kepada siswa kelas 5 SD",
        audience: "Siswa SD kelas 5",
        context: "Mereka baru belajar tentang tumbuhan",
        format: "Step-by-step",
        tone: "Friendly",
      },
      valuesEn: {
        goal: "Explain photosynthesis to grade 5 students",
        audience: "Grade 5 elementary students",
        context: "They just learned about plants",
        format: "Step-by-step",
        tone: "Friendly",
      },
    },
    {
      label: {
        id: "Membuat jadwal belajar 1 minggu",
        en: "Create a 1-week study schedule",
      },
      values: {
        goal: "Buat jadwal belajar efektif selama 1 minggu",
        audience: "Siswa SMP kelas 8",
        context: "Ujian matematika dan IPA minggu depan",
        format: "Table",
        tone: "Encouraging",
      },
      valuesEn: {
        goal: "Create an effective 1-week study schedule",
        audience: "Grade 8 middle school students",
        context: "Math and science exams next week",
        format: "Table",
        tone: "Encouraging",
      },
    },
  ],
  buildPrompt: (v, locale) =>
    `You are a prompt-engineering coach. Below is a student's draft request.\n` +
    `Task: ${str(v, "goal")}\nAudience: ${str(v, "audience") || "students"}\n` +
    `Context: ${str(v, "context") || "(none)"}\nRequested format: ${str(v, "format")}\n` +
    `Tone: ${str(v, "tone")}\n\n` +
    `First, in a short section titled "Improved prompt", rewrite the request into a clear, ` +
    `specific prompt (include a short tip about what made it better). Then, under a heading ` +
    `"Result", answer the improved prompt fully.\n${languageInstruction(locale)}`,
  submitLabel: { id: "Jalankan Prompt", en: "Run Prompt" },
  outputTitle: { id: "Prompt & Hasil", en: "Prompt & Result" },
};

const textSummarizer: ToolPromptConfig = {
  fields: [
    {
      name: "text",
      type: "textarea",
      required: true,
      label: { id: "Teks Sumber", en: "Source Text" },
      placeholder: {
        id: "Tempel artikel, catatan, atau teks panjang di sini...",
        en: "Paste an article, notes, or long text here...",
      },
    },
    {
      name: "length",
      type: "select",
      defaultValue: "Short",
      label: { id: "Panjang Ringkasan", en: "Summary Length" },
      options: [
        { value: "Short", label: { id: "Singkat (3 poin)", en: "Short (3 points)" } },
        { value: "Medium", label: { id: "Sedang (1 paragraf)", en: "Medium (1 paragraph)" } },
        { value: "Detailed", label: { id: "Detail", en: "Detailed" } },
      ],
    },
    {
      name: "format",
      type: "select",
      defaultValue: "Bullet points",
      label: { id: "Format", en: "Format" },
      options: [
        { value: "Bullet points", label: { id: "Poin-poin", en: "Bullet points" } },
        { value: "Paragraph", label: { id: "Paragraf", en: "Paragraph" } },
        { value: "Key takeaways", label: { id: "Poin kunci", en: "Key takeaways" } },
      ],
    },
  ],
  examples: [
    {
      label: { id: "Ringkas artikel berita", en: "Summarize a news article" },
      values: {
        text: "Indonesia has a young and growing digital economy. Millions of students now use the internet to learn, play, and create content. At the same time, digital literacy and online safety skills are becoming essential so users can protect their personal data and think critically about information they find online.",
        length: "Short",
        format: "Bullet points",
      },
    },
  ],
  buildPrompt: (v, locale) =>
    `Summarize the following text in a ${str(v, "length").toLowerCase()} summary using ` +
    `${str(v, "format")}. Keep the main ideas accurate, do not add facts that are not in the text, ` +
    `and mention if important details seem unclear or missing.\n\n` +
    `TEXT:\n${str(v, "text")}\n\n${languageInstruction(locale)}`,
  submitLabel: { id: "Ringkas Teks", en: "Summarize Text" },
  outputTitle: { id: "Ringkasan", en: "Summary" },
};

const essayCoach: ToolPromptConfig = {
  fields: [
    {
      name: "essay",
      type: "textarea",
      required: true,
      label: { id: "Tulisan / Esai Anda", en: "Your Essay / Writing" },
      placeholder: {
        id: "Tempel esai atau tulisan Anda di sini...",
        en: "Paste your essay or writing here...",
      },
    },
    {
      name: "level",
      type: "select",
      defaultValue: "Middle School",
      label: { id: "Jenjang", en: "School Level" },
      options: [
        { value: "Elementary", label: { id: "SD (Fase C)", en: "Elementary (Phase C)" } },
        { value: "Middle School", label: { id: "SMP (Fase D)", en: "Middle School (Phase D)" } },
        { value: "High School", label: { id: "SMA/SMK (Fase E-F)", en: "High School (Phase E-F)" } },
      ],
    },
    {
      name: "focus",
      type: "select",
      defaultValue: "Balanced",
      label: { id: "Fokus Umpan Balik", en: "Feedback Focus" },
      options: [
        { value: "Balanced", label: { id: "Seimbang", en: "Balanced" } },
        { value: "Structure", label: { id: "Struktur", en: "Structure" } },
        { value: "Evidence", label: { id: "Bukti & Argumen", en: "Evidence & Argument" } },
        { value: "Grammar", label: { id: "Tata Bahasa", en: "Grammar" } },
      ],
    },
  ],
  examples: [
    {
      label: { id: "Esai tentang media sosial", en: "Essay about social media" },
      values: {
        essay: "Media sosial membuat kita bisa terhubung dengan teman. Tetapi kalau dipakai terlalu lama, waktu belajar berkurang. Menurut saya, siswa harus membatasi waktu bermain media sosial supaya prestasi sekolah tetap baik.",
        level: "Middle School",
        focus: "Balanced",
      },
      valuesEn: {
        essay: "Social media helps us stay connected with friends. But when it is used too long, study time decreases. In my opinion, students should limit their social media time so their school results stay strong.",
        level: "Middle School",
        focus: "Balanced",
      },
    },
  ],
  buildPrompt: (v, locale) =>
    `Act as a constructive writing coach for a ${str(v, "level")} student. ` +
    `Give feedback on the essay below with focus on: ${str(v, "focus")}.\n\n` +
    `Include: (1) two specific strengths, (2) the most important improvements with short examples ` +
    `or guiding questions, (3) a simple checklist for revision. Do NOT rewrite the whole essay for ` +
    `the student; keep the student's voice and help them improve it themselves.\n\n` +
    `ESSAY:\n${str(v, "essay")}\n\n${languageInstruction(locale)}`,
  submitLabel: { id: "Minta Umpan Balik", en: "Get Feedback" },
  outputTitle: { id: "Umpan Balik", en: "Feedback" },
  loadingLabel: { id: "Membaca tulisan...", en: "Reading your writing..." },
};

const conceptSimplifier: ToolPromptConfig = {
  fields: [
    {
      name: "concept",
      type: "text",
      required: true,
      label: { id: "Konsep", en: "Concept" },
      placeholder: {
        id: "Contoh: Fotosintesis, Machine Learning, Listrik",
        en: "Example: Photosynthesis, Machine Learning, Electricity",
      },
    },
    {
      name: "level",
      type: "select",
      defaultValue: "Grades 5-6",
      label: { id: "Target Jenjang", en: "Target Level" },
      options: [
        { value: "Grades 5-6", label: { id: "SD kelas 5–6", en: "Grades 5–6" } },
        { value: "Middle School", label: { id: "SMP", en: "Middle School" } },
        { value: "High School", label: { id: "SMA/SMK", en: "High School" } },
      ],
    },
    {
      name: "analogy",
      type: "select",
      defaultValue: "Everyday life",
      label: { id: "Domain Analogi", en: "Analogy Domain" },
      options: [
        { value: "Everyday life", label: { id: "Kehidupan sehari-hari", en: "Everyday life" } },
        { value: "Games", label: { id: "Permainan", en: "Games" } },
        { value: "Cooking", label: { id: "Memasak", en: "Cooking" } },
        { value: "Sports", label: { id: "Olahraga", en: "Sports" } },
        { value: "Technology", label: { id: "Teknologi", en: "Technology" } },
      ],
    },
  ],
  examples: [
    {
      label: { id: "Fotosintesis (SD)", en: "Photosynthesis (Elementary)" },
      values: {
        concept: "Fotosintesis",
        level: "Grades 5-6",
        analogy: "Everyday life",
      },
      valuesEn: {
        concept: "Photosynthesis",
        level: "Grades 5-6",
        analogy: "Everyday life",
      },
    },
    {
      label: { id: "Machine Learning (SMA)", en: "Machine Learning (High School)" },
      values: {
        concept: "Machine Learning",
        level: "High School",
        analogy: "Games",
      },
    },
  ],
  buildPrompt: (v, locale) =>
    `Explain the concept "${str(v, "concept")}" to a ${str(v, "level")} student. ` +
    `Use at least one relatable analogy from this domain: ${str(v, "analogy")}.\n\n` +
    `Structure your explanation: 1) a one-sentence simple definition, 2) the analogy, ` +
    `3) why it matters with a real-world example, 4) common misconceptions, and ` +
    `5) one short question to check understanding. Avoid jargon you do not explain.\n` +
    languageInstruction(locale),
  submitLabel: { id: "Jelaskan dengan Sederhana", en: "Explain Simply" },
  outputTitle: { id: "Penjelasan Sederhana", en: "Simple Explanation" },
};

export const promptConfigsA: Record<string, ToolPromptConfig> = {
  "story-generator": story,
  "math-tutor": mathTutor,
  "quiz-generator": quizGenerator,
  "prompt-playground": promptPlayground,
  "text-summarizer": textSummarizer,
  "essay-coach": essayCoach,
  "concept-simplifier": conceptSimplifier,
};
