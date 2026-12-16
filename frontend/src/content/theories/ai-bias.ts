import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "ai-bias",
  title: {
    id: "Bias dan Keadilan AI",
    en: "AI Bias and Fairness",
  },
  description: {
    id: "Mengapa AI bisa bertindak tidak adil, dari mana bias berasal, contoh nyatanya di dunia kerja dan kesehatan, serta bagaimana kita dapat mendorong AI yang lebih adil.",
    en: "Why AI can act unfairly, where bias comes from, real examples in hiring and healthcare, and how we can push toward fairer AI.",
  },
  category: "ethics",
  phases: ["D", "E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "garbage-in-garbage-out",
      title: {
        id: "AI Tidak Netral Secara Otomatis",
        en: "AI Is Not Automatically Neutral",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Bayangkan kamu melamar pekerjaan impian dan sudah belajar keras. Lamaranmu ditolak sebelum dibaca manusia karena \"robot\" penyeleksi memutuskan kamu tidak cocok hanya dari namamu yang terdengar asing. Banyak orang mengira AI netral seperti kalkulator, padahal AI seperti murid yang belajar dari buku yang kita berikan: jika bukunya berat sebelah, hasil belajarnya juga berat sebelah.",
            en: "Imagine applying for your dream job after studying hard. Your application is rejected before a human reads it because a screening \"robot\" decides you are not a fit simply because your name sounds foreign. Many assume AI is neutral like a calculator, but AI is like a student learning from the books we hand it: if the books are skewed, what it learns is skewed too.",
          },
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Sampah masuk, sampah keluar",
            en: "Garbage in, garbage out",
          },
          text: {
            id: "Jika data yang dipakai untuk melatih AI mengandung prasangka atau tidak mewakili semua orang, keputusan AI juga akan mewarisi prasangka tersebut, meskipun modelnya dihitung dengan matematika yang benar.",
            en: "If the data used to train AI carries prejudice or fails to represent everyone, AI's decisions inherit that prejudice, even when the underlying math is perfectly correct.",
          },
        },
      ],
    },
    {
      id: "types-of-bias",
      title: {
        id: "Jenis-Jenis Bias dan Sumbernya",
        en: "Types of Bias and Where They Come From",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Bias tidak selalu muncul dari niat jahat. Bias sering masuk lewat keputusan kecil yang tampak wajar saat mengumpulkan data, memilih fitur, atau merancang tujuan sistem.",
            en: "Bias does not always come from bad intent. It often enters through small, seemingly reasonable choices when collecting data, selecting features, or defining what the system should optimize.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Jenis bias", en: "Type of bias" },
            { id: "Penjelasan", en: "Explanation" },
            { id: "Contoh", en: "Example" },
          ],
          rows: [
            [
              { id: "Bias data", en: "Data bias" },
              {
                id: "Data latihan tidak mewakili semua kelompok orang.",
                en: "Training data does not represent all groups of people.",
              },
              {
                id: "AI medis yang hanya dilatih dengan foto pasien laki-laki.",
                en: "A medical AI trained only on photos of male patients.",
              },
            ],
            [
              { id: "Bias algoritma", en: "Algorithmic bias" },
              {
                id: "Cara komputer memproses dan memprioritaskan informasi salah fokus.",
                en: "How the computer processes and prioritizes information focuses on the wrong signal.",
              },
              {
                id: "Media sosial yang lebih menyukai berita heboh atau clickbait.",
                en: "Social media that favors sensational or clickbait content.",
              },
            ],
            [
              { id: "Bias manusia", en: "Human bias" },
              {
                id: "Prasangka pembuat sistem terbawa ke dalam rancangan.",
                en: "The creators' prejudices get carried into the design.",
              },
              {
                id: "Lupa memikirkan budaya dan kebiasaan pengguna di negara lain.",
                en: "Forgetting the cultures and habits of users in other countries.",
              },
            ],
          ],
        },
      ],
    },
    {
      id: "real-examples",
      title: {
        id: "Contoh Nyata Ketika AI Salah Belajar",
        en: "Real Cases When AI Learned Wrong",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Bias AI bukan sekadar teori. Berikut beberapa kasus nyata yang menunjukkan bagaimana data yang timpang berubah menjadi keputusan yang merugikan kelompok tertentu.",
            en: "AI bias is not just theory. Here are real cases showing how lopsided data turns into decisions that harm particular groups.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Pengenalan wajah: penelitian Joy Buolamwini menunjukkan banyak sistem pengenal wajah sering gagal mengenali wanita berkulit gelap karena data latihannya didominasi foto orang kulit putih.",
              en: "Facial recognition: Joy Buolamwini's work showed that many face-recognition systems frequently failed on dark-skinned women because their training data was dominated by photos of white people.",
            },
            {
              id: "Rekrutmen Amazon: alat seleksi CV otomatis Amazon sempat mendiskriminasi pelamar wanita karena belajar dari data sepuluh tahun terakhir yang didominasi pria.",
              en: "Amazon recruiting: Amazon's automated résumé screening tool discriminated against women applicants because it learned from a decade of data dominated by men.",
            },
            {
              id: "Deteksi kanker kulit: AI yang dilatih terutama dengan foto kulit terang menjadi kurang akurat untuk kulit gelap.",
              en: "Skin cancer detection: AI trained mainly on photos of light skin became less accurate for darker skin.",
            },
            {
              id: "Oksimeter denyut: alat pengukur oksigen darah kurang akurat pada kulit gelap, sehingga berisiko menyebabkan kesalahan diagnosis yang fatal.",
              en: "Pulse oximeters: blood oxygen meters are less accurate on darker skin, risking serious misdiagnosis.",
            },
          ],
        },
      ],
    },
    {
      id: "why-dangerous",
      title: {
        id: "Mengapa Bias AI Berbahaya",
        en: "Why AI Bias Is Dangerous",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Manusia pun bisa bias, tetapi AI membawa dua pengali yang membuat dampaknya jauh lebih besar: skala dan kecepatan. Dua hal ini mengubah kesalahan yang tadinya terbatas menjadi masalah sistemik.",
            en: "Humans can be biased too, but AI brings two multipliers that make the impact far larger: scale and speed. Together they turn what used to be a limited mistake into a systemic problem.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Skala: seorang petugas HRD yang bias mungkin menolak sepuluh pelamar, tetapi satu sistem AI yang bias dapat menolak satu juta pelamar dalam sekejap.",
              en: "Scale: one biased HR staffer might reject ten applicants, but one biased AI system can reject a million applicants at once.",
            },
            {
              id: "Kecepatan: AI bekerja sangat cepat sehingga kesalahan bias bisa menyebar ke banyak orang di seluruh dunia sebelum kita menyadari ada yang salah, apalagi sempat memperbaikinya.",
              en: "Speed: AI works so fast that biased errors can spread to people worldwide before anyone notices something is wrong, let alone fixes it.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Dampak yang tidak terlihat",
            en: "Invisible impact",
          },
          text: {
            id: "Karena keputusan AI sering dianggap objektif, korbannya bisa sulit membuktikan ketidakadilan. Itulah sebabnya pengujian dan pengawasan manusia tetap diperlukan.",
            en: "Because AI decisions are often treated as objective, victims may struggle to prove unfairness. That is why testing and human oversight remain essential.",
          },
        },
      ],
    },
    {
      id: "toward-fair-ai",
      title: {
        id: "Mendorong AI yang Lebih Adil",
        en: "Toward Fairer AI",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "AI adalah cerminan pembuat dan datanya. Mewujudkan AI yang adil bukan hanya tugas insinyur, melainkan juga pengguna yang mau memeriksa dan mempertanyakan hasil AI.",
            en: "AI is a reflection of its makers and their data. Building fair AI is not only engineers' work; users also need to check and question AI's outputs.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Kumpulkan data yang beragam dan pastikan setiap kelompok terwakili, bukan hanya kelompok yang paling mudah dijangkau.",
              en: "Collect diverse data and make sure every group is represented, not only those easiest to reach.",
            },
            {
              id: "Uji performa model per kelompok pengguna, bukan hanya rata-rata keseluruhan, agar kesenjangan cepat terdeteksi.",
              en: "Test model performance per user group, not just overall averages, so gaps are caught early.",
            },
            {
              id: "Libatkan orang dari berbagai latar belakang saat merancang sistem dan tinjau keputusan penting secara manusiawi.",
              en: "Include people from varied backgrounds when designing systems and keep human review for high-stakes decisions.",
            },
            {
              id: "Bersikap transparan tentang keterbatasan sistem dan buka jalur keberatan bagi orang yang dirugikan.",
              en: "Be transparent about system limitations and provide a channel to appeal for people who are harmed.",
            },
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "AI belajar dari data, sehingga prasangka pada data akan diwarisi oleh keputusan AI.",
      en: "AI learns from data, so prejudice in data is inherited by AI decisions.",
    },
    {
      id: "Bias dapat berasal dari data, cara algoritma memprioritaskan informasi, dan prasangka manusia pembuatnya.",
      en: "Bias can originate in data, in how algorithms prioritize information, and in the biases of the humans who build systems.",
    },
    {
      id: "Skala dan kecepatan membuat bias AI jauh lebih berbahaya daripada bias perorangan.",
      en: "Scale and speed make AI bias far more dangerous than individual bias.",
    },
    {
      id: "AI yang adil dibangun dengan data yang representatif, pengujian per kelompok, keterlibatan banyak pihak, dan pengawasan manusia.",
      en: "Fair AI is built with representative data, group-level testing, broad participation, and human oversight.",
    },
  ],
  discussion: [
    {
      id: "Jika sebuah AI akurat secara keseluruhan tetapi kurang akurat untuk satu kelompok, apakah AI itu boleh dipakai? Apa syaratnya?",
      en: "If an AI is accurate overall but less accurate for one group, should it be used? Under what conditions?",
    },
    {
      id: "Contoh bias mana yang paling dekat dengan kehidupanmu di sekolah atau di sekitarmu? Bagaimana kamu bisa mengenalinya?",
      en: "Which example of bias is closest to your school or daily life? How could you recognize it?",
    },
    {
      id: "Siapa yang harus bertanggung jawab ketika AI bias merugikan seseorang: pembuat data, pengembang model, atau organisasi yang memakainya?",
      en: "Who should be held responsible when biased AI harms someone: the data collectors, the model developers, or the organization deploying it?",
    },
  ],
  relatedToolSlugs: ["bias-analyzer", "debate-partner"],
};

export default article;
