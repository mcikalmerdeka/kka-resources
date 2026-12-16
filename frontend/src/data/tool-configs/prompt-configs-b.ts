import {
  languageInstruction,
  num,
  str,
  type ToolPromptConfig,
} from "./types";

const grammarCoach: ToolPromptConfig = {
  fields: [
    {
      name: "text",
      type: "textarea",
      required: true,
      label: { id: "Teks Anda", en: "Your Text" },
      placeholder: {
        id: "Tulis kalimat atau paragraf yang ingin diperiksa...",
        en: "Write a sentence or paragraph to check...",
      },
    },
    {
      name: "focus",
      type: "select",
      defaultValue: "Grammar",
      label: { id: "Fokus Latihan", en: "Practice Focus" },
      options: [
        { value: "Grammar", label: { id: "Tata Bahasa", en: "Grammar" } },
        { value: "Vocabulary", label: { id: "Kosakata", en: "Vocabulary" } },
        { value: "Both", label: { id: "Keduanya", en: "Both" } },
      ],
    },
    {
      name: "studyLanguage",
      type: "select",
      defaultValue: "English",
      label: { id: "Bahasa yang Dipelajari", en: "Language Being Learned" },
      options: [
        { value: "English", label: { id: "Bahasa Inggris", en: "English" } },
        { value: "Bahasa Indonesia", label: { id: "Bahasa Indonesia", en: "Indonesian" } },
      ],
    },
  ],
  examples: [
    {
      label: { id: "Perbaiki kalimat bahasa Inggris", en: "Fix an English sentence" },
      values: {
        text: "She go to school every day and study with her friends.",
        focus: "Grammar",
        studyLanguage: "English",
      },
    },
    {
      label: { id: "Perkaya kosakata", en: "Expand vocabulary" },
      values: {
        text: "The makanan is very enak and cheap.",
        focus: "Both",
        studyLanguage: "English",
      },
    },
  ],
  buildPrompt: (v, locale) => {
    const focus = str(v, "focus");
    const language = str(v, "studyLanguage");
    const grammarLine =
      focus === "Vocabulary"
        ? ""
        : "Correct grammar and punctuation, then explain each correction briefly.";
    const vocabLine =
      focus === "Grammar"
        ? ""
        : "Suggest 3-5 useful vocabulary upgrades or related words with example sentences.";
    return (
      `You are a supportive language coach helping a student practice ${language}.\n` +
      `Student text:\n"""\n${str(v, "text")}\n"""\n\n` +
      `${grammarLine} ${vocabLine}\n` +
      `Show the corrected/improved version first, then explain the changes simply. ` +
      `Be encouraging and keep explanations short.\n${languageInstruction(locale)}`
    ).replace(/\s+/g, " ").trim();
  },
  submitLabel: { id: "Periksa Teks", en: "Check My Text" },
  outputTitle: { id: "Umpan Balik Bahasa", en: "Language Feedback" },
};

const factCheckDetective: ToolPromptConfig = {
  useSearchToggle: true,
  fields: [
    {
      name: "claim",
      type: "textarea",
      required: true,
      label: { id: "Klaim / Berita / Pesan", en: "Claim / News / Message" },
      placeholder: {
        id: "Tempel klaim atau pesan yang ingin diperiksa...",
        en: "Paste the claim or message you want to check...",
      },
    },
    {
      name: "context",
      type: "text",
      label: { id: "Konteks (opsional)", en: "Context (optional)" },
      placeholder: {
        id: "Contoh: ditemukan di grup chat sekolah",
        en: "Example: found in a school group chat",
      },
    },
  ],
  examples: [
    {
      label: {
        id: "Klaim kesehatan viral",
        en: "Viral health claim",
      },
      values: {
        claim: "Minum air dingin setelah makan langsung menyebabkan lemak membeku di perut.",
        context: "Diteruskan di grup keluarga",
      },
      valuesEn: {
        claim: "Drinking cold water right after a meal freezes fat in your stomach.",
        context: "Forwarded in a family group chat",
      },
    },
  ],
  buildPrompt: (v, locale) =>
    `Act as a careful fact-check detective for students. Analyse the claim below.\n\n` +
    `CLAIM: "${str(v, "claim")}"\nCONTEXT: ${str(v, "context") || "(not provided)"}\n\n` +
    `Provide:\n1. The checkable factual claims inside it\n` +
    `2. Warning signs (emotional language, missing sources, extreme claims)\n` +
    `3. What evidence would confirm or refute each claim, and suggested search queries\n` +
    `4. A confidence rating (low/medium/high) with reasoning\n` +
    `If web search results are supplied by the tool, use them and cite titles/URLs. ` +
    `Never invent sources or pretend to have verified something you could not check. ` +
    `Encourage the student to verify with trusted primary sources.\n${languageInstruction(locale)}`,
  submitLabel: { id: "Periksa Klaim", en: "Investigate Claim" },
  outputTitle: { id: "Hasil Investigasi", en: "Investigation Result" },
};

