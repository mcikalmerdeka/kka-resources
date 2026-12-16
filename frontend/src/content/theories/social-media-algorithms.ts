import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "social-media-algorithms",
  title: {
    id: "Algoritma Media Sosial",
    en: "Social Media Algorithms",
  },
  description: {
    id: "Mengapa feed TikTok-mu penuh resep masakan sementara punya temanmu penuh game? Bongkar cara kerja algoritma rekomendasi, rahasia tiap platform, dan cara mengambil kendali atas apa yang kamu tonton.",
    en: "Why is your TikTok feed full of cooking recipes while your friend's is full of games? Unpack how recommendation algorithms work, what each platform prioritizes, and how to take back control.",
  },
  category: "digital",
  phases: ["C", "D", "E"],
  readMinutes: 6,
  sections: [
    {
      id: "mengapa-feed-berbeda",
      title: {
        id: "Mengapa Feed-mu Berbeda",
        en: "Why Your Feed Looks Different",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Pernahkah kamu bertanya-tanya kenapa konten di HP-mu berbeda dengan di HP temanmu, padahal aplikasinya sama? Jawabannya adalah algoritma rekomendasi. Setiap kali membuka media sosial, sistem memilih segelintir konten dari jutaan kemungkinan dan mengurutkan mana yang paling mungkin membuatmu terus menonton, mengetuk, dan menggulir.",
            en: "Have you ever wondered why your phone shows different content than your friend's, even on the same apps? The answer is the recommendation algorithm. Each time you open social media, the system picks a handful of posts from millions and ranks what is most likely to keep you watching and scrolling.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Analogi Koki Pribadi",
            en: "The Personal Chef Analogy",
          },
          text: {
            id: "Bayangkan algoritma sebagai koki pribadi. Dia mencatat makanan yang kamu habiskan (tonton sampai akhir), buang (lewati), atau puji (suka atau tonton ulang). Besoknya, dia hanya memasak yang tampaknya kamu nikmati—feed-mu adalah menu itu.",
            en: "Think of the algorithm as a private chef. The chef notes every dish you finish (watch to the end), push away (skip), or praise (like or re-watch). The next day, the chef cooks only what you seemed to enjoy—your feed is that menu.",
          },
        },
      ],
    },
    {
      id: "cara-kerja-algoritma",
      title: {
        id: "Bagaimana Algoritma Bekerja",
        en: "How the Algorithm Works",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Setiap platform merahasiakan rumusnya, tetapi sistem rekomendasi umumnya mengikuti empat langkah yang sama.",
            en: "Platforms keep their formulas secret, but recommendation systems follow the same four-step pipeline.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Inventaris (Stok): mengumpulkan jutaan video dan konten baru yang tersedia di platform.",
              en: "Inventory (Stock): gather the millions of new videos and posts available on the platform.",
            },
            {
              id: "Sinyal: membaca petunjuk dari kamu dan dari konten, misalnya apa yang kamu sukai, tonton sampai habis, lewati, tonton ulang, komentari, atau bagikan.",
              en: "Signals: read clues from you and the content, such as likes, full watches, skips, re-watches, comments, or shares.",
            },
            {
              id: "Prediksi: model AI memperkirakan seberapa besar kemungkinan kamu menonton atau berinteraksi dengan tiap kandidat—misalnya, \"akankah orang ini menonton sampai habis?\"",
              en: "Predictions: an AI model estimates how likely you are to watch or interact with each candidate—for example, 'Will this person watch to the end?'",
            },
            {
              id: "Peringkat (Ranking): kandidat diurutkan dari skor prediksi tertinggi ke terendah. Pemenang di urutan atas itulah yang muncul di layarmu.",
              en: "Ranking: sort candidates by predicted score from highest to lowest. The winners at the top appear on your screen.",
            },
          ],
        },
      ],
    },
    {
      id: "rahasia-setiap-platform",
      title: {
        id: "Rahasia Setiap Platform",
        en: "What Each Platform Optimizes For",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Ketiga platform memakai sinyal dan prediksi, tetapi masing-masing mengejar tujuan berbeda—sehingga video yang sama bisa viral di satu aplikasi dan tenggelam di aplikasi lain.",
            en: "All three platforms use signals and predictions, but each optimizes for a different goal—so one video can go viral on one app and vanish on another.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Platform", en: "Platform" },
            { id: "Fokus Utama", en: "Main Focus" },
            { id: "Sinyal Kunci", en: "Key Signals" },
          ],
          rows: [
            [
              { id: "TikTok (si paling adiktif)", en: "TikTok (the most addictive)" },
              { id: "Watch time (durasi tonton)", en: "Watch time" },
              {
                id: "Menonton sampai habis atau menonton ulang adalah sinyal emas. Jumlah pengikut tidak penting, sehingga akun baru bisa viral jika videonya menahan perhatian.",
                en: "Finishing or re-watching a video is a golden signal. Follower count matters little, so a new account can go viral if the video holds attention.",
              },
            ],
            [
              { id: "YouTube (si paling memuaskan)", en: "YouTube (the most satisfying)" },
              { id: "CTR dan retensi", en: "Click-through rate and retention" },
              {
                id: "Apakah kamu mengklik thumbnail (CTR) dan bertahan menonton (retensi)? Total waktu sesi juga dihitung.",
                en: "Did you click the thumbnail (CTR), and did you keep watching (retention)? Session time counts too.",
              },
            ],
            [
              { id: "Instagram (si paling terhubung)", en: "Instagram (the most connected)" },
              { id: "Interaksi dan relasi", en: "Engagement and relationships" },
              {
                id: "Suka, komentar, DM, dan bagikan, ditambah konten dari orang yang kamu kenal. Reels lebih condong ke hiburan.",
                en: "Likes, comments, DMs, and shares, plus content from people you know. Reels lean toward entertainment.",
              },
            ],
          ],
        },
      ],
    },
    {
      id: "filter-bubble-dan-echo-chamber",
      title: {
        id: "Sisi Gelap: Filter Bubble dan Echo Chamber",
        en: "The Dark Side: Filter Bubbles and Echo Chambers",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Algoritma memaksimalkan relevansi, bukan keseimbangan. Tujuan yang terdengar baik itu punya efek samping.",
            en: "Algorithms maximize relevance, not balance. That well-intentioned goal has side effects.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Filter bubble: kamu terisolasi dalam gelembung berisi hal yang sudah kamu sukai. Berita dan pendapat dari luar jarang sampai, sehingga dunia terasa lebih sempit.",
              en: "Filter bubble: you become isolated inside a bubble of what you already like. Outside news and opinions rarely reach you, so the world feels narrower.",
            },
            {
              id: "Echo chamber: jika kamu percaya sesuatu, misalnya bahwa Bumi datar, algoritma terus memberimu video pendukung. Tanpa bantahan, keyakinanmu makin kuat.",
              en: "Echo chamber: if you believe something, such as that the Earth is flat, the algorithm keeps feeding you supporting videos. Without counter-evidence, your confidence only grows.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Interaksi Bukan Akurasi",
            en: "Engagement Is Not Accuracy",
          },
          text: {
            id: "Konten yang memancing emosi juga bisa memicu tontonan, komentar, dan bagikan, sehingga konten yang menahan perhatian bisa berperingkat tinggi meski menyesatkan.",
            en: "Emotional posts can trigger watches, comments, and shares, so attention-grabbing content may rank highly even when misleading.",
          },
        },
      ],
    },
    {
      id: "mengendalikan-algoritma",
      title: {
        id: "Menjadi Bos Algoritmamu",
        en: "Be the Boss of Your Algorithm",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Kamu tidak bisa melihat rumusnya, tetapi kamu bisa mengirim sinyal yang lebih jelas. Perlakukan algoritma sebagai pelayan yang menerima pesananmu, bukan atasan yang menentukan seleramu.",
            en: "You cannot see the formula, but you can send clearer signals. Treat the algorithm as a waiter taking your order, not as a boss deciding your taste.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Hati-hati dengan tombol suka: setiap suka adalah pesanan \"beri saya yang seperti ini lagi\", bahkan saat kamu mengetuk tanpa berpikir.",
              en: "Be careful with likes: every like is an order saying 'give me more like this,' even when you tapped without thinking.",
            },
            {
              id: "Gunakan \"Not Interested\": tekan lama konten yang tidak kamu inginkan lalu pilih opsi itu untuk mengatakan \"saya tidak mau ini\" kepada sistem.",
              en: "Use 'Not Interested': long-press content you do not want and pick that option to tell the system 'I do not want this.'",
            },
            {
              id: "Cari hal baru: sesekali telusuri topik berbeda seperti sains atau sejarah untuk memecah gelembungmu.",
              en: "Search for something new: occasionally look up a different topic, like science or history, to break open your bubble.",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Kamu yang Memegang Kendali",
            en: "You Are in Charge",
          },
          text: {
            id: "Algoritma adalah pelayanmu, bukan tuanmu. Gunakan pengetahuan tentang sinyal dan peringkat untuk mengendalikan apa yang kamu konsumsi, dan arahlah teknologi alih-alih dikendalikan olehnya.",
            en: "Algorithms are your servant, not your master. Use what you know about signals and ranking to steer what you consume rather than being steered.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Algoritma mengikuti alur inventaris, sinyal, prediksi, dan peringkat untuk memilih konten dari jutaan kandidat.",
      en: "Algorithms follow a pipeline of inventory, signals, predictions, and ranking to pick content from millions of candidates.",
    },
    {
      id: "Tiap platform mengejar tujuan berbeda: TikTok menekankan watch time, YouTube menekankan CTR dan retensi, Instagram menekankan interaksi dan relasi.",
      en: "Each platform optimizes differently: TikTok emphasizes watch time, YouTube CTR and retention, Instagram engagement and relationships.",
    },
    {
      id: "Personalisasi bisa memerangkapmu dalam filter bubble dan echo chamber yang mempersempit pandanganmu.",
      en: "Personalization can trap you in filter bubbles and echo chambers that narrow your view of the world.",
    },
    {
      id: "Like, tombol \"Not Interested\", dan pencarian topik baru adalah sinyal yang bisa kamu pakai untuk mengarahkan feed-mu.",
      en: "Likes, the 'Not Interested' button, and searching new topics are signals you can use to steer your feed.",
    },
  ],
  discussion: [
    {
      id: "Menurutmu, apakah platform berutang penjelasan tentang sinyal apa yang mereka pakai untuk memberi peringkat pada konten?",
      en: "Do you think platforms owe users an explanation of the signals they use to rank content?",
    },
    {
      id: "Pernahkah kamu menyadari feed-mu menjadi gelembung? Topik apa yang kemudian kamu telusuri untuk memecahnya?",
      en: "Have you ever noticed your feed turning into a bubble? What topic did you explore to break out of it?",
    },
    {
      id: "Jika sebuah platform dioptimalkan untuk keseimbangan informasi dan bukan sekadar durasi tonton, apa yang akan berubah dari pengalamanmu?",
      en: "If a platform were optimized for balanced information rather than pure watch time, how would your experience change?",
    },
  ],
  relatedToolSlugs: ["debate-partner", "bias-analyzer"],
};

export default article;
