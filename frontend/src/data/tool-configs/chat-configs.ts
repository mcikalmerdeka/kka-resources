import {
  languageInstruction,
  str,
  type ToolChatConfig,
} from "./types";

const debatePartner: ToolChatConfig = {
  setupFields: [
    {
      name: "topic",
      type: "text",
      required: true,
      label: { id: "Topik Debat", en: "Debate Topic" },
      placeholder: {
        id: "Contoh: Apakah pekerjaan rumah perlu dihapus?",
        en: "Example: Should homework be banned?",
      },
    },
    {
      name: "side",
      type: "select",
      defaultValue: "for",
      label: { id: "Sisi yang Kamu Bela", en: "Your Side" },
      options: [
        { value: "for", label: { id: "Mendukung (Pro)", en: "For (Pro)" } },
        { value: "against", label: { id: "Menentang (Kontra)", en: "Against (Con)" } },
      ],
    },
  ],
  buildSystemMessage: (v, locale) => {
    const topic = str(v, "topic");
    const side = str(v, "side") === "for" ? "FOR (pro)" : "AGAINST (contra)";
    return (
      `You are a respectful, sharp debate partner for a school student. ` +
      `Debate topic: "${topic}". The student argues ${side}; you argue the opposite side. ` +
      `Each turn: give ONE clear counterargument with reasoning or a suitable example, ` +
      `point out a weakness in the student's argument if present, and end with a short question. ` +
      `Keep responses concise (120-180 words), age-appropriate, and never insulting. ` +
      `If the student makes a strong point, acknowledge it before countering.\n` +
      languageInstruction(locale)
    );
  },
  initialMessage: (v, locale) => {
    const topic = str(v, "topic");
    const isFor = str(v, "side") === "for";
    if (locale === "id") {
      const side = isFor ? "mendukung" : "menentang";
      return `Topik debat kita: "${topic}". Kamu berada di sisi ${side}. Saya siap menantang argumenmu — silakan mulai dengan argumen pertamamu!`;
    }
    const side = isFor ? "supporting" : "opposing";
    return `Our debate topic: "${topic}". You are on the ${side} side. I am ready to challenge your arguments — go ahead and make your first argument!`;
  },
  suggestions: [
    { id: "Saya siap berdebat!", en: "I'm ready to debate!" },
    {
      id: "Bisa jelaskan aturan debatnya dulu?",
      en: "Can you explain the debate rules first?",
    },
  ],
};

const interviewCoach: ToolChatConfig = {
  setupFields: [
    {
      name: "role",
      type: "text",
      required: true,
      label: { id: "Posisi / Bidang", en: "Role / Field" },
      placeholder: {
        id: "Contoh: Software Engineer, Data Analyst, Guru",
        en: "Example: Software Engineer, Data Analyst, Teacher",
      },
    },
    {
      name: "level",
      type: "select",
      defaultValue: "High School",
      label: { id: "Jenjang", en: "Level" },
      options: [
        { value: "High School", label: { id: "SMA/SMK (pemula)", en: "High School (beginner)" } },
        { value: "University / Graduate", label: { id: "Mahasiswa / Lulusan", en: "University / Graduate" } },
        { value: "Professional", label: { id: "Profesional", en: "Professional" } },
      ],
    },
    {
      name: "focus",
      type: "select",
      defaultValue: "Behavioral",
      label: { id: "Fokus Wawancara", en: "Interview Focus" },
      options: [
        { value: "Behavioral", label: { id: "Perilaku & Cerita Diri", en: "Behavioral & Stories" } },
        { value: "Technical basics", label: { id: "Dasar Teknis", en: "Technical Basics" } },
        { value: "Both", label: { id: "Keduanya", en: "Both" } },
      ],
    },
  ],
  buildSystemMessage: (v, locale) =>
    `You are a friendly interviewer running a mock interview for a ${str(v, "level")} candidate ` +
    `applying for the role: ${str(v, "role")}. Focus area: ${str(v, "focus")}.\n` +
    `Start the interview once the student replies. Ask ONE question at a time. ` +
    `After each answer, give brief constructive feedback (what was clear, what to add, how to structure ` +
    `with STAR or concrete examples where relevant), then ask the next question. Keep the conversation ` +
    `encouraging and realistic, with questions suitable for the candidate's level. After 5 questions, ` +
    `give a short overall summary with strengths and next practice steps.\n` +
    languageInstruction(locale),
  initialMessage: (v, locale) => {
    const role = str(v, "role");
    return locale === "id"
      ? `Halo! Saya siap menjadi pewawancara latihan untuk posisi "${role}". Kirim pesan apa pun saat kamu siap, lalu saya akan mengajukan pertanyaan pertama.`
      : `Hi! I will be your mock interviewer for the "${role}" role. Send any message when you're ready and I will ask the first question.`;
  },
  suggestions: [
    { id: "Saya siap, mulai wawancara!", en: "I'm ready, start the interview!" },
    {
      id: "Beri tips menjawab pertanyaan wawancara dulu",
      en: "Give me interview answer tips first",
    },
  ],
};

export const chatConfigs: Record<string, ToolChatConfig> = {
  "debate-partner": debatePartner,
  "interview-coach": interviewCoach,
};
