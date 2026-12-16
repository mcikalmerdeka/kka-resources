import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "open-vs-closed",
  title: {
    id: "AI Sumber Terbuka vs Sumber Tertutup",
    en: "Open Source vs Closed Source AI",
  },
  description: {
    id: "Apa bedanya AI terbuka dan tertutup, mengapa fenomena DeepSeek penting, serta mengapa pilihan ini menentukan masa depan teknologi Indonesia.",
    en: "What separates open and closed AI, why DeepSeek matters, and why this choice shapes technology's future in Indonesia.",
  },
  category: "society",
  phases: ["D", "E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "two-camps",
      title: {
        id: "Dua Kubu Besar dalam Dunia AI",
        en: "The Two Big Camps in AI",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Di dunia kecerdasan buatan ada dua kubu besar: sumber terbuka (open source) dan sumber tertutup (closed source). Membedakan keduanya penting, terutama bagi pengguna di Indonesia, karena perbedaan ini bukan hanya soal harga, melainkan juga soal siapa yang memegang kendali atas teknologi dan data.",
            en: "In artificial intelligence there are two big camps: open source and closed source. Telling them apart matters, especially in Indonesia, because the difference is not just price but who controls the technology and the data.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Bukan sekadar gratis atau berbayar",
            en: "More than free versus paid",
          },
          text: {
            id: "AI sumber terbuka berarti kode atau bobot modelnya tersedia untuk dipelajari, dijalankan, dan dimodifikasi. AI sumber tertutup disewakan sebagai layanan: kita memakai hasilnya, tetapi tidak boleh melihat atau mengubah isi mesinnya.",
            en: "Open source AI means its code or model weights are available to study, run, and modify. Closed source AI is rented as a service: we use the output but cannot inspect or change the engine.",
          },
        },
      ],
    },
    {
      id: "restaurant-vs-recipe",
      title: {
        id: "Analogi Restoran dan Resep Nenek",
        en: "The Restaurant and Grandma's Recipe",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Bayangkan kamu ingin makan nasi goreng. Di kubu tertutup, kamu pergi ke restoran mewah: makanannya enak, pelayanannya cepat, dan kamu tinggal duduk manis. Di kubu terbuka, nenekmu memberikan resep nasi goreng legendarisnya secara gratis: kamu tahu semua bahannya dan bisa memasaknya sesuka hati, tetapi kamu sendiri yang harus memasak dan memperbaiki rasa.",
            en: "Imagine you want fried rice. In the closed camp, you visit a fancy restaurant: tasty food, fast service, and you simply sit back. In the open camp, your grandmother gives you her legendary recipe for free: you know every ingredient and can cook it your way, but you must cook and fix the taste yourself.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Aspek", en: "Aspect" },
            { id: "Sumber terbuka (DeepSeek, LLaMA, Mistral)", en: "Open source (DeepSeek, LLaMA, Mistral)" },
            { id: "Sumber tertutup (ChatGPT, Gemini, Claude)", en: "Closed source (ChatGPT, Gemini, Claude)" },
          ],
          rows: [
            [
              { id: "Biaya", en: "Cost" },
              {
                id: "Gratis untuk dipakai, tetapi butuh komputer yang kuat untuk menjalankannya.",
                en: "Free to use, but requires a powerful computer to run.",
              },
              {
                id: "Berbayar lewat langganan atau tagihan per penggunaan.",
                en: "Paid through subscriptions or per-use billing.",
              },
            ],
            [
              { id: "Privasi", en: "Privacy" },
              {
                id: "Data tetap berada di komputermu dan tidak dikirim ke pihak lain.",
                en: "Data stays on your computer and is not sent elsewhere.",
              },
              {
                id: "Data dikirim ke server penyedia layanan.",
                en: "Data is sent to the provider's servers.",
              },
            ],
            [
              { id: "Kontrol", en: "Control" },
              {
                id: "Kamu pemiliknya dan bebas mengubah perilakunya.",
                en: "You own it and are free to change its behavior.",
              },
              {
                id: "Penyedia yang mengendalikan model; kamu hanya pengguna.",
                en: "The provider controls the model; you are only a user.",
              },
            ],
            [
              { id: "Kemudahan", en: "Ease of use" },
              {
                id: "Perlu keterampilan teknis seperti pemrograman dan penyiapan server.",
                en: "Requires technical skills such as coding and server setup.",
              },
              {
                id: "Sangat mudah, cukup membuka aplikasi dan mengobrol.",
                en: "Very easy: just open the app and chat.",
              },
            ],
          ],
        },
      ],
    },
    {
      id: "deepseek-shakeup",
      title: {
        id: "DeepSeek dan Guncangan Biaya",
        en: "DeepSeek and the Cost Shake-up",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Dunia AI sempat heboh oleh DeepSeek, sebuah model dari China yang membuktikan bahwa AI canggih tidak harus mahal. Model ini dibangun dengan biaya yang jauh lebih kecil daripada model kelas atas buatan Amerika, tetapi kemampuannya mendekati kualitas mereka.",
            en: "DeepSeek, a model from China, stirred the AI world by proving cutting-edge AI need not be expensive. It was built at a fraction of the cost of top-tier American models, yet approaches their quality.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Selisih biaya yang mencolok",
            en: "A striking cost gap",
          },
          text: {
            id: "DeepSeek dilaporkan dilatih dengan biaya sekitar 6 juta dolar AS (sekitar Rp 90 miliar), sementara GPT-4 kabarnya menelan sekitar 100 juta dolar AS (sekitar Rp 1,5 triliun). Bobot dan kodenya dibagikan secara terbuka sehingga siapa pun boleh memakai dan memodifikasinya.",
            en: "DeepSeek was reportedly trained for about 6 million US dollars (roughly IDR 90 billion), while GPT-4 was said to cost around 100 million US dollars (roughly IDR 1.5 trillion). Its weights and code were shared openly for anyone to use and modify.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Biaya pelatihan yang jauh lebih rendah membuka jalan bagi tim kecil dan negara berkembang.",
              en: "Much lower training costs open the door for small teams and developing countries.",
            },
            {
              id: "Kemampuan bersaing menunjukkan bahwa inovasi tidak lagi hanya milik perusahaan raksasa.",
              en: "Competitive capability shows innovation is no longer the exclusive domain of giant companies.",
            },
            {
              id: "Keterbukaan model memungkinkan peneliti dan pengembang lokal memeriksa, menjalankan, dan menyesuaikannya.",
              en: "Openness lets local researchers and developers inspect, run, and adapt the model.",
            },
          ],
        },
      ],
    },
    {
      id: "why-it-matters-for-indonesia",
      title: {
        id: "Mengapa Ini Penting bagi Indonesia",
        en: "Why This Matters for Indonesia",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Bagi pelajar, sekolah, kampus, dan pengembang Indonesia, AI sumber terbuka membuka tiga peluang penting yang tidak ditawarkan model tertutup dengan mudah.",
            en: "For Indonesian students, schools, campuses, and developers, open source AI offers three opportunities closed models do not easily provide.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Hemat biaya dan lebih mandiri: sekolah atau kampus dapat menjalankan AI di server sendiri tanpa membayar langganan ke perusahaan asing setiap bulan.",
              en: "Lower cost and greater independence: schools or campuses can run AI on their own servers without monthly fees to foreign companies.",
            },
            {
              id: "Kedaulatan data: data kesehatan pasien rumah sakit atau data rahasia negara lebih aman tetap disimpan di dalam negeri daripada dikirim ke server luar negeri.",
              en: "Data sovereignty: hospital patient records or state secrets are safer kept in the country than sent to overseas servers.",
            },
            {
              id: "Inovasi lokal: model tertutup sering kurang memahami bahasa Indonesia gaul atau budaya lokal, sedangkan pengembang Indonesia dapat melatih ulang model terbuka agar lebih dekat dengan penggunanya.",
              en: "Local innovation: closed models often understand colloquial Indonesian or local culture poorly, while Indonesian developers can fine-tune open models for local users.",
            },
          ],
        },
      ],
    },
    {
      id: "choosing-wisely",
      title: {
        id: "Memilih dengan Bijak",
        en: "Choosing Wisely",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Tidak ada kubu yang selalu menang. Pilihan terbaik bergantung pada kebutuhanmu: kecepatan dan kemudahan, atau kendali dan keamanan data.",
            en: "Neither camp always wins. The best choice depends on your needs: speed and convenience, or control and data security.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Pilih sumber tertutup jika kamu butuh jawaban cepat, tidak ingin repot teknis, dan datamu bukan rahasia. Cocok untuk tugas sekolah sehari-hari atau ide kreatif instan.",
              en: "Choose closed source if you need quick answers, prefer no technical hassle, and your data is not sensitive. It fits school assignments or instant creative ideas.",
            },
            {
              id: "Pilih sumber terbuka jika kamu ingin belajar cara kerja AI, membangun aplikasi AI sendiri, atau bekerja dengan data yang sangat rahasia.",
              en: "Choose open source if you want to learn how AI works, build your own AI application, or work with highly confidential data.",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: {
            id: "AI bukan sekadar sihir yang kita pakai, melainkan teknologi yang bisa kita kuasai. Sebagai generasi muda Indonesia, jangan berhenti sebagai konsumen; mulailah belajar sumber terbuka agar kita menjadi kreator solusi bagi bangsa sendiri.",
            en: "AI is not just magic we consume; it is technology we can master. As young Indonesians, do not stop at being consumers; learn open source so we become creators of solutions for our own nation.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "AI sumber terbuka membagikan kode atau bobot model untuk dipelajari dan diubah, sedangkan AI sumber tertutup disewakan sebagai layanan.",
      en: "Open source AI shares code or model weights to study and modify, while closed source AI is rented as a service.",
    },
    {
      id: "Sumber terbuka memberi kendali dan privasi lebih besar, tetapi menuntut keterampilan teknis; sumber tertutup lebih praktis tetapi memindahkan data ke pihak penyedia.",
      en: "Open source offers more control and privacy but demands technical skill; closed source is more convenient but moves data to the provider.",
    },
    {
      id: "Kebangkitan model terbuka murah seperti DeepSeek menunjukkan AI canggih tidak harus mahal, sehingga terbuka peluang bagi negara berkembang.",
      en: "The rise of affordable open models like DeepSeek shows advanced AI need not be costly, opening opportunities for developing countries.",
    },
    {
      id: "Bagi Indonesia, sumber terbuka mendukung hemat biaya, kedaulatan data, dan inovasi yang memahami budaya lokal.",
      en: "For Indonesia, open source supports cost savings, data sovereignty, and innovation that understands local culture.",
    },
  ],
  discussion: [
    {
      id: "Untuk data apa saja sekolahmu sebaiknya memakai AI yang berjalan di server sendiri, bukan layanan tertutup?",
      en: "For what kinds of data should your school prefer AI running on its own servers over a closed service?",
    },
    {
      id: "Jika biaya pelatihan AI terus turun seperti DeepSeek, peluang apa yang paling menarik untuk pelajar Indonesia?",
      en: "If AI training costs keep falling as with DeepSeek, what opportunity excites you most for Indonesian students?",
    },
    {
      id: "Apakah model sumber terbuka tetap bisa disebut aman jika dilatih dengan data yang tidak transparan? Mengapa?",
      en: "Can an open source model still be called safe if it was trained on data that is not transparent? Why?",
    },
  ],
  relatedToolSlugs: ["chatbot", "prompt-playground"],
};

export default article;
