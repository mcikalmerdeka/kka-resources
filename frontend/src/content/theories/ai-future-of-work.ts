import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "ai-future-of-work",
  title: {
    id: "AI dan Masa Depan Pekerjaan",
    en: "AI and the Future of Work",
  },
  description: {
    id: "Membedakan pekerjaan yang digantikan dan yang diperkuat AI, keterampilan yang makin bernilai, konteks dunia kerja Indonesia, serta cara merencanakan karier di tengah perubahan.",
    en: "Distinguish jobs that AI replaces from jobs it augments, the skills gaining value, the Indonesian labour context, and how to plan a career amid change.",
  },
  category: "society",
  phases: ["E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "automation-vs-augmentation",
      title: {
        id: "Otomatisasi atau Penguatan?",
        en: "Automation or Augmentation?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "AI jarang menggantikan seluruh pekerjaan sekaligus. Yang biasanya terjadi adalah tugas-tugas tertentu di dalam sebuah pekerjaan diotomatiskan, sementara tugas lain justru membutuhkan keterampilan manusia yang lebih kuat. Pertanyaannya bergeser dari 'apakah pekerjaan saya hilang?' menjadi 'tugas mana yang berubah?'.",
            en: "AI rarely replaces a whole occupation at once. What usually happens is that specific tasks inside a job are automated while other tasks demand stronger human skills. The question shifts from 'will my job disappear?' to 'which tasks are changing?'.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Jenis tugas", en: "Task type" },
            { id: "Contoh", en: "Examples" },
            { id: "Kecenderungan", en: "Likely effect" },
          ],
          rows: [
            [
              { id: "Rutin & berbasis pola", en: "Routine & pattern-based" },
              {
                id: "Entri data, transkripsi, ringkasan dokumen, balasan pelanggan standar",
                en: "Data entry, transcription, document summaries, standard customer replies",
              },
              { id: "Diotomatiskan", en: "Automated" },
            ],
            [
              { id: "Analitis & terstruktur", en: "Analytical & structured" },
              {
                id: "Analisis data penjualan, penyusunan draf laporan, pemeriksaan kode dasar",
                en: "Sales data analysis, draft reports, basic code checks",
              },
              { id: "Diperkuat", en: "Augmented" },
            ],
            [
              { id: "Manusiawi & kontekstual", en: "Human & contextual" },
              {
                id: "Negosiasi, perawatan pasien, pengajaran, kepemimpinan, pertanggungjawaban etis",
                en: "Negotiation, patient care, teaching, leadership, ethical accountability",
              },
              { id: "Makin bernilai", en: "More valuable" },
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Pertanyaan yang tepat",
            en: "The right question",
          },
          text: {
            id: "Alih-alih bertanya 'apakah AI bisa melakukan pekerjaan saya?', tanyakan 'bagian mana dari pekerjaan saya yang bisa dibantu AI, dan tanggung jawab apa yang tidak boleh saya lepaskan kepadanya?'.",
            en: "Instead of asking 'can AI do my job?', ask 'which parts of my job can AI assist with, and which responsibilities must I never hand over to it?'.",
          },
        },
      ],
    },
    {
      id: "skills-that-matter",
      title: {
        id: "Keterampilan yang Makin Bernilai",
        en: "Skills That Gain Value",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Ketika jawaban mudah didapat dari model AI, nilai berpindah ke kemampuan merumuskan pertanyaan yang baik, menilai kualitas jawaban, dan mengubahnya menjadi keputusan yang dapat dipertanggungjawabkan.",
            en: "When answers are easy to get from AI models, value shifts to framing good questions, judging the quality of answers, and turning them into accountable decisions.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Literasi AI: memahami cara kerja, keterbatasan, dan risiko halusinasi model.",
              en: "AI literacy: understanding how models work, their limits, and hallucination risks.",
            },
            {
              id: "Berpikir kritis: memeriksa klaim, sumber, dan bias di balik keluaran AI.",
              en: "Critical thinking: checking claims, sources, and biases behind AI output.",
            },
            {
              id: "Pengetahuan domain: AI tidak menggantikan pemahaman mendalam tentang pertanian, hukum, kesehatan, atau akuntansi.",
              en: "Domain knowledge: AI does not replace deep understanding of agriculture, law, health, or accounting.",
            },
            {
              id: "Kolaborasi dan komunikasi: menerjemahkan hasil AI kepada rekan, pelanggan, dan pengambil keputusan.",
              en: "Collaboration and communication: translating AI results for colleagues, customers, and decision-makers.",
            },
            {
              id: "Adaptasi: belajar alat baru secara mandiri dan menilai apakah alat itu benar-benar membantu.",
              en: "Adaptability: learning new tools independently and judging whether they genuinely help.",
            },
          ],
        },
        {
          type: "example",
          title: {
            id: "Contoh: admin toko online",
            en: "Example: an online shop administrator",
          },
          text: {
            id: "Seorang admin yang dulu mengetik balasan satu per satu kini memakai AI untuk draf jawaban. Pekerjaannya bergeser ke menangani keluhan rumit, memeriksa apakah janji AI sesuai kebijakan toko, dan menganalisis pola keluhan untuk memperbaiki produk.",
            en: "An administrator who once typed replies one by one now uses AI for drafts. Their work shifts to handling complex complaints, checking whether AI promises match shop policy, and analysing complaint patterns to improve products.",
          },
        },
      ],
    },
    {
      id: "indonesian-context",
      title: {
        id: "Konteks Dunia Kerja Indonesia",
        en: "The Indonesian Labour Context",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Sebagian besar tenaga kerja Indonesia bekerja di sektor informal dan UMKM, dari pedagang pasar hingga penyedia jasa. Di sinilah AI lebih sering muncul sebagai asisten sederhana—pencatatan keuangan, pemasaran digital, penerjemahan—daripada sebagai pengganti robot.",
            en: "Most of Indonesia's workforce is in the informal sector and MSMEs, from market traders to service providers. Here AI more often shows up as a simple assistant—bookkeeping, digital marketing, translation—than as a robot replacement.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "UMKM: AI membantu membuat katalog, membalas chat pelanggan, dan membaca laporan keuangan sederhana.",
              en: "MSMEs: AI helps create catalogs, answer customer chats, and read simple financial reports.",
            },
            {
              id: "Jasa dan kreatif: penulis, desainer, dan penerjemah memakai AI sebagai partner draf, sementara klien makin menuntut kualitas dan orisinalitas.",
              en: "Services and creative work: writers, designers, and translators use AI as a drafting partner while clients demand more quality and originality.",
            },
            {
              id: "Pekerjaan baru: muncul peran seperti pemberi label data, penguji kualitas model, spesialis otomatisasi alur kerja, dan auditor konten AI.",
              en: "New roles: roles such as data labellers, model quality testers, workflow automation specialists, and AI content auditors are emerging.",
            },
            {
              id: "Kesenjangan akses: internet tidak merata dan bahasa daerah kurang terwakili, sehingga manfaat AI bisa timpang antarwilayah.",
              en: "Access gaps: uneven internet and under-represented local languages mean AI benefits can be uneven across regions.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Waspadai janji berlebihan",
            en: "Beware of overblown promises",
          },
          text: {
            id: "Pelatihan atau platform yang menjanjikan 'langsung kaya dengan AI' patut dicurigai. Keterampilan digital dibangun bertahap melalui praktik nyata, bukan sertifikat instan.",
            en: "Training programmes or platforms promising 'get rich quick with AI' deserve suspicion. Digital skills are built gradually through real practice, not instant certificates.",
          },
        },
      ],
    },
    {
      id: "navigating-change",
      title: {
        id: "Menyiapkan Diri Menghadapi Perubahan",
        en: "Preparing Yourself for Change",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Menghadapi perubahan kerja bukan tentang menebak alat apa yang populer tahun depan, melainkan membangun kebiasaan belajar yang tahan waktu dan sikap etis dalam memakai teknologi.",
            en: "Facing workplace change is not about guessing which tool will be popular next year; it is about building durable learning habits and an ethical stance toward technology.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Petakan tugas pekerjaan atau studimu saat ini, lalu tandai mana yang rutin dan mana yang menuntut pertimbangan manusia.",
              en: "Map the tasks in your current work or studies, then mark which are routine and which need human judgement.",
            },
            {
              id: "Pilih satu alat AI yang relevan dan kuasai secara mendalam, termasuk cara memeriksa kesalahannya.",
              en: "Pick one relevant AI tool and master it deeply, including how to check its errors.",
            },
            {
              id: "Bangun portofolio nyata: proyek kecil, catatan proses, dan hasil yang bisa ditunjukkan kepada orang lain.",
              en: "Build a real portfolio: small projects, process notes, and outcomes you can show others.",
            },
            {
              id: "Jaga jaringan profesional dan cari mentor yang mau memberi umpan balik jujur.",
              en: "Maintain professional networks and seek mentors who give honest feedback.",
            },
            {
              id: "Selalu tanyakan dampak etis: siapa yang diuntungkan, siapa yang bisa dirugikan, dan siapa yang bertanggung jawab.",
              en: "Always ask about ethical impact: who benefits, who could be harmed, and who is accountable.",
            },
          ],
        },
        {
          type: "example",
          title: {
            id: "Contoh: lulusan SMK menuju kerja",
            en: "Example: a vocational graduate entering work",
          },
          text: {
            id: "Lulusan SMK akuntansi yang menguasai spreadsheet dan satu alat AI untuk rekonsiliasi sederhana lebih bernilai bagi kantor kecil daripada yang hanya bisa mengetik cepat, karena ia bisa memeriksa selisih dan menjelaskan temuannya kepada pemilik usaha.",
            en: "An accounting vocational graduate who masters spreadsheets and one AI tool for simple reconciliation is more valuable to a small office than a fast typist, because they can investigate discrepancies and explain findings to the business owner.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "AI umumnya mengubah komposisi tugas dalam pekerjaan, bukan menghapus seluruh profesi sekaligus.",
      en: "AI generally reshapes the mix of tasks within jobs rather than erasing whole occupations at once.",
    },
    {
      id: "Nilai berpindah ke literasi AI, berpikir kritis, pengetahuan domain, komunikasi, dan kemampuan beradaptasi.",
      en: "Value shifts toward AI literacy, critical thinking, domain knowledge, communication, and adaptability.",
    },
    {
      id: "Di Indonesia, AI paling berdampak di UMKM dan sektor informal sebagai asisten, sementara peran baru seperti pelabel data dan penguji kualitas bermunculan.",
      en: "In Indonesia, AI has the most impact in MSMEs and the informal sector as an assistant, while new roles such as data labellers and quality testers emerge.",
    },
    {
      id: "Kesiapan kerja dibangun lewat pemetaan tugas, penguasaan alat yang mendalam, portofolio nyata, dan pertimbangan etis.",
      en: "Career readiness is built through task mapping, deep tool mastery, real portfolios, and ethical judgement.",
    },
  ],
  discussion: [
    {
      id: "Sebutkan tiga tugas dalam pekerjaan impian Anda yang mungkin dibantu AI dan tiga tugas yang tetap menuntut manusia.",
      en: "Name three tasks in your dream job that AI might assist with and three that will still require humans.",
    },
    {
      id: "Bagaimana pelaku UMKM di daerah Anda bisa memanfaatkan AI tanpa kehilangan kepercayaan pelanggan?",
      en: "How could an MSME in your area use AI without losing customer trust?",
    },
    {
      id: "Jika AI menghasilkan draf laporan Anda, siapa yang bertanggung jawab bila ada kesalahan data di dalamnya?",
      en: "If AI drafts your report, who is accountable when it contains a data error?",
    },
  ],
  relatedToolSlugs: ["interview-coach", "algorithm-planner"],
};

export default article;
