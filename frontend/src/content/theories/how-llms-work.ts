import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "how-llms-work",
  title: {
    id: "Bagaimana Cara Kerja Model Bahasa Besar (LLM)?",
    en: "How Large Language Models (LLMs) Work",
  },
  description: {
    id: "Memahami cara LLM dilatih dan menghasilkan jawaban, perbedaan training dan inference, prediksi token berikutnya, serta kekuatan dan keterbatasannya.",
    en: "Understand how LLMs are trained and generate answers, the difference between training and inference, next-token prediction, and their strengths and limits.",
  },
  category: "fundamentals",
  phases: ["D", "E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "what-is-llm",
      title: {
        id: "Apa Itu LLM?",
        en: "What Is an LLM?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Model Bahasa Besar (Large Language Model atau LLM) adalah sistem AI yang dilatih dengan teks dalam jumlah sangat besar, seperti buku, artikel, dan halaman web, untuk mengenali pola bahasa dan menghasilkan teks baru. LLM tidak menyimpan salinan seluruh internet di dalamnya; ia menyimpan miliaran angka (parameter) yang mewakili pola hubungan antar-kata dan konsep.",
            en: "A Large Language Model (LLM) is an AI system trained on an enormous amount of text, such as books, articles, and web pages, to recognize language patterns and generate new text. An LLM does not store a copy of the entire internet inside itself; it stores billions of numbers (parameters) that represent patterns of relationships between words and concepts.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "LLM memprediksi, bukan mencari",
            en: "LLMs predict, they do not look up",
          },
          text: {
            id: "Saat menjawab, LLM memprediksi potongan kata berikutnya yang paling mungkin berdasarkan pola dari data pelatihannya. Karena itu jawabannya bisa sangat lancar, tetapi tetap bisa keliru atau mengarang.",
            en: "When answering, an LLM predicts the most likely next piece of text based on patterns from its training data. That is why its answers can be very fluent, yet still be wrong or made up.",
          },
        },
      ],
    },
    {
      id: "training-and-inference",
      title: {
        id: "Training vs Inference",
        en: "Training vs Inference",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Ada dua fase berbeda dalam kehidupan sebuah LLM. Pada fase training (pelatihan), pengembang memberi model teks dalam jumlah masif dan meminta model menebak kata berikutnya. Setiap kali tebakan meleset, bobot (weights) di dalam model disesuaikan sedikit demi sedikit agar prediksinya makin akurat. Pada fase inference (inferensi), model sudah selesai dilatih dan tinggal dipakai: ia membaca prompt kita lalu menghitung jawaban.",
            en: "There are two distinct phases in the life of an LLM. During training, developers feed the model massive amounts of text and ask it to guess the next word. Every time a guess is off, the weights inside the model are adjusted bit by bit so its predictions become more accurate. During inference, the model is already trained and simply gets used: it reads our prompt and computes an answer.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Aspek", en: "Aspect" },
            { id: "Training (Pelatihan)", en: "Training" },
            { id: "Inference (Inferensi)", en: "Inference" },
          ],
          rows: [
            [
              { id: "Tujuan", en: "Goal" },
              {
                id: "Mempelajari bobot dan pola dari data",
                en: "Learn weights and patterns from data",
              },
              {
                id: "Menghasilkan jawaban untuk prompt",
                en: "Produce an answer to a prompt",
              },
            ],
            [
              { id: "Data", en: "Data" },
              {
                id: "Dataset teks raksasa, berbulan-bulan diproses",
                en: "Huge text datasets processed over months",
              },
              {
                id: "Prompt pengguna dan riwayat percakapan",
                en: "The user prompt and conversation history",
              },
            ],
            [
              { id: "Biaya & waktu", en: "Cost & time" },
              {
                id: "Sangat mahal, butuh banyak GPU dan energi",
                en: "Very expensive, needs many GPUs and energy",
              },
              {
                id: "Cepat, hitungan detik per permintaan",
                en: "Fast, seconds per request",
              },
            ],
            [
              { id: "Pelaku", en: "Who does it" },
              { id: "Pengembang model", en: "Model developers" },
              {
                id: "Pengguna atau aplikasi",
                en: "Users or applications",
              },
            ],
          ],
        },
        {
          type: "example",
          title: {
            id: "Analogi belajar bahasa",
            en: "An analogy: learning a language",
          },
          text: {
            id: "Training mirip seseorang yang membaca ribuan buku dan berlatih menulis setiap hari selama bertahun-tahun. Inference mirip saat ia menjawab pertanyaanmu hari ini: ia memakai kemampuan yang sudah terbentuk, tanpa berubah menjadi orang lain setelah satu percakapan.",
            en: "Training is like someone reading thousands of books and practicing writing every day for years. Inference is like that person answering your question today: they use the skills already formed, without becoming a different person after a single conversation.",
          },
        },
      ],
    },
    {
      id: "next-token-prediction",
      title: {
        id: "Memprediksi Token Berikutnya",
        en: "Predicting the Next Token",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "LLM tidak membaca huruf atau kata utuh, melainkan token, yaitu potongan teks yang bisa berupa kata, bagian kata, atau tanda baca. Model melihat urutan token sejauh ini, lalu menghitung peluang token apa yang paling mungkin muncul berikutnya. Token terpilih ditambahkan ke teks, dan proses diulang hingga jawaban selesai.",
            en: "LLMs do not read letters or whole words, but tokens: pieces of text that can be words, word parts, or punctuation. The model looks at the sequence of tokens so far, then calculates the probability of which token is most likely to come next. The chosen token is appended to the text, and the process repeats until the answer is finished.",
          },
        },
        {
          type: "example",
          title: {
            id: "Contoh prediksi",
            en: "Example prediction",
          },
          text: {
            id: "Untuk kalimat 'Ibu pergi ke ...', model mungkin memperkirakan peluang: 'pasar' 45%, 'kantor' 20%, 'warung' 15%, 'luar' 10%, token lain 10%. Model memilih satu token, menyambungkannya ke kalimat, lalu memprediksi token setelahnya. Karena memilih lanjutan yang terdengar masuk akal, model bisa menghasilkan kalimat meyakinkan yang isinya keliru.",
            en: "For the sentence 'The mother went to the ...', the model might estimate: 'market' 45%, 'office' 20%, 'shop' 15%, 'park' 10%, other tokens 10%. The model picks one token, appends it to the sentence, then predicts the token after that. Because it chooses a plausible-sounding continuation, it can produce convincing sentences whose content is wrong.",
          },
        },
      ],
    },
    {
      id: "strengths-limits",
      title: {
        id: "Kekuatan dan Keterbatasan LLM",
        en: "LLM Strengths and Limits",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "LLM sangat berguna untuk meringkas teks, menjelaskan konsep dengan berbagai gaya, membantu menulis draf, menerjemahkan, membuat soal latihan, dan memberi ide awal. Namun LLM tidak memiliki ingatan permanen tentang percakapanmu, tidak selalu tahu peristiwa terbaru setelah masa pelatihannya (knowledge cutoff), dan bisa mengarang fakta, angka, atau kutipan yang tidak ada.",
            en: "LLMs are very useful for summarizing texts, explaining concepts in different styles, helping draft writing, translating, generating practice questions, and offering initial ideas. However, LLMs do not have permanent memory of your conversation, do not always know about recent events after their training period (knowledge cutoff), and can invent facts, numbers, or quotations that do not exist.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Halusinasi: jawaban terdengar yakin tetapi tidak berdasar, terutama untuk angka, nama, dan kutipan.",
              en: "Hallucination: answers sound confident but are unfounded, especially for numbers, names, and quotations.",
            },
            {
              id: "Terbatas pada konteks: model hanya 'melihat' teks yang ada di dalam jendela konteks percakapan saat itu.",
              en: "Limited by context: the model only 'sees' the text inside the conversation's context window at that moment.",
            },
            {
              id: "Bias data: pola yang timpang dalam data pelatihan dapat muncul dalam jawaban model.",
              en: "Data bias: skewed patterns in training data can show up in the model's answers.",
            },
            {
              id: "Bukan sumber kebenaran: LLM tidak menggantikan buku, guru, atau verifikasi langsung.",
              en: "Not a source of truth: an LLM does not replace books, teachers, or direct verification.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Periksa fakta penting",
            en: "Verify important facts",
          },
          text: {
            id: "Selalu periksa ulang angka, tanggal, kutipan, dan saran penting dari sumber terpercaya. Jangan memasukkan data pribadi atau rahasia ke dalam prompt.",
            en: "Always double-check numbers, dates, quotations, and important advice against trusted sources. Never paste personal or confidential data into a prompt.",
          },
        },
      ],
    },
    {
      id: "working-with-llms",
      title: {
        id: "Bekerja Sama dengan LLM",
        en: "Working with LLMs",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Kualitas jawaban sangat dipengaruhi oleh kejelasan prompt. Menyebutkan tujuan, audiens, konteks, dan format yang diinginkan membuat model lebih mudah memberi jawaban yang tepat. Pengaturan tingkat berpikir (thinking effort) juga berpengaruh: semakin tinggi, semakin teliti, tetapi lebih lambat dan memakai lebih banyak token.",
            en: "Answer quality is strongly shaped by prompt clarity. Stating your goal, audience, context, and desired format makes it easier for the model to give a fitting answer. The thinking effort setting also matters: higher effort is more thorough, but slower and uses more tokens.",
          },
        },
        {
          type: "example",
          title: {
            id: "Prompt kabur vs jelas",
            en: "Vague vs clear prompt",
          },
          text: {
            id: "Prompt kabur: 'Jelaskan fotosintesis.' Prompt jelas: 'Kamu guru IPA. Jelaskan fotosintesis untuk siswa kelas 7 dalam 3 poin, sertakan satu analogi memasak dan satu pertanyaan cek pemahaman.' Prompt kedua memberi peran, audiens, format, dan isi yang diminta.",
            en: "Vague prompt: 'Explain photosynthesis.' Clear prompt: 'You are a science teacher. Explain photosynthesis to a 7th-grade student in 3 points, include one cooking analogy and one check-for-understanding question.' The second prompt supplies a role, audience, format, and requested content.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Latih lewat alat interaktif",
            en: "Practice with interactive tools",
          },
          text: {
            id: "Gunakan Chatbot untuk bertanya langsung, Prompt Playground untuk menyusun prompt langkah demi langkah, dan Flashcard Generator untuk mengubah materi menjadi kartu belajar.",
            en: "Use the Chatbot to ask questions directly, the Prompt Playground to build prompts step by step, and the Flashcard Generator to turn material into study cards.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "LLM adalah model bahasa besar yang mempelajari pola dari teks dalam jumlah masif dan menghasilkan teks dengan memprediksi token berikutnya.",
      en: "An LLM is a large language model that learns patterns from massive text and generates text by predicting the next token.",
    },
    {
      id: "Training adalah proses mahal untuk membentuk bobot model, sedangkan inference adalah saat model dipakai menjawab prompt pengguna.",
      en: "Training is the expensive process of shaping a model's weights, while inference is when the trained model is used to answer a user's prompt.",
    },
    {
      id: "Jawaban yang lancar belum tentu benar; LLM bisa berhalusinasi, memiliki knowledge cutoff, dan terbatas oleh jendela konteks.",
      en: "Fluent answers are not necessarily true; LLMs can hallucinate, have a knowledge cutoff, and are limited by their context window.",
    },
    {
      id: "Prompt yang jelas (peran, tugas, audiens, konteks, format) dan verifikasi fakta membuat penggunaan LLM lebih andal.",
      en: "Clear prompts (role, task, audience, context, format) and fact verification make LLM use more reliable.",
    },
  ],
  discussion: [
    {
      id: "Mengapa sebuah LLM bisa memberi jawaban yang sangat meyakinkan tetapi salah? Jelaskan kaitannya dengan prediksi token berikutnya.",
      en: "Why can an LLM give a very convincing but wrong answer? Explain how this relates to next-token prediction.",
    },
    {
      id: "Apa perbedaan pengalaman pengguna saat model sedang training dan saat model melakukan inference?",
      en: "What is the difference for users between when a model is training and when it is performing inference?",
    },
    {
      id: "Ubah satu pertanyaan sederhana menjadi prompt yang lengkap dengan peran, audiens, konteks, dan format. Bagaimana kamu menduga jawabannya akan berubah?",
      en: "Turn one simple question into a complete prompt with a role, audience, context, and format. How would you expect the answer to change?",
    },
  ],
  relatedToolSlugs: ["chatbot", "prompt-playground", "flashcard-generator"],
};

export default article;