const biasAnalyzer: ToolPromptConfig = {
  fields: [
    {
      name: "text",
      type: "textarea",
      required: true,
      label: { id: "Teks / Judul / Konten", en: "Text / Headline / Content" },
      placeholder: {
        id: "Tempel teks yang ingin dianalisis sudut pandangnya...",
        en: "Paste the text whose perspective you want to analyze...",
      },
    },
    {
      name: "context",
      type: "text",
      label: { id: "Konteks (opsional)", en: "Context (optional)" },
      placeholder: {
        id: "Contoh: berita media sosial",
        en: "Example: social media news post",
      },
    },
  ],
  examples: [
    {
      label: { id: "Judul berita provokatif", en: "Sensational news headline" },
      values: {
        text: "Semua remaja sekarang malas belajar karena main HP terus seharian.",
        context: "Postingan media sosial",
      },
      valuesEn: {
        text: "All teenagers are lazy at studying now because they are on their phones all day.",
        context: "Social media post",
      },
    },
  ],
  buildPrompt: (v, locale) =>
    `Act as a media-literacy mentor. Analyse the following text for bias, framing, and missing perspectives.\n\n` +
    `TEXT: "${str(v, "text")}"\nCONTEXT: ${str(v, "context") || "(not provided)"}\n\n` +
    `Cover:\n1. Loaded or emotional language and the effect it creates\n` +
    `2. Assumptions and generalisations (e.g., stereotypes)\n` +
    `3. Whose voices are included, omitted, or treated unfairly\n` +
    `4. 2-3 alternative, more balanced phrasings\n` +
    `5. One reflection question for the reader\n` +
    `Be fair and educational; do not accuse the author of bad intent without evidence.\n` +
    languageInstruction(locale),
  submitLabel: { id: "Analisis Bias", en: "Analyze Bias" },
  outputTitle: { id: "Analisis Bias & Perspektif", en: "Bias & Perspective Analysis" },
};

const sentimentExplorer: ToolPromptConfig = {
  fields: [
    {
      name: "text",
      type: "textarea",
      required: true,
      label: { id: "Teks untuk Dianalisis", en: "Text to Analyze" },
      placeholder: {
        id: "Tempel ulasan, pesan, atau komentar...",
        en: "Paste reviews, messages, or comments...",
      },
    },
    {
      name: "granularity",
      type: "select",
      defaultValue: "Whole text",
      label: { id: "Cakupan", en: "Granularity" },
      options: [
        { value: "Whole text", label: { id: "Seluruh teks", en: "Whole text" } },
        { value: "Sentence by sentence", label: { id: "Kalimat per kalimat", en: "Sentence by sentence" } },
      ],
    },
    {
      name: "dimension",
      type: "select",
      defaultValue: "Both",
      label: { id: "Dimensi", en: "Dimension" },
      options: [
        { value: "Sentiment", label: { id: "Sentimen (positif/netral/negatif)", en: "Sentiment (positive/neutral/negative)" } },
        { value: "Emotion", label: { id: "Emosi", en: "Emotion" } },
        { value: "Both", label: { id: "Keduanya", en: "Both" } },
      ],
    },
  ],
  examples: [
    {
      label: { id: "Ulasan produk", en: "Product review" },
      values: {
        text: "Barangnya datang cepat dan kualitasnya bagus, tapi kemasannya agak penyok. Secara keseluruhan saya cukup puas.",
        granularity: "Whole text",
        dimension: "Both",
      },
      valuesEn: {
        text: "The item arrived quickly and the quality is good, but the packaging was a bit dented. Overall I am quite satisfied.",
        granularity: "Whole text",
        dimension: "Both",
      },
    },
  ],
  buildPrompt: (v, locale) =>
    `You are an NLP learning assistant. Analyse the ${str(v, "dimension").toLowerCase()} of the text below ` +
    `at this granularity: ${str(v, "granularity")}.\n\n` +
    `TEXT:\n"""\n${str(v, "text")}\n"""\n\n` +
    `For each part, give the label(s), quote the evidence words/phrases, and explain why. ` +
    `Mention when meaning is ambiguous, ironic, or depends on context. ` +
    `Remind the student that AI sentiment labels are estimates, not objective truth — not ` +
    `probabilities you cannot actually measure.\n${languageInstruction(locale)}`,
  submitLabel: { id: "Analisis Teks", en: "Analyze Text" },
  outputTitle: { id: "Hasil Analisis", en: "Analysis Result" },
};

