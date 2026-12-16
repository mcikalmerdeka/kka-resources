import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "how-ai-is-trained",
  title: {
    id: "Bagaimana AI Dilatih",
    en: "How AI Is Trained",
  },
  description: {
    id: "Memahami cara komputer belajar dari data: neuron buatan, jaringan saraf, siklus pelatihan, epoch, overfitting, dan evaluasi model.",
    en: "How computers learn from data: neurons, neural networks, training loops, epochs, overfitting, and evaluation.",
  },
  category: "fundamentals",
  phases: ["D", "E", "F"],
  readMinutes: 7,
  sections: [
    {
      id: "data-as-fuel",
      title: {
        id: "Data: Bahan Bakar AI",
        en: "Data: The Fuel of AI",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Sama seperti siswa membutuhkan buku teks, AI membutuhkan data untuk belajar. Data adalah bahan bakar yang membuat AI bisa menemukan pola; tanpa data, AI tidak bisa berbuat apa-apa. Kualitas data lebih penting daripada sekadar jumlahnya.",
            en: "Just as a student needs textbooks, AI needs data. Data is the fuel that lets AI find patterns; without it, AI can do nothing. Quality matters more than quantity.",
          },
        },
        {
          type: "example",
          title: {
            id: "Mengenali kucing",
            en: "Recognizing cats",
          },
          text: {
            id: "Untuk mengajarkan AI mengenali kucing, kita membutuhkan ribuan foto kucing yang jelas, foto bukan kucing (anjing, kelinci, dan lainnya) sebagai pembanding, serta label yang benar: ini \"kucing\", ini \"bukan kucing\".",
            en: "To teach AI to recognize cats, we need thousands of clear cat photos, non-cat photos (dogs, rabbits), and correct labels: \"cat\" or \"not a cat\".",
          },
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Kualitas mengalahkan kuantitas",
            en: "Quality beats quantity",
          },
          text: {
            id: "Satu juta foto berlabel asal-asalan bisa mengajarkan pola yang salah. Data yang lebih sedikit tetapi bersih, beragam, dan berlabel benar biasanya menghasilkan model yang lebih dapat dipercaya.",
            en: "A million carelessly labeled photos can teach the wrong patterns. A smaller, clean, diverse, correctly labeled dataset usually yields a more trustworthy model.",
          },
        },
      ],
    },
    {
      id: "neurons-and-networks",
      title: {
        id: "Dari Neuron ke Jaringan Saraf",
        en: "From Neurons to Neural Networks",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Neuron buatan adalah unit terkecil AI dan terinspirasi cara kerja otak. Untuk memprediksi nilai ujian dari jam belajar, hubungan sederhananya digambarkan sebagai garis lurus: Hasil = (Bobot × Input) + Bias. Bobot menunjukkan seberapa penting jam belajar, sedangkan bias adalah nilai dasar jika tidak belajar sama sekali.",
            en: "An artificial neuron is AI's smallest unit, inspired by the brain. To predict an exam score from hours studied, the relationship is a straight line: Output = (Weight × Input) + Bias. Weights show how much study time matters; bias is the baseline without studying.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Fungsi aktivasi: saklar lampu",
            en: "Activation function: a light switch",
          },
          text: {
            id: "Kadang hubungannya tidak sesederhana garis lurus. Fungsi aktivasi seperti saklar yang memutuskan apakah sinyal diteruskan atau dimatikan: jika nilainya positif, teruskan; jika negatif, anggap nol.",
            en: "Sometimes the relationship is not a straight line. An activation function is like a switch deciding whether a signal passes: if positive, pass it on; if negative, treat it as zero.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Input layer: menerima data mentah, misalnya piksel gambar.",
              en: "Input layer: receives raw data, such as image pixels.",
            },
            {
              id: "Hidden layers: lapisan tengah yang memproses informasi; makin banyak lapisannya, makin dalam pembelajaran mesinnya (deep learning).",
              en: "Hidden layers: middle layers that process information; more layers mean deeper machine learning (deep learning).",
            },
            {
              id: "Output layer: memberi hasil akhir, misalnya \"ini gambar kucing\".",
              en: "Output layer: gives the final answer, such as \"this is a cat picture\".",
            },
          ],
        },
      ],
    },
    {
      id: "training-loop",
      title: {
        id: "Siklus Pelatihan",
        en: "The Training Loop",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Pelatihan AI mirip siswa mengerjakan soal latihan berulang kali: menebak, mencocokkan dengan jawaban benar, menghitung kesalahan, lalu memperbaiki bobotnya agar tebakan berikutnya lebih akurat.",
            en: "Training AI is like a student doing practice problems: guess, compare with the correct answer, measure the error, then adjust weights so the next guess is better.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Menebak (prediksi): AI mencoba menjawab dengan bobot yang dimilikinya.",
              en: "Guess (predict): AI answers using its current weights.",
            },
            {
              id: "Mengecek jawaban: tebakan dibandingkan dengan label yang benar.",
              en: "Check: compare the guess with the correct label.",
            },
            {
              id: "Menghitung loss: seberapa jauh tebakan meleset dari jawaban sebenarnya.",
              en: "Compute loss: how far the guess missed the true answer.",
            },
            {
              id: "Belajar (update): bobot disesuaikan agar tebakan berikutnya lebih baik.",
              en: "Learn (update): adjust weights so the next guess is better.",
            },
          ],
        },
        {
          type: "table",
          headers: [
            { id: "Istilah", en: "Term" },
            { id: "Fungsi", en: "What it does" },
          ],
          rows: [
            [
              { id: "Loss function", en: "Loss function" },
              {
                id: "Skor kesalahan yang ingin dikecilkan selama pelatihan.",
                en: "The error score training tries to shrink.",
              },
            ],
            [
              { id: "Gradient descent", en: "Gradient descent" },
              {
                id: "Cara mencari arah perubahan bobot yang mengurangi kesalahan, seperti menuruni bukit.",
                en: "How AI finds the weight changes that reduce error, like walking downhill.",
              },
            ],
            [
              { id: "Backpropagation", en: "Backpropagation" },
              {
                id: "Umpan balik ke seluruh neuron agar masing-masing tahu harus diperbaiki berapa.",
                en: "Feedback sent to every neuron so each knows how much to adjust.",
              },
            ],
            [
              { id: "Optimizer", en: "Optimizer" },
              {
                id: "Metode pembaruan bobot: SGD yang sederhana atau Adam yang menyesuaikan kecepatan belajar otomatis dan paling banyak dipakai.",
                en: "Weight-update method: plain SGD or Adam, which adapts the learning rate automatically and is most widely used.",
              },
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Bobot adalah ingatan AI",
            en: "Weights are AI's memory",
          },
          text: {
            id: "Setelah pelatihan, yang tersimpan adalah nilai bobot. AI pintar adalah AI dengan kombinasi bobot yang tepat untuk tugasnya.",
            en: "After training, the stored values are weights. A smart AI has the right weights for its task.",
          },
        },
      ],
    },
    {
      id: "epochs-and-generalization",
      title: {
        id: "Epoch, Batch, dan Overfitting",
        en: "Epochs, Batches, and Overfitting",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Manusia juga menyetel tombol awal sebelum pelatihan: learning rate menentukan seberapa cepat bobot diubah (terlalu cepat membuat ceroboh, terlalu lambat membuat lama), sedangkan jumlah epoch menentukan berapa kali materi diulang.",
            en: "Humans also set starting knobs: learning rate controls how fast weights change (too fast is reckless, too slow takes forever), while epochs set how often material repeats.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Epoch: satu putaran belajar memakai seluruh dataset; model biasanya butuh puluhan hingga ratusan epoch.",
              en: "Epoch: one full pass over the dataset; models often need dozens to hundreds of epochs.",
            },
            {
              id: "Batch: kelompok kecil data yang diproses dalam satu langkah pembaruan, seperti belajar dicicil per bab.",
              en: "Batch: a small data group processed in one step, like studying one chapter at a time.",
            },
            {
              id: "Iteration: jumlah langkah belajar dalam satu epoch, yaitu banyaknya batch yang diproses.",
              en: "Iteration: number of learning steps in one epoch, equal to the number of batches.",
            },
          ],
        },
        {
          type: "table",
          headers: [
            { id: "Kondisi", en: "Condition" },
            { id: "Tanda", en: "Symptom" },
            { id: "Solusi", en: "Fix" },
          ],
          rows: [
            [
              { id: "Underfitting", en: "Underfitting" },
              {
                id: "AI belum belajar cukup, seperti siswa yang hanya membaca judul bab.",
                en: "AI has not learned enough, like a student reading only chapter titles.",
              },
              {
                id: "Latih lebih lama atau tambah data yang relevan.",
                en: "Train longer or add more relevant data.",
              },
            ],
            [
              { id: "Overfitting", en: "Overfitting" },
              {
                id: "AI terlalu menghafal data latihan sehingga bagus saat latihan tetapi jelek pada data baru.",
                en: "AI memorizes training data too closely: good in practice, poor on new data.",
              },
              {
                id: "Beri data latihan lebih bervariasi dan pantau data validasi.",
                en: "Add more varied training data and monitor validation data.",
              },
            ],
          ],
        },
      ],
    },
    {
      id: "evaluation-and-specialization",
      title: {
        id: "Evaluasi dan Spesialisasi Model",
        en: "Evaluation and Specialization",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Agar penilaian adil, data dibagi tiga. Rapor model dilihat dari akurasi, yaitu persentase jawaban benar (90 benar dari 100 soal berarti 90%), dan confusion matrix yang menunjukkan pola kesalahan spesifik, misalnya kucing sering dikira anjing.",
            en: "To keep evaluation fair, data is split three ways. A model's report card shows accuracy, the share of correct answers (90 of 100 means 90%), and a confusion matrix revealing specific errors, such as cats mistaken for dogs.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Training set (buku pelajaran): data untuk belajar sehari-hari.",
              en: "Training set (textbook): data for everyday learning.",
            },
            {
              id: "Validation set (try out): data untuk latihan ujian dan mengukur kemampuan sementara.",
              en: "Validation set (mock exam): data for practice tests and checking progress.",
            },
            {
              id: "Test set (ujian akhir): soal rahasia yang hanya dibuka di akhir; model tidak boleh melihatnya selama pelatihan.",
              en: "Test set (final exam): secret questions opened once at the end, never seen during training.",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Fine-tuning: mengambil spesialisasi",
            en: "Fine-tuning: picking a specialty",
          },
          text: {
            id: "Setelah menguasai pengetahuan umum, model bisa dilatih lagi dengan data khusus menjadi ahli, misalnya mengenali jenis bunga. Prosesnya jauh lebih cepat daripada melatih dari nol, mirip dokter umum yang mengambil spesialisasi.",
            en: "After mastering general knowledge, a model can be trained on focused data to become a specialist, such as spotting flower species. This is much faster than training from scratch, like a doctor specializing.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Data yang berkualitas, beragam, dan berlabel benar menentukan kualitas hasil belajar AI.",
      en: "High-quality, diverse, correctly labeled data determines how well AI learns.",
    },
    {
      id: "Pelatihan adalah siklus berulang: prediksi, hitung kesalahan, lalu perbaiki bobot.",
      en: "Training is a repeating loop: predict, measure the error, then adjust the weights.",
    },
    {
      id: "Bobot adalah ingatan AI; learning rate dan jumlah epoch adalah pengaturan awal dari manusia.",
      en: "Weights are AI's memory; learning rate and epoch count are starting settings chosen by humans.",
    },
    {
      id: "Uji model pada data yang belum pernah dilihatnya agar terbukti memahami pola, bukan menghafal.",
      en: "Test a model on unseen data to confirm it understands patterns rather than memorizing.",
    },
  ],
  discussion: [
    {
      id: "Jika data latihan berisi label yang salah, gejala apa yang muncul saat model diuji dengan data baru?",
      en: "If training labels are wrong, what symptoms appear when the model is tested on new data?",
    },
    {
      id: "Mengapa test set tidak boleh dipakai berulang kali untuk menyetel model?",
      en: "Why should the test set never be reused to tune a model?",
    },
    {
      id: "Bandingkan overfitting dan underfitting dengan analogi siswa. Bagaimana cara mendeteksinya?",
      en: "Compare overfitting and underfitting with the student analogy. How can each be detected?",
    },
  ],
  relatedToolSlugs: ["algorithm-planner", "data-analysis"],
};

export default article;
