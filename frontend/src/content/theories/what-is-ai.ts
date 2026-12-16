import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "what-is-ai",
  title: {
    id: "Apa Itu Kecerdasan Artifisial (AI)?",
    en: "What Is Artificial Intelligence (AI)?",
  },
  description: {
    id: "Mengenal apa itu AI, bagaimana ia belajar dari data, bedanya dengan kecerdasan manusia, dan contohnya dalam kehidupan sehari-hari.",
    en: "Discover what AI is, how it learns from data, how it differs from human intelligence, and examples in everyday life.",
  },
  category: "fundamentals",
  phases: ["C"],
  readMinutes: 4,
  sections: [
    {
      id: "definition",
      title: {
        id: "Mengenal Kecerdasan Artifisial",
        en: "Understanding Artificial Intelligence",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Kecerdasan Artifisial (Artificial Intelligence atau AI) adalah cabang ilmu komputer yang membangun sistem agar dapat melakukan tugas yang biasanya membutuhkan kecerdasan manusia, seperti mengenali gambar, memahami bahasa, menerjemahkan, memberi rekomendasi, dan mengambil keputusan. AI bukan satu teknologi tunggal, melainkan kumpulan metode yang berbeda.",
            en: "Artificial Intelligence (AI) is a branch of computer science that builds systems able to perform tasks that normally require human intelligence, such as recognizing images, understanding language, translating, giving recommendations, and making decisions. AI is not a single technology, but a collection of different methods.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Penerjemah bahasa di ponsel yang mengubah kalimat Indonesia ke Inggris.",
              en: "Language translators on phones that turn Indonesian sentences into English.",
            },
            {
              id: "Filter spam yang memisahkan email penting dari pesan sampah.",
              en: "Spam filters that separate important email from junk messages.",
            },
            {
              id: "Asisten suara yang mengubah ucapan menjadi teks dan menjawab pertanyaan.",
              en: "Voice assistants that turn speech into text and answer questions.",
            },
            {
              id: "Chatbot seperti di laboratorium ini yang menjelaskan konsep dengan bahasa sederhana.",
              en: "Chatbots like the one in this laboratory that explain concepts in simple language.",
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "AI bukan robot berkesadaran",
            en: "AI is not a conscious robot",
          },
          text: {
            id: "AI yang kita pakai sehari-hari adalah AI sempit (narrow AI): ia sangat mahir pada tugas tertentu, tetapi tidak memiliki kesadaran, perasaan, atau keinginan seperti manusia.",
            en: "The AI we use every day is narrow AI: it is very skilled at specific tasks, but it has no consciousness, feelings, or desires like a human.",
          },
        },
      ],
    },
    {
      id: "how-it-learns",
      title: {
        id: "Belajar dari Data, Bukan Aturan Tetap",
        en: "Learning from Data, Not Fixed Rules",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Program biasa bekerja dengan aturan yang ditulis manusia: jika begini, lakukan begitu. Sebaliknya, AI modern belajar dari data. Kita menunjukkan ribuan contoh, lalu sistem mencari pola dan membuat 'aturan' sendiri yang kemudian dipakai untuk menebak hal baru.",
            en: "Ordinary programs work from rules written by humans: if this happens, do that. Modern AI, by contrast, learns from data. We show it thousands of examples, and the system finds patterns and builds its own 'rules', which it then uses to guess new cases.",
          },
        },
        {
          type: "example",
          title: {
            id: "Contoh: mengenali kucing dan anjing",
            en: "Example: recognizing cats and dogs",
          },
          text: {
            id: "Menulis aturan 'kucing punya telinga segitiga' sulit dipakai untuk semua foto. Dengan machine learning, kita memberi 10.000 foto berlabel 'kucing' atau 'anjing'. Model mempelajari pola warna, bentuk telinga, dan mata, lalu memperkirakan label foto baru yang belum pernah dilihatnya.",
            en: "Writing a rule like 'cats have triangle ears' is hard to apply to every photo. With machine learning, we give 10,000 photos labeled 'cat' or 'dog'. The model learns patterns of color, ear shape, and eyes, then predicts the label of a new photo it has never seen.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Aspek", en: "Aspect" },
            { id: "Pemrograman tradisional", en: "Traditional programming" },
            { id: "Machine learning", en: "Machine learning" },
          ],
          rows: [
            [
              { id: "Masukan", en: "Input" },
              { id: "Aturan + data", en: "Rules + data" },
              { id: "Data + contoh jawaban", en: "Data + example answers" },
            ],
            [
              { id: "Hasil", en: "Output" },
              { id: "Jawaban", en: "Answers" },
              { id: "Model (pola/aturan)", en: "A model (patterns/rules)" },
            ],
            [
              { id: "Kelebihan", en: "Strength" },
              {
                id: "Mudah dilacak dan konsisten",
                en: "Traceable and consistent",
              },
              {
                id: "Mampu menangani pola rumit",
                en: "Handles complex patterns",
              },
            ],
            [
              { id: "Risiko", en: "Risk" },
              {
                id: "Kaku pada situasi baru",
                en: "Rigid in new situations",
              },
              {
                id: "Bisa bias atau salah jika datanya kurang",
                en: "Can be biased or wrong if data is poor",
              },
            ],
          ],
        },
      ],
    },
    {
      id: "ai-vs-human",
      title: {
        id: "Kelebihan dan Keterbatasan AI",
        en: "AI's Strengths and Limits",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "AI unggul dalam kecepatan dan konsistensi: ia dapat memeriksa jutaan data dalam hitungan detik, mengenali pola halus, dan bekerja tanpa lelah. Namun AI tidak benar-benar 'memahami' makna seperti manusia. Ia hanya menghitung kemungkinan berdasarkan pola dari data pelatihannya.",
            en: "AI excels at speed and consistency: it can scan millions of data points in seconds, spot subtle patterns, and work without fatigue. But AI does not truly 'understand' meaning the way humans do. It only computes probabilities based on patterns in its training data.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Kuat: mengolah data dalam jumlah besar dan menemukan pola berulang.",
              en: "Strong at: processing huge amounts of data and finding recurring patterns.",
            },
            {
              id: "Kuat: melakukan tugas berulang dengan cepat, seperti transkripsi dan terjemahan awal.",
              en: "Strong at: doing repetitive tasks quickly, such as transcription and first-pass translation.",
            },
            {
              id: "Lemah: dapat mengarang jawaban yang terdengar meyakinkan tetapi salah (halusinasi).",
              en: "Weak at: it can invent answers that sound convincing but are wrong (hallucination).",
            },
            {
              id: "Lemah: tidak memiliki akal sehat atau pengalaman nyata, sehingga bisa gagal pada situasi tak biasa.",
              en: "Weak at: it lacks common sense or real-world experience, so it can fail in unusual situations.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Selalu periksa kembali",
            en: "Always double-check",
          },
          text: {
            id: "Karena AI bisa salah dengan percaya diri, jadikan ia teman berpikir, bukan sumber kebenaran tunggal. Cocokkan informasi penting dengan buku, guru, atau sumber terpercaya.",
            en: "Because AI can be confidently wrong, treat it as a thinking partner, not a single source of truth. Check important information against books, teachers, or trusted sources.",
          },
        },
      ],
    },
    {
      id: "everyday-ai",
      title: {
        id: "AI di Sekitar Kita",
        en: "AI Around Us",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Tanpa disadari, kita bertemu AI berkali-kali setiap hari: keyboard ponsel yang menebak kata berikutnya, aplikasi peta yang memilih rute tercepat, rekomendasi video, filter kamera, hingga chatbot belajar. Sistem ini bekerja karena dilatih dengan data dalam jumlah besar.",
            en: "Without noticing it, we meet AI many times a day: phone keyboards that predict the next word, map apps that choose the fastest route, video recommendations, camera filters, and learning chatbots. These systems work because they are trained on huge amounts of data.",
          },
        },
        {
          type: "example",
          title: {
            id: "Coba sendiri",
            en: "Try it yourself",
          },
          text: {
            id: "Tanyakan 'Apa itu kecerdasan artifisial?' kepada Chatbot, lalu minta Concept Simplifier menjelaskan istilah seperti 'algoritma' atau 'data pelatihan' dengan analogi sehari-hari. Bandingkan kedua jawaban dan catat bagian yang belum kamu pahami.",
            en: "Ask 'What is artificial intelligence?' to the Chatbot, then ask the Concept Simplifier to explain terms like 'algorithm' or 'training data' using everyday analogies. Compare both answers and note any parts you still do not understand.",
          },
        },
      ],
    },
    {
      id: "responsible-use",
      title: {
        id: "Menggunakan AI secara Bertanggung Jawab",
        en: "Using AI Responsibly",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "AI adalah alat bantu yang sangat berguna, tetapi tetap manusia yang bertanggung jawab atas keputusan dan hasil karyanya. Gunakan AI untuk memahami materi, melatih ide, dan memeriksa pekerjaan; jangan menyalin jawabannya mentah-mentah tanpa memahaminya.",
            en: "AI is a very useful tool, but humans remain responsible for their decisions and work. Use AI to understand material, practice ideas, and check your work; do not copy its answers without understanding them.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Jangan memasukkan data pribadi seperti nama lengkap, alamat, atau kata sandi.",
              en: "Do not enter personal data such as full names, addresses, or passwords.",
            },
            {
              id: "Tulis sumber jika kamu mengutip teks dari AI untuk tugas sekolah.",
              en: "Cite the source if you quote AI-generated text for schoolwork.",
            },
            {
              id: "Periksa fakta, angka, dan kutipan sebelum memakainya.",
              en: "Verify facts, numbers, and quotations before using them.",
            },
            {
              id: "Laporkan atau hindari jawaban yang menyinggung atau tidak adil.",
              en: "Report or avoid answers that are offensive or unfair.",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Tips belajar",
            en: "Study tip",
          },
          text: {
            id: "Minta AI menjelaskan dengan cara berbeda, memberi contoh, lalu mengujimu dengan pertanyaan. Cara ini membuat AI membantu pemahamanmu, bukan menggantikan proses berpikirmu.",
            en: "Ask AI to explain things in a different way, give examples, and then quiz you. This way AI supports your understanding instead of replacing your own thinking.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "AI adalah cabang ilmu komputer yang membuat sistem mampu melakukan tugas mirip kecerdasan manusia, seperti memahami bahasa dan mengenali gambar.",
      en: "AI is a branch of computer science that builds systems able to do tasks resembling human intelligence, such as understanding language and recognizing images.",
    },
    {
      id: "AI modern belajar dari data dan pengalaman, bukan hanya mengikuti aturan tetap yang ditulis manusia.",
      en: "Modern AI learns from data and experience, rather than only following fixed rules written by humans.",
    },
    {
      id: "AI sangat cepat dan konsisten, tetapi bisa keliru, berbias, atau berhalusinasi sehingga hasilnya perlu diperiksa.",
      en: "AI is fast and consistent, but it can be wrong, biased, or hallucinate, so its output must be checked.",
    },
    {
      id: "AI sehari-hari adalah AI sempit yang khusus untuk tugas tertentu, bukan mesin berkesadaran seperti di film.",
      en: "Everyday AI is narrow AI specialized for particular tasks, not a conscious machine like in movies.",
    },
  ],
  discussion: [
    {
      id: "Sebutkan tiga contoh AI yang kamu gunakan atau temui minggu ini. Tugas apa yang dibantu oleh masing-masing sistem?",
      en: "Name three examples of AI you used or encountered this week. What task did each system help with?",
    },
    {
      id: "Mengapa AI bisa memberi jawaban yang terdengar benar tetapi sebenarnya salah? Bagaimana kamu akan memeriksanya?",
      en: "Why can AI give answers that sound right but are actually wrong? How would you check them?",
    },
    {
      id: "Apa aturan pribadimu agar penggunaan AI di sekolah tetap jujur dan membantu belajar?",
      en: "What personal rules would keep your use of AI at school honest and helpful for learning?",
    },
  ],
  relatedToolSlugs: ["chatbot", "concept-simplifier"],
};

export default article;
