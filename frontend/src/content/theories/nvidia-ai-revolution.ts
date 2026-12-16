import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "nvidia-ai-revolution",
  title: {
    id: "NVIDIA: Dari Raja Game Menjadi Raja AI",
    en: "NVIDIA: From Gaming King to AI King",
  },
  description: {
    id: "Bagaimana perusahaan kartu grafis video game menjadi mesin di balik revolusi kecerdasan buatan dunia. Ikuti perjalanan NVIDIA dari restoran Denny's hingga chip yang melatih AI.",
    en: "How a video game graphics card company became the engine behind the world's artificial intelligence revolution. Follow NVIDIA's journey from a Denny's diner to the chips that train AI.",
  },
  category: "fundamentals",
  phases: ["D", "E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "awal-mula-gaming",
      title: {
        id: "Awal Mula: Demi Game yang Lebih Nyata",
        en: "The Beginning: Better-Looking Games",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Tahukah kamu bahwa perusahaan di balik otak ChatGPT dan revolusi AI saat ini awalnya hanya ingin membuat video game terlihat lebih keren? NVIDIA, perusahaan paling bernilai di dunia dengan valuasi sekitar $5 triliun, memulai perjalanannya dari sebuah restoran Denny's pinggir jalan dengan mimpi sederhana: membuat grafis 3D untuk PC.",
            en: "Did you know that the company behind the brains of ChatGPT and today's AI revolution originally just wanted to make video games look cooler? NVIDIA, now the world's most valuable company at roughly $5 trillion, began its journey at a roadside Denny's diner with a simple dream: bringing 3D graphics to PCs.",
          },
        },
        {
          type: "paragraph",
          text: {
            id: "Pada tahun 1993, tiga insinyur—Jensen Huang, Chris Malachowsky, dan Curtis Priem—mendirikan NVIDIA. Saat itu komputer hanya bisa menampilkan gambar kotak-kotak sederhana. Mereka membayangkan chip khusus yang mampu menangani grafis 3D yang rumit.",
            en: "In 1993, three engineers—Jensen Huang, Chris Malachowsky, and Curtis Priem—founded NVIDIA. Back then, computers could only display simple blocky images. They imagined a dedicated chip that could handle complex 3D graphics.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Lahirnya GPU",
            en: "The Birth of the GPU",
          },
          text: {
            id: "Mereka menciptakan GPU (Graphics Processing Unit). Tujuannya agar gamer bisa memainkan game tembak-tembakan dengan gambar yang mulus dan realistis.",
            en: "They created the GPU (Graphics Processing Unit). Its purpose was to let gamers play shooter games with smooth, realistic visuals.",
          },
        },
      ],
    },
    {
      id: "cpu-vs-gpu",
      title: {
        id: "Senjata Rahasia: \"Otak\" yang Berbeda",
        en: "The Secret Weapon: Two Different Kinds of Brains",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Kekuatan GPU berasal dari arsitektur yang berbeda dari CPU. Analogi sederhana berikut menjelaskan mengapa chip grafis kemudian menjadi kunci bagi AI.",
            en: "The GPU's strength comes from an architecture that differs from a CPU's. A simple analogy explains why graphics chips later became central to AI.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Prosesor", en: "Processor" },
            { id: "Analogi", en: "Analogy" },
            { id: "Cara Kerja", en: "How It Works" },
          ],
          rows: [
            [
              { id: "CPU (Intel/AMD)", en: "CPU (Intel/AMD)" },
              { id: "Profesor jenius", en: "A brilliant professor" },
              {
                id: "Bisa mengerjakan soal matematika super sulit, tetapi satu per satu. Sangat pintar, tetapi bekerja secara serial (berurutan).",
                en: "Can solve extremely hard math problems, but only one at a time. Very smart, yet it works serially (in sequence).",
              },
            ],
            [
              { id: "GPU (NVIDIA)", en: "GPU (NVIDIA)" },
              { id: "Ribuan anak SD", en: "Thousands of schoolchildren" },
              {
                id: "Mungkin belum bisa kalkulus, tetapi bisa mewarnai 1.000 gambar secara bersamaan dalam detik yang sama. Inilah yang disebut parallel processing (pemrosesan paralel).",
                en: "They may not know calculus, but they can color 1,000 pictures at the same time in a single second. This is called parallel processing.",
              },
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Kenapa Paralelisme Penting",
            en: "Why Parallelism Matters",
          },
          text: {
            id: "Banyak tugas kecil yang serupa—menggambar piksel atau mengalikan angka—lebih cepat diselesaikan oleh ribuan inti sederhana daripada satu inti canggih.",
            en: "Many small, similar tasks—drawing pixels or multiplying numbers—get done faster by thousands of simple cores than by one powerful core.",
          },
        },
      ],
    },
    {
      id: "titik-balik-ai",
      title: {
        id: "Titik Balik: Ketika AI Bertemu GPU",
        en: "The Turning Point: When AI Met the GPU",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Sekitar tahun 2012, para peneliti AI menghadapi masalah besar. Melatih jaringan saraf (neural network) membutuhkan jutaan perhitungan matematika sederhana secara bersamaan—persis jenis pekerjaan yang dilakukan GPU.",
            en: "Around 2012, AI researchers ran into a major problem. Training a neural network requires millions of simple math calculations at the same time—exactly the kind of work a GPU does.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "CPU: terlalu lambat. Melatih satu AI bisa memakan waktu berbulan-bulan.",
              en: "CPU: far too slow. Training a single AI could take months.",
            },
            {
              id: "GPU: selesai dalam beberapa hari. Chip yang dirancang untuk meledakkan musuh di game ternyata sempurna untuk melatih AI.",
              en: "GPU: finished in a matter of days. The chip designed to blow up enemies in games turned out to be perfect for training AI.",
            },
          ],
        },
      ],
    },
    {
      id: "strategi-penjual-cangkul",
      title: {
        id: "Strategi \"Penjual Cangkul\"",
        en: "The \"Pickaxe Seller\" Strategy",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Saat demam emas melanda California pada tahun 1849, orang yang paling kaya bukanlah para penambang—banyak dari mereka gagal—melainkan mereka yang menjual cangkul dan sekop. NVIDIA memainkan peran serupa dalam demam emas AI.",
            en: "When the Gold Rush swept California in 1849, the richest people were not the miners—many of them failed—but those who sold pickaxes and shovels. NVIDIA plays a similar role in the AI gold rush.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Peran", en: "Role" },
            { id: "Demam Emas 1849", en: "The 1849 Gold Rush" },
            { id: "Revolusi AI", en: "The AI Revolution" },
          ],
          rows: [
            [
              { id: "Emasnya", en: "The gold" },
              { id: "Para penambang emas", en: "The gold miners" },
              {
                id: "Aplikasi AI seperti ChatGPT, Gemini, dan lainnya",
                en: "AI applications such as ChatGPT, Gemini, and others",
              },
            ],
            [
              { id: "Cangkulnya", en: "The pickaxe" },
              { id: "Cangkul dan sekop", en: "Pickaxes and shovels" },
              { id: "Chip NVIDIA", en: "NVIDIA chips" },
            ],
          ],
        },
        {
          type: "paragraph",
          text: {
            id: "NVIDIA juga membangun ekosistem perangkat lunak seperti CUDA yang memudahkan pengembang menjalankan perhitungan AI di GPU mereka. Hasilnya, chip NVIDIA bukan hanya kuat secara fisik, tetapi juga menjadi standar yang praktis dipakai industri.",
            en: "NVIDIA also built a software ecosystem such as CUDA that makes it easier for developers to run AI computations on its GPUs. As a result, NVIDIA chips are not only physically powerful but also a practical standard the industry relies on.",
          },
        },
      ],
    },
    {
      id: "masa-depan",
      title: {
        id: "Masa Depan di Tangan Gamer",
        en: "A Future Shaped by Gamers",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Tanpa ambisi NVIDIA membuat game terlihat nyata, kita mungkin tidak akan punya ChatGPT atau mobil yang bisa menyetir sendiri hari ini. Perjalanan dari gaming menuju AI menunjukkan bahwa teknologi yang lahir untuk hiburan bisa berubah menjadi infrastruktur penting bagi dunia.",
            en: "Without NVIDIA's ambition to make games look real, we might not have ChatGPT or self-driving cars today. The journey from gaming to AI shows that technology born for entertainment can become critical infrastructure for the world.",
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
            id: "Dari gaming, menuju AI, dan sekarang menuju masa depan. Inovasi besar sering dimulai dari tujuan sederhana—membuat game lebih seru—lalu menemukan kegunaan yang jauh lebih luas.",
            en: "From gaming, to AI, and now toward the future. Big innovations often start with a simple goal—making games more fun—and then find far broader uses.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "NVIDIA didirikan pada 1993 oleh Jensen Huang, Chris Malachowsky, dan Curtis Priem untuk menghadirkan grafis 3D yang lebih nyata lewat GPU.",
      en: "NVIDIA was founded in 1993 by Jensen Huang, Chris Malachowsky, and Curtis Priem to bring more realistic 3D graphics to PCs through the GPU.",
    },
    {
      id: "CPU seperti profesor jenius yang bekerja satu per satu (serial), sedangkan GPU seperti ribuan anak yang mewarnai banyak gambar sekaligus (parallel processing).",
      en: "A CPU is like a brilliant professor working one problem at a time (serial), while a GPU is like thousands of children coloring many pictures at once (parallel processing).",
    },
    {
      id: "Sekitar 2012 para peneliti AI menemukan GPU bisa melatih neural network dalam hitungan hari, jauh lebih cepat daripada CPU yang butuh berbulan-bulan.",
      en: "Around 2012, AI researchers found that GPUs could train neural networks in days, far faster than CPUs, which needed months.",
    },
    {
      id: "Dengan strategi \"penjual cangkul\", NVIDIA menjual chip kepada pembuat aplikasi AI dan menjelma menjadi perusahaan paling bernilai di dunia senilai sekitar $5 triliun.",
      en: "With its \"pickaxe seller\" strategy, NVIDIA sold chips to AI application builders and became the world's most valuable company, worth roughly $5 trillion.",
    },
  ],
  discussion: [
    {
      id: "Mengapa chip yang awalnya dirancang untuk grafis game bisa menjadi kunci pelatihan AI?",
      en: "Why did a chip originally designed for game graphics become the key to training AI?",
    },
    {
      id: "Apa keuntungan dan risiko bagi industri ketika satu pemasok menguasai sebagian besar perangkat keras AI?",
      en: "What are the benefits and risks for the industry when a single supplier dominates most AI hardware?",
    },
    {
      id: "Pelajaran apa yang bisa kamu ambil dari strategi \"penjual cangkul\" untuk karier atau pekerjaanmu sendiri?",
      en: "What lesson can you take from the \"pickaxe seller\" strategy for your own career or work?",
    },
  ],
  relatedToolSlugs: ["code-explainer", "token-playground"],
};

export default article;
