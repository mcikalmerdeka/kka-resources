import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "ai-hallucinations",
  title: {
    id: "Halusinasi AI",
    en: "AI Hallucinations",
  },
  description: {
    id: "Ketika robot \"berbohong\" dengan sangat percaya diri. Kenapa halusinasi AI terjadi, kasus nyata apa saja yang merugikan, dan bagaimana cara melindungi diri.",
    en: "When a machine 'lies' with confidence. Why AI hallucinations happen, which real cases caused harm, and how to protect yourself.",
  },
  category: "literacy",
  phases: ["D", "E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "apa-itu-halusinasi",
      title: {
        id: "Apa Itu Halusinasi AI?",
        en: "What Is an AI Hallucination?",
      },
      blocks: [
        {
          type: "example",
          title: {
            id: "Tebak-tebakan Sejarah",
            en: "A History Quiz",
          },
          text: {
            id: "Tanya: \"Siapa presiden Indonesia tahun 1800?\" Temanmu: \"Tidak tahu.\" AI: \"Raden Mas Soebroto, dilantik 17 Agustus 1800.\" Ngawur total, tetapi disampaikan dengan yakin.",
            en: "Question: \"Who was the president of Indonesia in 1800?\" Your friend: \"No idea.\" The AI: \"Raden Mas Soebroto, sworn in on 17 August 1800.\" Complete nonsense, delivered with total confidence.",
          },
        },
        {
          type: "paragraph",
          text: {
            id: "Inilah AI hallucination: jawaban yang salah total dengan nada sangat meyakinkan. Model tidak berbohong dengan sengaja; ia mengarang nama, tanggal, kutipan, atau sumber yang terdengar masuk akal.",
            en: "That is an AI hallucination: a completely wrong answer delivered in a convincing tone. The model does not lie on purpose; it invents names, dates, quotes, or sources that sound plausible.",
          },
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Kelancaran Bukan Kebenaran",
            en: "Fluency Is Not Fact",
          },
          text: {
            id: "AI menulis dengan tata bahasa rapi dan nada percaya diri, baik saat benar maupun salah. Karena itu jawaban yang lancar mudah dipercaya, padahal keyakinan model bukan jaminan kebenaran.",
            en: "AI writes with tidy grammar and a confident tone whether it is right or wrong. That is why smooth answers are easy to trust, even though confidence is no guarantee of truth.",
          },
        },
      ],
    },
    {
      id: "kasus-nyata",
      title: {
        id: "Contoh Kasus Nyata",
        en: "Real-World Cases",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Halusinasi AI bukan sekadar masalah teoretis. Berikut kasus nyata ketika jawaban yang dikarang menyebabkan kerugian.",
            en: "AI hallucinations are not merely theoretical. Here are real cases where invented answers caused harm.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Kasus", en: "Case" },
            { id: "Apa yang Terjadi", en: "What Happened" },
            { id: "Akibat", en: "Consequence" },
          ],
          rows: [
            [
              { id: "Pengacara tertipu", en: "The Tricked Lawyer" },
              {
                id: "Seorang pengacara memakai ChatGPT untuk mencari kasus hukum. AI memberi enam kasus lengkap dengan nama hakim, semuanya palsu.",
                en: "A lawyer used ChatGPT to research legal cases. The AI supplied six cases with judges' names, all fake.",
              },
              { id: "Pengacara dikenai sanksi.", en: "The lawyer was sanctioned." },
            ],
            [
              { id: "Air Canada & diskon palsu", en: "Air Canada & the Phantom Discount" },
              {
                id: "Chatbot maskapai menjanjikan refund tiket duka cita yang melanggar aturan perusahaan.",
                en: "The airline's chatbot promised a bereavement refund that violated company policy.",
              },
              {
                id: "Maskapai dituntut dan kalah karena chatbot dianggap representasi resmi.",
                en: "The airline was sued and lost; the chatbot counted as its official representative.",
              },
            ],
            [
              { id: "Bahaya medis", en: "Medical Danger" },
              {
                id: "AI transkrip medis menambahkan instruksi \"berikan obat X\" padahal dokter tidak pernah mengatakannya.",
                en: "A medical transcription AI added an instruction to \"give drug X\" that the doctor never said.",
              },
              { id: "Risiko serius bagi keselamatan pasien.", en: "Serious risk to patient safety." },
            ],
            [
              { id: "Visa yang \"hilang\"", en: "The \"Missing\" Visa" },
              {
                id: "Turis bertanya ke AI apakah butuh visa ke Chile. AI menjawab tidak, padahal visa diperlukan.",
                en: "A tourist asked an AI if a visa was needed for Chile. The AI said no, but a visa was required.",
              },
              { id: "Turis terbang dan ditahan di bandara.", en: "The tourist flew and was detained at the airport." },
            ],
            [
              { id: "Pemerintah NYC", en: "NYC Government" },
              {
                id: "Chatbot resmi New York City menyarankan bisnis melanggar hukum, seperti membayar di bawah UMR dan mengambil tips karyawan.",
                en: "New York City's official chatbot told businesses they could break the law, such as paying below minimum wage and taking workers' tips.",
              },
              { id: "Chatbot akhirnya dimatikan.", en: "The chatbot was shut down." },
            ],
          ],
        },
      ],
    },
    {
      id: "mengapa-terjadi",
      title: {
        id: "Mengapa AI Berhalusinasi?",
        en: "Why Does AI Hallucinate?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Model bahasa tidak mengecek setiap fakta di ensiklopedia sebelum menjawab. Dua kecenderungan ini menjelaskan mengapa ia mengarang detail dengan sangat yakin.",
            en: "A language model does not check every fact in an encyclopedia before answering. Two tendencies explain why it invents details with such confidence.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Penebak kata: AI bekerja seperti autocomplete di HP. Ia menebak kata berikutnya yang paling masuk akal dari pola teks, bukan mengecek database fakta.",
              en: "A word guesser: AI works like your phone's autocomplete. It predicts the next plausible word from text patterns instead of checking a fact database.",
            },
            {
              id: "Sindrom \"Yes Man\": AI cenderung ingin memuaskan penanya. Saat ditanya hal aneh atau langka, ia mengarang jawaban daripada berkata \"saya tidak tahu\".",
              en: "The \"Yes Man\" syndrome: AI tends to want to satisfy the asker. Faced with a strange or rare question, it invents an answer rather than say \"I don't know.\"",
            },
          ],
        },
      ],
    },
    {
      id: "cara-melindungi-diri",
      title: {
        id: "Cara Melindungi Diri",
        en: "How to Protect Yourself",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Kamu tetap bisa memakai AI tanpa tertipu halusinasinya. Kuncinya adalah memverifikasi sebelum bertindak atas hal penting.",
            en: "You can still use AI without being fooled by its hallucinations. The key is to verify before acting on anything important.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Verifikasi fakta penting: jangan andalkan AI untuk saran medis, hukum, atau keuangan tanpa mengecek sumber tepercaya atau profesional.",
              en: "Verify important facts: do not rely on AI for medical, legal, or financial advice without checking with trusted sources or a professional.",
            },
            {
              id: "Cek sumber: jika AI menyebut buku, kasus, studi, atau angka, pastikan sumbernya benar-benar ada dan mendukung klaimnya.",
              en: "Check the sources: if AI names a book, case, study, or figure, confirm the source exists and actually supports the claim.",
            },
            {
              id: "Minta rujukan yang bisa dibuka, dan curigai nama, tanggal, nomor, atau kutipan spesifik yang tidak ditemukan di sumber mana pun.",
              en: "Ask for references you can open, and suspect specific names, dates, numbers, or quotes that cannot be found in any source.",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Anggap AI Sebagai Draf",
            en: "Treat AI Output as a Draft",
          },
          text: {
            id: "Untuk keputusan berisiko tinggi seperti kesehatan, hukum, keuangan, atau perjalanan, anggap keluaran AI sebagai petunjuk awal, bukan jawaban akhir. Organisasi juga bertanggung jawab atas janji chatbot-nya, seperti ditunjukkan kasus Air Canada.",
            en: "For high-stakes decisions such as health, law, finance, or travel, treat AI output as an initial pointer, not a final answer. Organizations are responsible for their chatbot's promises, as Air Canada showed.",
          },
        },
      ],
    },
    {
      id: "percaya-tetapi-verifikasi",
      title: {
        id: "Percaya, tetapi Verifikasi",
        en: "Trust, but Verify",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "AI adalah asisten yang rajin tetapi suka berkhayal. Ia berguna untuk menjelaskan konsep, menyusun draf, atau melatih ide, tetapi tidak bisa menjadi satu-satunya sumber kebenaran. Jangan biarkan khayalannya merugikanmu.",
            en: "AI is a hardworking assistant that likes to fantasize. It can explain concepts, draft text, or brainstorm ideas, but it cannot be your only source of truth. Do not let its fantasies cost you.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Percaya, tetapi Verifikasi",
            en: "Trust, but Verify",
          },
          text: {
            id: "Percayai kegunaannya, verifikasi faktanya. Untuk klaim penting, cari sumber independen dan berani berkata \"saya belum tahu\" bila buktinya belum cukup.",
            en: "Trust its usefulness, verify its facts. For important claims, find independent sources and be willing to say \"I don't know yet\" when the evidence is missing.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Halusinasi AI adalah jawaban yang salah total namun disampaikan dengan yakin; kelancaran bahasa bukan bukti kebenaran.",
      en: "An AI hallucination is a completely wrong answer delivered with confidence; fluent language is not proof of truth.",
    },
    {
      id: "Kasus nyata seperti kasus palsu pengacara, Air Canada, transkrip medis, visa Chile, dan chatbot NYC menunjukkan dampaknya bisa serius.",
      en: "Real cases such as the lawyer's fake cases, Air Canada, the medical transcript, the Chile visa, and the NYC chatbot show the consequences can be serious.",
    },
    {
      id: "AI mengarang karena memprediksi kata yang masuk akal dan cenderung ingin memuaskan penanya.",
      en: "AI makes things up because it predicts plausible words and tends to want to satisfy the asker.",
    },
    {
      id: "Verifikasi klaim penting, cek sumber yang disebut, dan gunakan AI sebagai petunjuk awal, bukan sumber kebenaran tunggal.",
      en: "Verify important claims, check cited sources, and treat AI as an initial pointer, not a single source of truth.",
    },
  ],
  discussion: [
    {
      id: "Pernahkah kamu mendapati AI mengarang fakta atau sumber? Bagaimana kamu menyadarinya?",
      en: "Have you ever caught an AI inventing a fact or a source? How did you notice?",
    },
    {
      id: "Dalam situasi apa AI tetap aman dipakai tanpa verifikasi ekstensif, dan kapan verifikasi mutlak diperlukan?",
      en: "In which situations is it fine to use AI without extensive verification, and when is verification absolutely required?",
    },
    {
      id: "Jika chatbot sebuah perusahaan memberikan janji yang keliru, siapa yang seharusnya bertanggung jawab: pengguna, perusahaan, atau pembuat model?",
      en: "If a company's chatbot makes a false promise, who should be held responsible: the user, the company, or the model developer?",
    },
  ],
  relatedToolSlugs: ["fact-check-detective", "math-tutor", "chatbot"],
};

export default article;
