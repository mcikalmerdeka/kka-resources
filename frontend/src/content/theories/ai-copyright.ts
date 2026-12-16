import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "ai-copyright",
  title: {
    id: "AI & Hak Cipta",
    en: "AI & Copyright Issues",
  },
  description: {
    id: "Siapa pemilik karya yang dibuat AI, dan apakah AI \"mencuri\" karya seniman? Telusuri cara model belajar dari data internet, kasus-kasus besarnya, perdebatan fair use, dan solusi yang sedang dicari.",
    en: "Who owns what AI creates, and is AI 'stealing' from artists? Explore how models learn from internet data, the major legal cases, the fair use debate, and the solutions now being explored.",
  },
  category: "ethics",
  phases: ["D", "E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "masalah-inti",
      title: {
        id: "Masalah Utamanya: Cara AI Belajar",
        en: "The Core Problem: How AI Learns",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Model AI generatif belajar dengan melihat miliaran gambar dan teks dari internet, sebuah proses yang sering disebut scraping. Masalahnya, karya-karya itu dikumpulkan tanpa meminta izin kepada pembuatnya. Perusahaan mengambil karya seniman, foto fotografer, dan tulisan wartawan tanpa membayar, lalu membangun produk berbayar dari data gratis tersebut.",
            en: "Generative AI models learn by looking at billions of images and texts from the internet, a process often called scraping. The problem is that this work is gathered without asking permission from its creators. Companies take artists' works, photographers' photos, and journalists' writing without paying, then build paid products from that free data.",
          },
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Analogi Siswa & PR",
            en: "The Student and the Homework Analogy",
          },
          text: {
            id: "Bayangkan seorang siswa menyalin PR temannya, mengganti beberapa kata, lalu mengumpulkannya. Itu curang. Tetapi membaca seribu buku, mempelajari gayanya, lalu menulis cerita baru adalah belajar. AI berada di antaranya—di situlah pengacara dan seniman berdebat.",
            en: "Imagine a student copying a classmate's homework, changing a few words, and handing it in. That is cheating. But reading a thousand books, learning their styles, and writing a new story is learning. AI sits in between—and that is where lawyers and artists argue.",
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
            id: "Empat sengketa berikut menunjukkan benturan antara perusahaan AI dan pemilik karya, mulai dari jurnalisme hingga musik dan seni.",
            en: "Four disputes show the clash between AI companies and rights holders, from journalism to music and art.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Kasus", en: "Case" },
            { id: "Apa yang Terjadi", en: "What Happened" },
            { id: "Isu Utama", en: "Core Issue" },
          ],
          rows: [
            [
              { id: "New York Times vs OpenAI", en: "New York Times vs OpenAI" },
              {
                id: "Koran terkemuka ini menuntut pembuat ChatGPT. Buktinya, ChatGPT bisa mengeluarkan artikel berbayar mereka kata-per-kata secara gratis.",
                en: "The newspaper sued the maker of ChatGPT. Its evidence: ChatGPT could reproduce its paid articles word for word for free.",
              },
              {
                id: "Memakai berita berkualitas tinggi untuk melatih AI pesaing.",
                en: "Using high-quality journalism to train a competing AI.",
              },
            ],
            [
              { id: "Seniman vs Midjourney", en: "Artists vs Midjourney" },
              {
                id: "Pengguna bisa mengetik \"Buat gambar gaya Greg Rutkowski\" dan AI meniru gayanya nyaris sempurna. Seniman kehilangan pekerjaan karena orang memilih versi AI yang lebih murah.",
                en: "Users could type \"Make an image in the style of Greg Rutkowski\" and the AI imitated him closely. Artists lost work as people chose cheaper AI versions.",
              },
              {
                id: "Meniru gaya unik seniman yang dibangun bertahun-tahun.",
                en: "Imitating an artist's unique style built over years.",
              },
            ],
            [
              { id: "Kasus \"Fake Drake\"", en: "The \"Fake Drake\" Case" },
              {
                id: "Lagu \"Heart on My Sleeve\" viral karena suaranya persis Drake dan The Weeknd, padahal sepenuhnya dibuat dengan AI. Label rekaman lalu menghapusnya.",
                en: "The song \"Heart on My Sleeve\" went viral for vocals sounding exactly like Drake and The Weeknd, though it was made entirely with AI. Record labels had it removed.",
              },
              {
                id: "Pencurian identitas suara penyanyi terkenal.",
                en: "Stealing famous singers' vocal identity.",
              },
            ],
            [
              { id: "Getty Images vs Stability AI", en: "Getty Images vs Stability AI" },
              {
                id: "AI menghasilkan gambar yang aneh, tetapi ikut menyalin watermark Getty Images yang rusak.",
                en: "The AI produced strange images that also carried a distorted copy of the Getty Images watermark.",
              },
              {
                id: "Bukti bahwa AI dilatih memakai foto berhak cipta.",
                en: "Evidence the AI trained on copyrighted photos.",
              },
            ],
          ],
        },
      ],
    },
    {
      id: "pembelaan-fair-use",
      title: {
        id: "Pembelaan \"Fair Use\"",
        en: "The \"Fair Use\" Defense",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Perusahaan AI mengandalkan doktrin penggunaan wajar (fair use): karya berhak cipta boleh dipakai tanpa izin dalam kondisi tertentu, terutama jika hasilnya transformatif. Seniman menolak pembelaan itu dan menunjuk kerugian pada pasar mereka.",
            en: "AI companies invoke fair use: copyrighted works may be used without permission in some cases, especially when the result is transformative. Artists reject that defense, pointing to harm to their markets.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Pihak", en: "Side" },
            { id: "Argumen", en: "Argument" },
          ],
          rows: [
            [
              { id: "Perusahaan AI", en: "AI Companies" },
              {
                id: "\"Kami tidak menyalin mentah. Kami mempelajari pola, seperti siswa di perpustakaan, untuk menciptakan sesuatu yang baru dan transformatif.\"",
                en: "\"We do not copy outright. We study patterns, like a student in a library, to create something new and transformative.\"",
              },
            ],
            [
              { id: "Seniman", en: "Artists" },
              {
                id: "\"Kalian tidak menciptakan hal baru. Kalian membuat mesin fotokopi canggih yang mematikan pasar kami dengan karya kami sendiri.\"",
                en: "\"You are not creating something new. You are building a sophisticated photocopier that kills our market using our own work.\"",
              },
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Gaya vs Ekspresi",
            en: "Style vs Expression",
          },
          text: {
            id: "Hukum hak cipta umumnya melindungi karya spesifik, bukan ide atau gaya. Karena itu meniru gaya sering berada di zona abu-abu secara hukum, sementara mereproduksi artikel berbayar atau suara asli seseorang lebih mudah dipersoalkan.",
            en: "Copyright law generally protects specific works, not ideas or styles. That is why imitating a style often sits in a legal gray zone, while reproducing paid articles or an actual voice is easier to challenge.",
          },
        },
      ],
    },
    {
      id: "solusi-masa-depan",
      title: {
        id: "Masa Depan: Apa Solusinya?",
        en: "The Future: What Are the Solutions?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Berbagai pihak mencari jalan tengah agar teknologi tetap maju tanpa menghapus mata pencaharian para pencipta.",
            en: "Different players are looking for a middle path so technology can keep advancing without wiping out creators' livelihoods.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Alat opt-out (Glaze & Nightshade): alat untuk \"meracuni\" gambar seniman. Jika AI nekat belajar dari gambar itu, hasilnya akan rusak.",
              en: "Opt-out tools (Glaze & Nightshade): tools that 'poison' an artist's images. If an AI trains on those images anyway, the output comes out damaged.",
            },
            {
              id: "Lisensi berbayar: perusahaan AI membayar royalti jika ingin memakai karya seniman, seperti platform streaming membayar musisi.",
              en: "Paid licensing: AI companies pay royalties when they use artists' work, much like streaming platforms pay musicians.",
            },
            {
              id: "Aturan dan putusan hukum: pemerintah dan pengadilan masih menyusun aturan tentang data pelatihan dan konten buatan AI.",
              en: "Rules and court rulings: governments and courts are still shaping rules on training data and AI-generated content.",
            },
          ],
        },
      ],
    },
    {
      id: "menghargai-karya-manusia",
      title: {
        id: "Menghargai Karya Manusia",
        en: "Valuing Human Work",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Inti dari debat ini bukan menolak AI, melainkan mencari keseimbangan: teknologi boleh maju, tetapi tidak boleh merugikan pencipta aslinya. Kita sedang mencari titik di mana robot membantu manusia, bukan mencuri darinya.",
            en: "The heart of this debate is not rejecting AI but finding balance: technology may advance, but it should not harm original creators. We are looking for a point where robots assist people rather than steal from them.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Kesimpulan",
            en: "Takeaway",
          },
          text: {
            id: "Hargai karya asli manusia. Saat memakai alat AI, pikirkan karya siapa yang mungkin menjadi bahan pelatihannya, dan dukung seniman serta penulis yang karyanya kamu nikmati.",
            en: "Value original human work. When you use AI tools, consider whose work may have trained them, and support the artists and writers you enjoy.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Model AI generatif sering dilatih dengan karya berhak cipta dari internet tanpa izin atau pembayaran.",
      en: "Generative AI models are often trained on copyrighted internet work without permission or payment.",
    },
    {
      id: "Kasus New York Times, seniman vs Midjourney, Fake Drake, dan Getty vs Stability AI memperlihatkan isu seputar artikel, gaya, suara, dan data pelatihan.",
      en: "The New York Times, artists vs Midjourney, Fake Drake, and Getty vs Stability AI cases show the issues around articles, style, voice, and training data.",
    },
    {
      id: "Perusahaan AI mengandalkan argumen fair use, sementara seniman menyebutnya persaingan tidak adil yang memakai karya mereka sendiri.",
      en: "AI companies rely on fair use, while artists call it unfair competition built on their own work.",
    },
    {
      id: "Solusi yang muncul meliputi alat opt-out seperti Glaze dan Nightshade, lisensi berbayar, serta aturan hukum yang lebih jelas.",
      en: "Emerging solutions include opt-out tools like Glaze and Nightshade, paid licensing, and clearer legal rules.",
    },
  ],
  discussion: [
    {
      id: "Apakah melatih AI dengan karya berhak cipta seharusnya dianggap penggunaan wajar, atau harus ada izin dan royalti?",
      en: "Should training AI on copyrighted work count as fair use, or should it require permission and royalties?",
    },
    {
      id: "Jika gaya seniman tidak dilindungi hak cipta, bagaimana seniman bisa melindungi mata pencaharian mereka?",
      en: "If an artist's style is not protected by copyright, how can artists protect their livelihoods?",
    },
    {
      id: "Bagaimana perasaanmu jika karyamu sendiri dipakai untuk melatih AI tanpa diberi tahu?",
      en: "How would you feel if your own work were used to train an AI without anyone telling you?",
    },
  ],
  relatedToolSlugs: ["essay-coach", "story-generator"],
};

export default article;
