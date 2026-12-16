import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "prompt-engineering-basics",
  title: {
    id: "Dasar-Dasar Prompt Engineering",
    en: "Prompt Engineering Basics",
  },
  description: {
    id: "Memahami anatomi prompt yang baik, teknik menyusun instruksi yang jelas, iterasi, dan verifikasi jawaban AI.",
    en: "Understand the anatomy of a good prompt, techniques for writing clear instructions, iteration, and verifying AI answers.",
  },
  category: "literacy",
  phases: ["C", "D", "E", "F"],
  readMinutes: 5,
  sections: [
    {
      id: "what-is-prompt",
      title: {
        id: "Apa Itu Prompt?",
        en: "What Is a Prompt?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Prompt adalah teks atau instruksi yang kita berikan kepada AI untuk memicu jawaban. Prompt bisa berupa pertanyaan singkat, perintah, atau instruksi panjang berisi konteks dan contoh. Kualitas prompt sangat menentukan kualitas jawaban: instruksi yang kabur menghasilkan jawaban generik, sedangkan instruksi yang jelas mengarahkan AI ke jawaban yang relevan dan bisa dipakai.",
            en: "A prompt is the text or instruction we give to an AI to trigger a response. A prompt can be a short question, a command, or a longer instruction containing context and examples. Prompt quality strongly determines answer quality: vague instructions produce generic answers, while clear instructions steer the AI toward relevant, usable answers.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Bukan mantra rahasia",
            en: "Not a secret magic spell",
          },
          text: {
            id: "Prompt engineering adalah keterampilan berkomunikasi secara jelas: menyampaikan tujuan, konteks, dan batasan kepada AI. Tidak ada kata ajaib; yang paling membantu adalah struktur dan kejelasan.",
            en: "Prompt engineering is the skill of communicating clearly: conveying your goal, context, and constraints to the AI. There are no magic words; structure and clarity help most.",
          },
        },
      ],
    },
    {
      id: "anatomy",
      title: {
        id: "Anatomi Prompt yang Baik",
        en: "Anatomy of a Good Prompt",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Prompt yang baik umumnya memuat lima unsur: peran, tugas, konteks, format, dan batasan. Tidak setiap prompt membutuhkan semuanya, tetapi semakin lengkap unsur yang relevan, semakin kecil kemungkinan AI menebak-nebak maksudmu.",
            en: "A good prompt generally contains five elements: role, task, context, format, and constraints. Not every prompt needs all of them, but the more relevant elements you include, the less the AI has to guess your intent.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Unsur", en: "Element" },
            { id: "Fungsi", en: "Purpose" },
            { id: "Contoh", en: "Example" },
          ],
          rows: [
            [
              { id: "Peran", en: "Role" },
              {
                id: "Membentuk sudut pandang dan gaya jawaban",
                en: "Shapes perspective and answer style",
              },
              {
                id: "'Kamu adalah guru IPA SMP.'",
                en: "'You are a middle school science teacher.'",
              },
            ],
            [
              { id: "Tugas", en: "Task" },
              {
                id: "Apa yang harus dikerjakan",
                en: "What must be done",
              },
              {
                id: "'Jelaskan proses fotosintesis.'",
                en: "'Explain photosynthesis.'",
              },
            ],
            [
              { id: "Konteks", en: "Context" },
              {
                id: "Informasi latar yang relevan",
                en: "Relevant background information",
              },
              {
                id: "'Untuk siswa kelas 7 yang baru mengenal energi.'",
                en: "'For 7th graders new to energy.'",
              },
            ],
            [
              { id: "Format", en: "Format" },
              {
                id: "Bentuk keluaran yang diinginkan",
                en: "Desired output shape",
              },
              {
                id: "'Tiga poin, masing-masing maksimal dua kalimat.'",
                en: "'Three points, each at most two sentences.'",
              },
            ],
            [
              { id: "Batasan", en: "Constraints" },
              {
                id: "Batasan isi, gaya, atau panjang",
                en: "Limits on content, style, or length",
              },
              {
                id: "'Hindari istilah rumit dan sertakan satu pertanyaan refleksi.'",
                en: "'Avoid jargon and include one reflection question.'",
              },
            ],
          ],
        },
      ],
    },
    {
      id: "techniques",
      title: {
        id: "Teknik Menyusun Prompt",
        en: "Prompt Writing Techniques",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Beberapa teknik sederhana sangat membantu. Memberi contoh keluaran yang diinginkan (few-shot) membuat format dan gaya lebih mudah diikuti. Untuk soal bertahap, minta AI menyelesaikan langkah demi langkah agar penalarannya bisa diperiksa. Sebutkan juga tingkat pemahaman audiens, dan minta AI bertanya balik jika informasi dari Anda belum lengkap.",
            en: "A few simple techniques help a lot. Giving an example of the desired output (few-shot) makes the format and style easier to follow. For multi-step problems, ask the AI to work step by step so its reasoning can be checked. Also state the audience's level of understanding, and ask the AI to ask clarifying questions if your information is incomplete.",
          },
        },
        {
          type: "example",
          title: {
            id: "Prompt kabur vs prompt terstruktur",
            en: "Vague prompt vs structured prompt",
          },
          text: {
            id: "Kabur: 'Jelaskan machine learning.' Terstruktur: 'Kamu guru informatika. Jelaskan machine learning kepada siswa SMP dalam 3 poin, beri satu contoh filter spam, dan akhiri dengan satu pertanyaan cek pemahaman. Gunakan bahasa sederhana.' Versi kedua memuat peran, tugas, audiens, format, contoh, dan batasan sekaligus.",
            en: "Vague: 'Explain machine learning.' Structured: 'You are an informatics teacher. Explain machine learning to a middle school student in 3 points, give one spam-filter example, and end with one check-for-understanding question. Use simple language.' The second version combines role, task, audience, format, example, and constraints.",
          },
        },
      ],
    },
    {
      id: "iteration-and-verification",
      title: {
        id: "Iterasi dan Verifikasi",
        en: "Iteration and Verification",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Menulis prompt bukan sekali jadi. Setelah membaca jawaban pertama, beri umpan balik yang spesifik, misalnya 'poin kedua terlalu sulit, ganti analoginya dengan sepak bola', lalu minta perbaikan. Kamu juga bisa meminta variasi jawaban atau meminta AI mengujimu dengan pertanyaan. Namun, jawaban yang terdengar meyakinkan belum tentu benar.",
            en: "Writing a prompt is rarely one-and-done. After reading the first answer, give specific feedback, such as 'the second point is too hard, replace the analogy with football', and ask for a revision. You can also request variations or ask the AI to quiz you. However, a confident-sounding answer is not necessarily correct.",
          },
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Periksa sebelum dipakai",
            en: "Verify before you use it",
          },
          text: {
            id: "Selalu periksa angka, perhitungan, kutipan, dan klaim fakta dari sumber lain. Jangan mencantumkan data pribadi, dan ikuti aturan sekolah tentang penggunaan AI dalam tugas.",
            en: "Always check numbers, calculations, quotations, and factual claims against other sources. Do not include personal data, and follow your school's rules on using AI for assignments.",
          },
        },
      ],
    },
    {
      id: "practice",
      title: {
        id: "Berlatih dengan Alat Interaktif",
        en: "Practice with Interactive Tools",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Keterampilan menyusun prompt berkembang lewat latihan dan perbandingan. Coba susun prompt yang sama dengan dua tingkat kejelasan berbeda, lalu bandingkan hasilnya. Catat bagian prompt mana yang paling mengubah kualitas jawaban, dan jadikan itu kebiasaan saat belajar maupun mengerjakan proyek.",
            en: "Prompt writing skills grow through practice and comparison. Try writing the same prompt at two different levels of clarity, then compare the results. Note which part of the prompt changed answer quality the most, and make that a habit when studying or working on projects.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Rumus praktis",
            en: "A practical formula",
          },
          text: {
            id: "Ingat: Peran + Tugas + Konteks + Format + Batasan. Gunakan Prompt Playground untuk menyusunnya langkah demi langkah, lalu lanjutkan percakapan dan perbaiki hasilnya di Chatbot.",
            en: "Remember: Role + Task + Context + Format + Constraints. Use the Prompt Playground to build it step by step, then continue the conversation and refine the result in the Chatbot.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Prompt adalah instruksi yang kita berikan kepada AI; kejelasan prompt sangat memengaruhi relevansi dan kualitas jawaban.",
      en: "A prompt is the instruction we give an AI; prompt clarity strongly affects the relevance and quality of the answer.",
    },
    {
      id: "Prompt yang baik sering memuat peran, tugas, konteks, format, dan batasan yang relevan.",
      en: "A good prompt often includes a role, task, context, format, and relevant constraints.",
    },
    {
      id: "Teknik seperti memberi contoh, meminta langkah demi langkah, dan menyebut audiens membantu mengarahkan jawaban.",
      en: "Techniques such as giving examples, asking for step-by-step work, and naming the audience help steer the answer.",
    },
    {
      id: "Menyusun prompt adalah proses iteratif: beri umpan balik spesifik, minta perbaikan, dan selalu verifikasi fakta penting.",
      en: "Prompting is iterative: give specific feedback, request revisions, and always verify important facts.",
    },
  ],
  discussion: [
    {
      id: "Bandingkan dua prompt untuk tugas yang sama: satu singkat tanpa konteks, satu dengan peran, audiens, dan format. Mengapa hasilnya bisa berbeda?",
      en: "Compare two prompts for the same task: one short with no context, one with a role, audience, and format. Why might the results differ?",
    },
    {
      id: "Bagaimana kamu memberikan umpan balik kepada AI jika jawabannya terlalu sulit, terlalu panjang, atau meleset dari topik?",
      en: "How would you give feedback to an AI if its answer is too hard, too long, or off-topic?",
    },
    {
      id: "Sebutkan tiga jenis klaim dari jawaban AI yang wajib kamu verifikasi sebelum dipakai dalam laporan sekolah.",
      en: "Name three types of claims in an AI answer that you must verify before using them in a school report.",
    },
  ],
  relatedToolSlugs: ["prompt-playground", "chatbot"],
};

export default article;