const algorithmPlanner: ToolPromptConfig = {
  fields: [
    {
      name: "problem",
      type: "textarea",
      required: true,
      label: { id: "Masalah / Tugas", en: "Problem / Task" },
      placeholder: {
        id: "Contoh: Cari nilai tertinggi dari daftar nilai siswa",
        en: "Example: Find the highest score in a list of student grades",
      },
    },
    {
      name: "outputStyle",
      type: "select",
      defaultValue: "Both",
      label: { id: "Format Algoritma", en: "Algorithm Format" },
      options: [
        { value: "Steps", label: { id: "Langkah-langkah", en: "Step-by-step" } },
        { value: "Pseudocode", label: { id: "Pseudocode", en: "Pseudocode" } },
        { value: "Both", label: { id: "Keduanya", en: "Both" } },
      ],
    },
    {
      name: "level",
      type: "select",
      defaultValue: "Middle School",
      label: { id: "Jenjang", en: "School Level" },
      options: [
        { value: "Elementary", label: { id: "SD", en: "Elementary" } },
        { value: "Middle School", label: { id: "SMP", en: "Middle School" } },
        { value: "High School", label: { id: "SMA/SMK", en: "High School" } },
      ],
    },
  ],
  examples: [
    {
      label: { id: "Cari nilai tertinggi", en: "Find the highest score" },
      values: {
        problem: "Cari nilai tertinggi dari daftar nilai siswa",
        outputStyle: "Both",
        level: "Middle School",
      },
      valuesEn: {
        problem: "Find the highest score in a list of student grades",
        outputStyle: "Both",
        level: "Middle School",
      },
    },
    {
      label: { id: "Cek bilangan genap", en: "Check even or odd" },
      values: {
        problem: "Tentukan apakah sebuah bilangan genap atau ganjil",
        outputStyle: "Pseudocode",
        level: "Elementary",
      },
      valuesEn: {
        problem: "Determine whether a number is even or odd",
        outputStyle: "Pseudocode",
        level: "Elementary",
      },
    },
  ],
  buildPrompt: (v, locale) => {
    const style = str(v, "outputStyle");
    const includeSteps = style !== "Pseudocode";
    const includeCode = style !== "Steps";
    return (
      `You are a computational-thinking coach for a ${str(v, "level")} student. ` +
      `Help plan an algorithm for this problem: ${str(v, "problem")}\n\n` +
      `Include:\n1. Inputs, outputs, and key assumptions\n` +
      (includeSteps ? `2. Step-by-step algorithm in plain language\n` : "") +
      (includeCode
        ? `3. Clear pseudocode (not a specific programming language unless asked)\n`
        : "") +
      `4. A flowchart description (nodes/arrows) a student can draw\n` +
      `5. Two test cases including one edge case\n` +
      `6. One common mistake to avoid\n` +
      `${languageInstruction(locale)}`
    );
  },
  submitLabel: { id: "Rancang Algoritma", en: "Plan Algorithm" },
  outputTitle: { id: "Rencana Algoritma", en: "Algorithm Plan" },
};

const flashcardGenerator: ToolPromptConfig = {
  fields: [
    {
      name: "notes",
      type: "textarea",
      required: true,
      label: { id: "Catatan / Topik", en: "Notes / Topic" },
      placeholder: {
        id: "Tempel catatan atau tulis topik yang ingin dibuat kartu belajar...",
        en: "Paste notes or write a topic for your flashcards...",
      },
    },
    {
      name: "count",
      type: "slider",
      min: 3,
      max: 10,
      step: 1,
      defaultValue: 5,
      label: { id: "Jumlah Kartu", en: "Number of Cards" },
    },
    {
      name: "difficulty",
      type: "select",
      defaultValue: "Basic",
      label: { id: "Tingkat", en: "Difficulty" },
      options: [
        { value: "Basic", label: { id: "Dasar", en: "Basic" } },
        { value: "Intermediate", label: { id: "Menengah", en: "Intermediate" } },
        { value: "Advanced", label: { id: "Lanjut", en: "Advanced" } },
      ],
    },
  ],
  examples: [
    {
      label: { id: "Siklus air", en: "The water cycle" },
      values: {
        notes: "Penguapan, kondensasi, presipitasi, pengumpulan air.",
        count: 5,
        difficulty: "Basic",
      },
      valuesEn: {
        notes: "Evaporation, condensation, precipitation, water collection.",
        count: 5,
        difficulty: "Basic",
      },
    },
    {
      label: { id: "Dasar Python", en: "Python basics" },
      values: {
        notes: "Variabel, tipe data, if-else, loop, fungsi",
        count: 6,
        difficulty: "Intermediate",
      },
      valuesEn: {
        notes: "Variables, data types, if-else, loops, functions",
        count: 6,
        difficulty: "Intermediate",
      },
    },
  ],
  buildPrompt: (v, locale) =>
    `Create ${num(v, "count", 5)} ${str(v, "difficulty").toLowerCase()}-level flashcards from the ` +
    `material below.\n\nMATERIAL:\n${str(v, "notes")}\n\n` +
    `Format each card as:\n### Card N\n**Front (Question):** ...\n**Back (Answer):** ...\n` +
    `**Memory tip:** ...\n\nMake questions clear, varied, and faithful to the source material.\n` +
    languageInstruction(locale),
  submitLabel: { id: "Buat Kartu Belajar", en: "Generate Flashcards" },
  outputTitle: { id: "Kartu Belajar", en: "Flashcards" },
  loadingLabel: { id: "Menyusun kartu...", en: "Building cards..." },
};

export const promptConfigsB: Record<string, ToolPromptConfig> = {
  "grammar-coach": grammarCoach,
  "fact-check-detective": factCheckDetective,
  "bias-analyzer": biasAnalyzer,
  "sentiment-explorer": sentimentExplorer,
  "algorithm-planner": algorithmPlanner,
  "flashcard-generator": flashcardGenerator,
};
