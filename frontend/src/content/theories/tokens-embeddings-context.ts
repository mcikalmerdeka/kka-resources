import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "tokens-embeddings-context",
  title: {
    id: "Token, Embedding, dan Jendela Konteks",
    en: "Tokens, Embeddings, and Context Windows",
  },
  description: {
    id: "Pelajari bagaimana teks dipecah menjadi token, bagaimana makna direpresentasikan sebagai embedding, dan mengapa jendela konteks penting bagi kinerja model bahasa.",
    en: "Learn how text is split into tokens, how meaning is represented as embeddings, and why the context window matters for language model performance.",
  },
  category: "fundamentals",
  phases: ["D", "E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "tokens",
      title: {
        id: "Token: Satuan Bacaan Model",
        en: "Tokens: The Units Models Read",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Model bahasa tidak membaca huruf satu per satu atau kata utuh, melainkan token: potongan teks yang bisa berupa kata pendek, bagian dari kata panjang, angka, atau tanda baca. Sebuah kalimat dipecah oleh tokenizer menjadi deretan token, lalu setiap token diubah menjadi angka yang dapat diproses model. Jumlah token menentukan biaya, kecepatan, dan panjang teks yang bisa ditangani.",
            en: "Language models do not read letters one by one or whole words, but tokens: pieces of text that can be short words, parts of longer words, numbers, or punctuation. A sentence is split by a tokenizer into a sequence of tokens, and each token is turned into numbers the model can process. Token count determines cost, speed, and how much text can be handled.",
          },
        },
        {
          type: "example",
          title: {
            id: "Contoh pemecahan token (perkiraan)",
            en: "Example token split (approximate)",
          },
          text: {
            id: "Teks 'Kecerdasan artifisial' dapat terpecah menjadi potongan seperti 'Kec|erd|asan' dan 'artif|isial', sedangkan 'unbelievable' menjadi 'un|believ|able'. Kata pendek dan umum seperti 'yang' atau 'the' sering menjadi satu token. Pecahan sebenarnya berbeda untuk setiap tokenizer, dan kata panjang atau jarang di bahasa Indonesia cenderung memakai lebih banyak token.",
            en: "The text 'Kecerdasan artifisial' may split into pieces like 'Kec|erd|asan' and 'artif|isial', while 'unbelievable' becomes 'un|believ|able'. Short, common words like 'the' or 'yang' often stay as one token. Actual splits differ by tokenizer, and long or rare words in Indonesian tend to use more tokens.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Kenapa token penting?",
            en: "Why tokens matter",
          },
          text: {
            id: "Jumlah token memengaruhi biaya, kecepatan, dan batas panjang teks. Gunakan Token Playground untuk melihat perkiraan pecahan, lalu bandingkan kalimat yang sama dalam bahasa Indonesia dan Inggris.",
            en: "Token count affects cost, speed, and text length limits. Use the Token Playground to see approximate splits, then compare the same sentence in Indonesian and English.",
          },
        },
      ],
    },
    {
      id: "embeddings",
      title: {
        id: "Embedding: Makna sebagai Angka",
        en: "Embeddings: Meaning as Numbers",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Embedding adalah representasi teks sebagai vektor angka yang ditata dalam ruang dimensi tinggi. Kata atau kalimat yang maknanya mirip memiliki vektor yang berdekatan, sedangkan yang tidak berkaitan berjauhan. Kedekatan ini biasanya diukur dengan kemiripan kosinus (cosine similarity), yang bernilai mendekati 1 untuk makna yang sangat mirip dan mendekati 0 untuk yang tidak berkaitan.",
            en: "An embedding is a representation of text as a vector of numbers placed in a high-dimensional space. Words or sentences with similar meanings have vectors that sit close together, while unrelated ones are far apart. This closeness is usually measured with cosine similarity, which is close to 1 for very similar meanings and close to 0 for unrelated ones.",
          },
        },
        {
          type: "example",
          title: {
            id: "Contoh vektor sederhana (3 dimensi)",
            en: "Simple 3-dimensional vector example",
          },
          text: {
            id: "'kucing' = [0.80, 0.20, 0.90]; 'anak kucing' = [0.78, 0.25, 0.86]; 'buku' = [0.10, 0.90, 0.20]. Vektor 'kucing' dan 'anak kucing' sangat dekat sehingga mirip maknanya, sedangkan 'buku' jauh. Angka tiga dimensi ini hanya ilustrasi; model nyata memakai ratusan hingga ribuan dimensi.",
            en: "'kucing' (cat) = [0.80, 0.20, 0.90]; 'anak kucing' (kitten) = [0.78, 0.25, 0.86]; 'buku' (book) = [0.10, 0.90, 0.20]. The vectors for 'cat' and 'kitten' are very close, so their meanings are similar, while 'book' is far away. These three-dimensional numbers are only an illustration; real models use hundreds to thousands of dimensions.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Aspek", en: "Aspect" },
            { id: "Pencarian kata kunci", en: "Keyword search" },
            { id: "Pencarian embedding (semantik)", en: "Embedding (semantic) search" },
          ],
          rows: [
            [
              { id: "Cara mencocokkan", en: "How it matches" },
              {
                id: "Kata yang sama persis",
                en: "Exact identical words",
              },
              {
                id: "Kemiripan makna lewat vektor",
                en: "Meaning similarity via vectors",
              },
            ],
            [
              { id: "Contoh kueri", en: "Example query" },
              {
                id: "'hewan berbulu yang mengeong' jarang menemukan 'kucing'",
                en: "'furry animal that meows' rarely finds 'cat'",
              },
              {
                id: "Tetap menemukan 'kucing' karena maknanya dekat",
                en: "Still finds 'cat' because the meaning is close",
              },
            ],
            [
              { id: "Kelebihan", en: "Strength" },
              {
                id: "Cepat dan tepat untuk istilah teknis",
                en: "Fast and precise for technical terms",
              },
              {
                id: "Tahan terhadap sinonim dan parafrase",
                en: "Robust to synonyms and paraphrasing",
              },
            ],
            [
              { id: "Keterbatasan", en: "Limitation" },
              {
                id: "Melewatkan sinonim",
                en: "Misses synonyms",
              },
              {
                id: "Kurang terduga, bergantung pada kualitas model embedding",
                en: "Less predictable, depends on embedding model quality",
              },
            ],
          ],
        },
      ],
    },
    {
      id: "context-window",
      title: {
        id: "Jendela Konteks",
        en: "The Context Window",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Jendela konteks (context window) adalah jumlah maksimum token yang dapat 'dilihat' model dalam satu permintaan. Yang dihitung bukan hanya pesanmu, tetapi juga instruksi sistem, riwayat percakapan, dokumen yang ditempel, dan jawaban yang sedang dihasilkan model. Jika totalnya melewati batas, bagian paling lama biasanya dipotong atau permintaan ditolak.",
            en: "The context window is the maximum number of tokens a model can 'see' in a single request. It counts not only your message, but also system instructions, conversation history, pasted documents, and the answer the model is generating. If the total exceeds the limit, the oldest parts are usually dropped or the request is rejected.",
          },
        },
        {
          type: "example",
          title: {
            id: "Contoh anggaran konteks",
            en: "Context budget example",
          },
          text: {
            id: "Misalkan jendela konteks 8.000 token. Instruksi sistem memakai 200 token, riwayat obrolan 2.000 token, dokumen yang kamu tempel 5.300 token, dan pesanmu 100 token. Totalnya 7.600 token, sehingga tersisa hanya sekitar 400 token untuk jawaban model. Jika jawaban butuh lebih panjang, sebagian riwayat lama bisa terdorong keluar.",
            en: "Suppose the context window is 8,000 tokens. System instructions use 200 tokens, chat history 2,000 tokens, a document you pasted 5,300 tokens, and your message 100 tokens. The total is 7,600 tokens, leaving only about 400 tokens for the model's answer. If the answer needs to be longer, some older history may be pushed out.",
          },
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Konteks bukan ingatan permanen",
            en: "Context is not permanent memory",
          },
          text: {
            id: "Model tidak otomatis mengingat percakapan lama di luar konteks yang dikirim ulang. Mulailah percakapan baru saat topik berganti, dan jangan menempelkan data pribadi atau rahasia ke dalam konteks.",
            en: "A model does not automatically remember old conversations beyond the context that is sent again. Start a new conversation when the topic changes, and never paste personal or confidential data into the context.",
          },
        },
      ],
    },
    {
      id: "attention",
      title: {
        id: "Attention: Menghubungkan Token yang Penting",
        en: "Attention: Connecting Relevant Tokens",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Arsitektur transformer di balik LLM memakai mekanisme attention agar setiap token dapat menimbang seberapa penting token lain di seluruh jendela konteks. Pada kalimat 'Kucing itu mengejar tikus karena ia lapar', kata 'ia' perlu dipahami sebagai 'kucing'. Attention memberi bobot besar pada token 'Kucing' dan 'lapar', sehingga makna kalimat dapat ditangkap.",
            en: "The transformer architecture behind LLMs uses an attention mechanism so each token can weigh how important other tokens are across the whole context window. In the sentence 'The cat chased the mouse because it was hungry', the word 'it' must be understood as 'the cat'. Attention gives large weight to the tokens 'cat' and 'hungry', so the sentence's meaning can be captured.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Menyelesaikan rujukan kata ganti seperti 'ia', 'itu', atau 'mereka' berdasarkan konteks kalimat.",
              en: "Resolving pronoun references like 'it', 'that', or 'they' based on sentence context.",
            },
            {
              id: "Membedakan makna kata yang sama sesuai konteks, misalnya 'bunga' (tanaman) dan 'bunga' (uang).",
              en: "Distinguishing the meaning of the same word by context, for example 'bank' (river) and 'bank' (money).",
            },
            {
              id: "Menangkap hubungan antar-kalimat yang berjauhan, seperti definisi di awal paragraf yang dirujuk di akhir.",
              en: "Capturing relationships across distant sentences, such as a definition at the start of a paragraph referenced at the end.",
            },
          ],
        },
      ],
    },
    {
      id: "practical",
      title: {
        id: "Dampak Praktis bagi Pengguna",
        en: "Practical Impact for Users",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Memahami token, embedding, dan jendela konteks membantumu memakai AI secara lebih hemat dan akurat: kirim hanya konteks yang relevan, minta jawaban ringkas, dan pecah dokumen yang sangat panjang menjadi beberapa bagian.",
            en: "Understanding tokens, embeddings, and context windows helps you use AI more efficiently and accurately: send only relevant context, ask for concise answers, and split very long documents into several parts.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Ringkas dokumen panjang sebelum dikirim; gunakan Text Summarizer untuk mengambil inti tiap bagian.",
              en: "Summarize long documents before sending them; use the Text Summarizer to extract the core of each section.",
            },
            {
              id: "Letakkan instruksi penting di awal atau akhir pesan agar tidak tenggelam di tengah konteks panjang.",
              en: "Place key instructions at the start or end of your message so they do not get lost in the middle of long context.",
            },
            {
              id: "Mulai percakapan baru ketika topik berganti agar konteks tetap fokus dan cepat.",
              en: "Start a fresh conversation when the topic changes so the context stays focused and fast.",
            },
            {
              id: "Gunakan bahasa yang jelas dan langsung; kalimat yang efisien menghemat token dan mengurangi kebingungan.",
              en: "Use clear, direct language; efficient sentences save tokens and reduce confusion.",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Eksperimen kecil",
            en: "A small experiment",
          },
          text: {
            id: "Buka Token Playground, masukkan paragraf panjang dan versi ringkasnya, lalu bandingkan perkiraan jumlah token. Perhatikan bagaimana ringkasan menghemat ruang konteks untuk informasi yang benar-benar penting.",
            en: "Open the Token Playground, enter a long paragraph and its short version, then compare the approximate token counts. Notice how summarizing saves context space for the information that truly matters.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Model bahasa memproses token, yaitu potongan kata, bagian kata, atau tanda baca, bukan huruf atau kata utuh.",
      en: "Language models process tokens, which are pieces of words, word parts, or punctuation, not letters or whole words.",
    },
    {
      id: "Jumlah token memengaruhi biaya, kecepatan, dan panjang teks; kata panjang dan jarang sering memakai lebih banyak token.",
      en: "Token count affects cost, speed, and text length; long and rare words often use more tokens.",
    },
    {
      id: "Embedding merepresentasikan makna sebagai vektor angka sehingga teks bermakna mirip bisa ditemukan meski kata-katanya berbeda.",
      en: "Embeddings represent meaning as numeric vectors, so texts with similar meanings can be found even when their words differ.",
    },
    {
      id: "Jendela konteks membatasi total token yang bisa dilihat model dalam satu permintaan, termasuk riwayat, dokumen, dan jawaban.",
      en: "The context window limits the total tokens a model can see in one request, including history, documents, and the answer.",
    },
  ],
  discussion: [
    {
      id: "Mengapa kalimat yang sama dalam bahasa Indonesia dan Inggris bisa membutuhkan jumlah token berbeda? Apa dampaknya bagi pengguna?",
      en: "Why can the same sentence in Indonesian and English require a different number of tokens? What impact does that have for users?",
    },
    {
      id: "Jika kamu mencari 'cara belajar yang menyenangkan' di catatan kelas, bagaimana pencarian embedding bisa mengalahkan pencarian kata kunci? Beri contoh.",
      en: "If you search 'fun ways to study' in your class notes, how could embedding search beat keyword search? Give an example.",
    },
    {
      id: "Apa yang terjadi ketika percakapan panjang melebihi jendela konteks? Bagaimana strategi agar informasi penting tidak hilang?",
      en: "What happens when a long conversation exceeds the context window? What strategies keep important information from being lost?",
    },
  ],
  relatedToolSlugs: ["token-playground", "text-summarizer"],
};

export default article;
