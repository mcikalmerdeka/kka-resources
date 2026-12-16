import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "machine-learning-basics",
  title: {
    id: "Dasar-Dasar Machine Learning",
    en: "Machine Learning Basics",
  },
  description: {
    id: "Mengenal cara machine learning belajar dari data, jenis-jenisnya, alur kerja pelatihan model, cara mengevaluasi hasil, dan risiko bias pada data.",
    en: "Discover how machine learning learns from data, its main types, the model training workflow, how to evaluate results, and the risk of bias in data.",
  },
  category: "fundamentals",
  phases: ["D", "E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "what-is-ml",
      title: {
        id: "Belajar Pola dari Data",
        en: "Learning Patterns from Data",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Machine learning (ML) adalah cabang AI yang memungkinkan komputer belajar pola dari data untuk membuat prediksi atau keputusan, tanpa aturan yang ditulis satu per satu oleh manusia. Pada pemrograman biasa, manusia menulis aturan lalu komputer memberi jawaban. Pada ML, kita memberi data beserta contoh jawaban, lalu komputer menemukan pola yang menjadi sebuah model.",
            en: "Machine learning (ML) is a branch of AI that lets computers learn patterns from data to make predictions or decisions, without rules written one by one by humans. In ordinary programming, humans write rules and the computer gives answers. In ML, we provide data along with example answers, and the computer finds patterns that become a model.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Bukan sihir, bukan sekadar menghafal",
            en: "Not magic, not just memorizing",
          },
          text: {
            id: "Model ML mencari pola statistik yang bisa digeneralisasi ke data baru. Jika datanya sedikit, kotor, atau bias, hasilnya juga tidak dapat dipercaya. Prinsip ini sering disebut garbage in, garbage out.",
            en: "An ML model looks for statistical patterns that generalize to new data. If the data is scarce, messy, or biased, the results cannot be trusted either. This principle is often called garbage in, garbage out.",
          },
        },
      ],
    },
    {
      id: "types",
      title: {
        id: "Tiga Jenis Utama Machine Learning",
        en: "Three Main Types of Machine Learning",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Berdasarkan jenis data dan tujuannya, ML umumnya dibagi menjadi supervised learning, unsupervised learning, dan reinforcement learning. Ketiganya memakai ide yang sama, yaitu belajar dari pengalaman, tetapi cara belajarnya berbeda.",
            en: "Based on the type of data and goal, ML is generally divided into supervised learning, unsupervised learning, and reinforcement learning. All three share the same idea, learning from experience, but they learn in different ways.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Jenis", en: "Type" },
            { id: "Data", en: "Data" },
            { id: "Tujuan", en: "Goal" },
            { id: "Contoh", en: "Example" },
          ],
          rows: [
            [
              { id: "Supervised learning", en: "Supervised learning" },
              {
                id: "Berlabel (fitur + jawaban benar)",
                en: "Labeled (features + correct answers)",
              },
              {
                id: "Memprediksi kategori (klasifikasi) atau angka (regresi)",
                en: "Predict a category (classification) or a number (regression)",
              },
              {
                id: "Filter spam, analisis sentimen ulasan, prediksi harga rumah",
                en: "Spam filter, review sentiment analysis, house price prediction",
              },
            ],
            [
              { id: "Unsupervised learning", en: "Unsupervised learning" },
              { id: "Tanpa label", en: "Unlabeled" },
              {
                id: "Menemukan kelompok atau pola tersembunyi",
                en: "Find hidden groups or patterns",
              },
              {
                id: "Segmentasi pelanggan, pengelompokan topik berita",
                en: "Customer segmentation, grouping news topics",
              },
            ],
            [
              { id: "Reinforcement learning", en: "Reinforcement learning" },
              {
                id: "Interaksi dengan lingkungan dan hadiah (reward)",
                en: "Interaction with an environment and rewards",
              },
              {
                id: "Belajar kebijakan terbaik melalui coba-coba",
                en: "Learn the best policy through trial and error",
              },
              {
                id: "Agen permainan catur, robot berjalan, pengatur lalu lintas",
                en: "Chess-playing agents, walking robots, traffic light control",
              },
            ],
          ],
        },
      ],
    },
    {
      id: "workflow",
      title: {
        id: "Alur Kerja Proyek Machine Learning",
        en: "The Machine Learning Workflow",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Membangun model ML bukan hanya soal memilih algoritma. Sebagian besar waktu biasanya dihabiskan untuk memahami masalah dan menyiapkan data. Data dibagi menjadi himpunan latih (training) untuk membentuk model, validasi untuk memilih pengaturan, dan uji (test) untuk mengukur performa pada data yang belum pernah dilihat model.",
            en: "Building an ML model is not just about choosing an algorithm. Most of the time is usually spent understanding the problem and preparing data. Data is split into a training set to build the model, a validation set to tune settings, and a test set to measure performance on data the model has never seen.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Rumuskan masalah dan ukuran keberhasilan, misalnya 'menebak apakah email spam'.",
              en: "Define the problem and success measure, for example 'predict whether an email is spam'.",
            },
            {
              id: "Kumpulkan dan bersihkan data: perbaiki nilai kosong, duplikat, dan kesalahan penulisan.",
              en: "Collect and clean data: fix missing values, duplicates, and typos.",
            },
            {
              id: "Pisahkan data menjadi bagian latih, validasi, dan uji sebelum model dibuat.",
              en: "Split data into training, validation, and test sets before building the model.",
            },
            {
              id: "Latih model pada data latih dan pilih pengaturan yang terbaik menggunakan data validasi.",
              en: "Train the model on training data and choose the best settings using validation data.",
            },
            {
              id: "Uji pada data uji yang belum pernah dilihat, lalu pantau performanya saat dipakai nyata.",
              en: "Test on unseen test data, then monitor performance when it is used in the real world.",
            },
          ],
        },
        {
          type: "example",
          title: {
            id: "Fitur dan label",
            en: "Features and labels",
          },
          text: {
            id: "Untuk memprediksi harga rumah, fitur adalah informasi yang kita berikan kepada model (luas tanah, jumlah kamar, jarak ke sekolah), sedangkan label adalah jawaban yang ingin dipelajari (harga rumah). Jika data latih hanya berisi rumah di satu kota, model bisa meleset saat digunakan untuk kota lain dengan karakter harga berbeda.",
            en: "To predict house prices, features are the inputs we give the model (land area, number of rooms, distance to school), while the label is the answer we want to learn (the house price). If training data only contains houses in one city, the model may miss the mark when used in another city with different price patterns.",
          },
        },
      ],
    },
    {
      id: "evaluation-and-bias",
      title: {
        id: "Evaluasi, Overfitting, dan Bias",
        en: "Evaluation, Overfitting, and Bias",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Akurasi saja tidak cukup untuk menilai model. Overfitting terjadi ketika model menghafal data latih, termasuk kebetulan dan gangguannya, sehingga sangat bagus di data latih tetapi buruk di data baru. Sebaliknya, model yang terlalu sederhana mengalami underfitting dan gagal menangkap pola penting. Karena itu, evaluasi selalu dilakukan pada data uji yang terpisah.",
            en: "Accuracy alone is not enough to judge a model. Overfitting happens when a model memorizes the training data, including its coincidences and noise, so it performs very well on training data but poorly on new data. Conversely, a model that is too simple underfits and fails to capture important patterns. Therefore evaluation is always done on a separate test set.",
          },
        },
        {
          type: "example",
          title: {
            id: "Jebakan akurasi 99%",
            en: "The 99% accuracy trap",
          },
          text: {
            id: "Bayangkan 1.000 email berisi 990 email biasa dan 10 spam. Model yang selalu menebak 'bukan spam' punya akurasi 99%, tetapi tidak pernah menangkap satu pun spam. Untuk kasus yang tidak seimbang, kita perlu metrik lain: recall (berapa banyak spam yang berhasil ditangkap) dan precision (berapa banyak email yang ditandai spam benar-benar spam).",
            en: "Imagine 1,000 emails with 990 ordinary emails and 10 spam. A model that always predicts 'not spam' has 99% accuracy, yet it never catches a single spam email. For imbalanced cases we need other metrics: recall (how much spam is caught) and precision (how many emails flagged as spam really are spam).",
          },
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Bias dalam data",
            en: "Bias in data",
          },
          text: {
            id: "Model belajar dari data yang dibuat manusia, sehingga bias bisa terbawa. Jika data rekrutmen lama lebih banyak mencatat laki-laki, model bisa cenderung meremehkan pelamar perempuan. Periksa siapa yang terwakili dan siapa yang terlewat dalam data.",
            en: "Models learn from data created by humans, so bias can carry over. If old hiring data records mostly men, a model may tend to underestimate women applicants. Check who is represented and who is missing in the data.",
          },
        },
      ],
    },
    {
      id: "practice",
      title: {
        id: "Menguji Pola di Sekitar Kita",
        en: "Testing Patterns Around Us",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Kamu bisa melihat prinsip ML bekerja melalui alat belajar di laboratorium ini. Sentiment Explorer menunjukkan bagaimana teks ulasan dikelompokkan sebagai positif atau negatif, Data Analysis membantumu menemukan pola dan kecenderungan dalam data, dan Animal Guessing melatihmu menarik kesimpulan dari petunjuk yang semakin spesifik.",
            en: "You can see ML principles at work through the learning tools in this laboratory. Sentiment Explorer shows how review text is grouped as positive or negative, Data Analysis helps you find patterns and trends in data, and Animal Guessing trains you to draw conclusions from increasingly specific clues.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Tiga pertanyaan kritis",
            en: "Three critical questions",
          },
          text: {
            id: "Saat bertemu sistem ML, tanyakan: data apa yang dipakai untuk melatihnya, seberapa baik performanya pada data baru, dan siapa yang bisa dirugikan jika model salah? Kebiasaan ini membuatmu menjadi pengguna teknologi yang kritis, bukan sekadar pengikut.",
            en: "When you meet an ML system, ask: what data was it trained on, how well does it perform on new data, and who could be harmed if the model is wrong? This habit makes you a critical technology user rather than a passive follower.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Machine learning memungkinkan komputer belajar pola dari data untuk membuat prediksi, bukan sekadar menjalankan aturan tetap.",
      en: "Machine learning lets computers learn patterns from data to make predictions, rather than merely following fixed rules.",
    },
    {
      id: "Tiga jenis utama ML adalah supervised, unsupervised, dan reinforcement learning, yang berbeda pada data dan tujuannya.",
      en: "The three main ML types are supervised, unsupervised, and reinforcement learning, which differ in their data and goals.",
    },
    {
      id: "Kualitas data dan pemisahan data latih, validasi, serta uji sangat menentukan keandalan model.",
      en: "Data quality and separating training, validation, and test data strongly determine model reliability.",
    },
    {
      id: "Akurasi bisa menyesatkan pada data tidak seimbang; model juga bisa overfitting dan mewarisi bias dari data pelatihannya.",
      en: "Accuracy can mislead on imbalanced data; models can also overfit and inherit bias from their training data.",
    },
  ],
  discussion: [
    {
      id: "Bedakan supervised learning dan unsupervised learning menggunakan satu contoh masalah di sekolah yang belum disebut di artikel.",
      en: "Distinguish supervised learning and unsupervised learning using one school problem not mentioned in the article.",
    },
    {
      id: "Mengapa model yang selalu menebak 'bukan spam' terlihat akurat tetapi sebenarnya tidak berguna? Metrik apa yang lebih tepat?",
      en: "Why does a model that always predicts 'not spam' look accurate but is actually useless? Which metrics are more suitable?",
    },
    {
      id: "Jika kamu diminta membangun model untuk memilih siswa penerima beasiswa, data apa yang harus diperiksa agar model tidak merugikan kelompok tertentu?",
      en: "If you were asked to build a model to select scholarship recipients, what data would you examine to ensure the model does not disadvantage certain groups?",
    },
  ],
  relatedToolSlugs: ["animal-guessing", "sentiment-explorer", "data-analysis"],
};

export default article;
