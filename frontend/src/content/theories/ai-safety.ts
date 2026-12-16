import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "ai-safety",
  title: {
    id: "Keamanan AI dan Pengawasan Manusia",
    en: "AI Safety and Human Oversight",
  },
  description: {
    id: "Mengenali berbagai kegagalan sistem AI, memahami pentingnya pengawasan manusia yang bermakna, serta prinsip tata kelola dan kebiasaan aman dalam memakai AI.",
    en: "Recognise the different ways AI systems fail, understand why meaningful human oversight matters, and learn governance principles and safe habits for using AI.",
  },
  category: "ethics",
  phases: ["E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "what-is-ai-safety",
      title: {
        id: "Apa yang Dimaksud Keamanan AI?",
        en: "What Does AI Safety Mean?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Keamanan AI adalah upaya memastikan sistem AI bekerja sesuai maksud, tidak membahayakan orang, dan tetap dapat dikendalikan manusia. Ini mencakup risiko yang muncul dari kesalahan teknis, penyalahgunaan oleh orang jahat, serta dampak jangka panjang bagi masyarakat.",
            en: "AI safety is the effort to ensure AI systems work as intended, do not harm people, and remain under human control. It covers risks from technical errors, misuse by bad actors, and longer-term societal impacts.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Sumber risiko", en: "Source of risk" },
            { id: "Contoh", en: "Example" },
          ],
          rows: [
            [
              { id: "Kecelakaan teknis", en: "Technical accident" },
              {
                id: "Model memberi diagnosis atau perhitungan yang salah namun terdengar yakin",
                en: "A model gives a wrong diagnosis or calculation yet sounds confident",
              },
            ],
            [
              { id: "Penyalahgunaan", en: "Misuse" },
              {
                id: "Pembuatan deepfake, penipuan otomatis, atau penyebaran spam manipulatif",
                en: "Creating deepfakes, automated fraud, or manipulative spam at scale",
              },
            ],
            [
              { id: "Dampak sistemik", en: "Systemic impact" },
              {
                id: "Bias dalam seleksi kerja, konsentrasi kekuasaan pada sedikit penyedia model, jejak lingkungan pusat data",
                en: "Bias in hiring, concentration of power in a few model providers, environmental footprint of data centres",
              },
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Keamanan bukan hanya soal 'AI jahat'",
            en: "Safety is not just about 'evil AI'",
          },
          text: {
            id: "Sebagian besar insiden AI nyata terjadi bukan karena niat jahat, melainkan karena sistem dipakai di luar batas kemampuannya, data yang keliru, atau tidak ada orang yang memeriksa hasil sebelum dipakai mengambil keputusan.",
            en: "Most real AI incidents happen not from malice but because systems are used beyond their limits, data is flawed, or no one checks outputs before decisions are made.",
          },
        },
      ],
    },
    {
      id: "common-failure-modes",
      title: {
        id: "Mode Kegagalan yang Sering Terjadi",
        en: "Common Failure Modes",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Memahami cara sistem AI gagal membantu kita merancang pemeriksaan yang tepat. Berikut pola kegagalan yang paling sering ditemui dalam pemakaian sehari-hari maupun organisasi.",
            en: "Understanding how AI fails helps us design the right checks. Here are the failure patterns most often encountered in daily and organisational use.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Halusinasi: model mengarang fakta, kutipan, atau tautan dengan bahasa yang meyakinkan.",
              en: "Hallucination: the model invents facts, quotations, or links in confident language.",
            },
            {
              id: "Bias: data pelatihan yang timpang membuat keluaran merugikan kelompok tertentu, misalnya dalam penilaian CV atau pinjaman.",
              en: "Bias: skewed training data leads to outputs that disadvantage certain groups, for example in CV screening or loans.",
            },
            {
              id: "Prompt injection: instruksi tersembunyi dalam dokumen atau halaman web membajak perintah pengguna kepada AI.",
              en: "Prompt injection: hidden instructions in a document or web page hijack the user's commands to the AI.",
            },
            {
              id: "Kebocoran data: informasi rahasia yang ditempel ke alat publik tersimpan atau dipakai untuk pelatihan.",
              en: "Data leakage: confidential information pasted into public tools is stored or used for training.",
            },
            {
              id: "Bias otomatisasi: manusia terlalu percaya pada AI sehingga berhenti memeriksa, terutama saat lelah atau tertekan waktu.",
              en: "Automation bias: humans over-trust AI and stop checking, especially when tired or under time pressure.",
            },
          ],
        },
      ],
    },
    {
      id: "human-oversight",
      title: {
        id: "Pengawasan Manusia yang Bermakna",
        en: "Meaningful Human Oversight",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Pengawasan manusia tidak cukup sekadar ada tombol 'setujui'. Pengawasan bermakna berarti seseorang memiliki waktu, kompetensi, informasi, dan kewenangan untuk menolak atau mengubah keputusan AI, serta tahu kepada siapa harus melaporkan kejanggalan.",
            en: "Human oversight is more than a 'approve' button. Meaningful oversight means someone has the time, competence, information, and authority to reject or change an AI decision, and knows whom to escalate concerns to.",
          },
        },
        {
          type: "example",
          title: {
            id: "Contoh: seleksi lamaran kerja",
            en: "Example: job application screening",
          },
          text: {
            id: "Sistem AI menyaring 500 lamaran menjadi 50. Supervisor tidak boleh langsung menolak 450 pelamar tanpa memeriksa kriteria dan sampel. Ia perlu menguji apakah kandidat dengan latar belakang pendidikan berbeda dinilai adil dan mendokumentasikan alasan keputusan akhir.",
            en: "An AI system narrows 500 applications to 50. A supervisor must not reject 450 applicants without reviewing criteria and samples. They need to test whether candidates from different educational backgrounds are scored fairly and document the reasons for final decisions.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Human in the loop: manusia memutuskan setiap kasus berkonsekuensi penting, seperti diagnosis atau sanksi akademik.",
              en: "Human in the loop: a person decides each high-stakes case, such as a diagnosis or academic sanction.",
            },
            {
              id: "Human on the loop: manusia memantau alur kerja otomatis secara berkala dan bisa menghentikannya.",
              en: "Human on the loop: a person monitors an automated workflow periodically and can halt it.",
            },
            {
              id: "Eskalasi: jalur jelas untuk melaporkan keluaran AI yang aneh, tidak adil, atau berbahaya.",
              en: "Escalation: a clear channel to report AI outputs that are odd, unfair, or harmful.",
            },
          ],
        },
      ],
    },
    {
      id: "governance-and-habits",
      title: {
        id: "Tata Kelola dan Kebiasaan Aman",
        en: "Governance and Safe Habits",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Pada tingkat organisasi, keamanan AI membutuhkan kebijakan tertulis: data apa yang boleh dimasukkan, keputusan apa yang tidak boleh sepenuhnya otomatis, siapa yang bertanggung jawab, dan bagaimana insiden dicatat. Di Indonesia, pemrosesan data pribadi tunduk pada UU PDP.",
            en: "At organisational level, AI safety needs written policies: what data may be entered, which decisions cannot be fully automated, who is accountable, and how incidents are logged. In Indonesia, personal data processing falls under the PDP Law.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Uji sebelum dipakai: coba sistem pada kasus sulit dan kelompok berbeda, bukan hanya contoh yang mudah.",
              en: "Test before deploying: try the system on hard cases and different groups, not just easy examples.",
            },
            {
              id: "Beri tahu pengguna: orang berhak tahu kapan AI dipakai dan bagaimana keputusan dapat ditinjau manusia.",
              en: "Inform users: people deserve to know when AI is used and how decisions can be reviewed by a human.",
            },
            {
              id: "Batasi data: masukkan hanya data yang diperlukan dan jangan pernah data spesifik tanpa dasar hukum.",
              en: "Limit data: enter only necessary data and never specific personal data without a legal basis.",
            },
            {
              id: "Catat dan tinjau: simpan log keputusan, keluhan, dan perbaikan untuk dievaluasi berkala.",
              en: "Log and review: keep records of decisions, complaints, and fixes for periodic evaluation.",
            },
            {
              id: "Siapkan rencana saat gagal: tentukan cara menghentikan sistem dan memberi tahu pihak terdampak.",
              en: "Plan for failure: decide how to shut down the system and notify affected parties.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Keputusan berat tidak boleh diserahkan penuh",
            en: "High-stakes decisions must not be fully delegated",
          },
          text: {
            id: "Jangan pernah membiarkan AI menjadi satu-satunya penentu dalam hal kesehatan, kebebasan, keuangan, atau masa depan seseorang. Selalu ada jalur banding yang diperiksa manusia yang kompeten.",
            en: "Never let AI be the sole decider on someone's health, liberty, finances, or future. Always keep an appeal route reviewed by a competent human.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Keamanan AI mencakup kegagalan teknis, penyalahgunaan, dan dampak sistemik seperti bias serta konsentrasi kekuasaan.",
      en: "AI safety spans technical failures, misuse, and systemic impacts such as bias and concentration of power.",
    },
    {
      id: "Mode kegagalan umum meliputi halusinasi, bias, prompt injection, kebocoran data, dan bias otomatisasi.",
      en: "Common failure modes include hallucination, bias, prompt injection, data leakage, and automation bias.",
    },
    {
      id: "Pengawasan manusia bermakna menuntut waktu, kompetensi, informasi, kewenangan menolak, dan jalur eskalasi yang jelas.",
      en: "Meaningful human oversight requires time, competence, information, authority to reject, and clear escalation paths.",
    },
    {
      id: "Tata kelola yang baik memadukan pengujian, transparansi, pembatasan data sesuai UU PDP, pencatatan, dan rencana kegagalan.",
      en: "Good governance combines testing, transparency, data limits under the PDP Law, logging, and failure plans.",
    },
  ],
  discussion: [
    {
      id: "Mengapa 'manusia hanya menekan tombol setujui' bukan pengawasan yang bermakna? Berikan contoh dari sekolah atau tempat kerja.",
      en: "Why is 'a human just presses approve' not meaningful oversight? Give an example from school or work.",
    },
    {
      id: "Apa tiga kebijakan tertulis yang harus dimiliki sekolah sebelum memakai AI untuk menilai tugas siswa?",
      en: "What three written policies should a school have before using AI to grade student work?",
    },
    {
      id: "Bagaimana Anda mendeteksi dan menolak prompt injection ketika meminta AI merangkum halaman web atau dokumen orang lain?",
      en: "How would you detect and resist prompt injection when asking AI to summarise someone else's web page or document?",
    },
  ],
  relatedToolSlugs: ["bias-analyzer", "debate-partner"],
};

export default article;
