import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "neural-networks",
  title: {
    id: "Jaringan Saraf Tiruan (Neural Networks)",
    en: "Neural Networks",
  },
  description: {
    id: "Memahami cara kerja jaringan saraf tiruan: neuron dan lapisan, perhitungan bobot, proses pelatihan dengan backpropagation, deep learning, serta kekuatan dan keterbatasannya.",
    en: "Understand how artificial neural networks work: neurons and layers, weight computations, training with backpropagation, deep learning, plus their strengths and limits.",
  },
  category: "fundamentals",
  phases: ["E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "inspiration",
      title: {
        id: "Terinspirasi Cara Kerja Otak",
        en: "Inspired by the Brain",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Jaringan saraf tiruan (artificial neural network) adalah metode AI yang terinspirasi dari cara neuron di otak saling terhubung. Dalam komputer, 'neuron' hanyalah fungsi matematika sederhana: ia menerima beberapa angka, mengolahnya, lalu mengirim satu angka keluaran ke neuron berikutnya. Neuron-neuron disusun dalam lapisan (layers) dan dihubungkan oleh bobot (weights) yang dapat diatur.",
            en: "An artificial neural network is an AI method inspired by how neurons in the brain connect to each other. In a computer, a 'neuron' is just a simple mathematical function: it receives several numbers, processes them, then sends one output number to the next neuron. Neurons are arranged in layers and connected by adjustable weights.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Terinspirasi, bukan tiruan otak",
            en: "Inspired, not a brain replica",
          },
          text: {
            id: "Jaringan saraf AI tidak meniru biologi secara harfiah. Ia adalah model matematika dengan banyak parameter yang belajar dari data; istilah 'neuron' hanyalah analogi untuk unit penghitung sederhana.",
            en: "An AI neural network does not copy biology literally. It is a mathematical model with many parameters that learns from data; the word 'neuron' is only an analogy for a simple computing unit.",
          },
        },
      ],
    },
    {
      id: "neurons-and-layers",
      title: {
        id: "Neuron, Bobot, dan Lapisan",
        en: "Neurons, Weights, and Layers",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Setiap neuron menjumlahkan hasil kali input dengan bobotnya, menambahkan bias, lalu menerapkan fungsi aktivasi. Fungsi aktivasi seperti ReLU atau sigmoid menambahkan kemampuan menangkap pola tidak linear; tanpa itu, bertumpuk lapisan pun hanya setara satu operasi linear sederhana. Lapisan masukan menerima data mentah, lapisan tersembunyi mengekstrak ciri yang makin abstrak, dan lapisan keluaran menghasilkan skor akhir.",
            en: "Each neuron sums the products of its inputs and weights, adds a bias, then applies an activation function. Activation functions such as ReLU or sigmoid add the ability to capture non-linear patterns; without them, stacking layers would be equivalent to just one simple linear operation. The input layer receives raw data, hidden layers extract increasingly abstract features, and the output layer produces final scores.",
          },
        },
        {
          type: "example",
          title: {
            id: "Contoh: mengenali angka tulisan tangan",
            en: "Example: recognizing handwritten digits",
          },
          text: {
            id: "Foto angka berukuran 28x28 piksel menjadi 784 angka masukan. Lapisan tersembunyi pertama mendeteksi tepi dan garis, lapisan berikutnya menggabungkan menjadi lengkungan dan lingkaran, lalu lapisan keluaran memberikan 10 skor peluang untuk angka 0 sampai 9. Jika skor tertinggi ada pada angka 7, model menebak 7.",
            en: "A 28x28 pixel digit photo becomes 784 input numbers. The first hidden layer detects edges and lines, later layers combine them into curves and loops, and the output layer gives 10 probability scores for digits 0 through 9. If the highest score is on the digit 7, the model predicts 7.",
          },
        },
        {
          type: "example",
          title: {
            id: "Contoh: hitungan satu neuron",
            en: "Example: one neuron's computation",
          },
          text: {
            id: "Input x1 = 2 dan x2 = 3; bobot w1 = 0,5 dan w2 = -1; bias b = 1. Jumlah = (2 x 0,5) + (3 x -1) + 1 = 1 - 3 + 1 = -1. Setelah fungsi ReLU (mengambil nilai maksimum antara 0 dan hasil), keluarannya 0; setelah sigmoid, keluarannya sekitar 0,27. Bobot yang terus disesuaikan saat pelatihan adalah 'ingatan' utama jaringan saraf.",
            en: "Inputs x1 = 2 and x2 = 3; weights w1 = 0.5 and w2 = -1; bias b = 1. Sum = (2 x 0.5) + (3 x -1) + 1 = 1 - 3 + 1 = -1. After ReLU (taking the maximum of 0 and the result), the output is 0; after sigmoid, the output is about 0.27. Weights, adjusted continuously during training, are the neural network's main 'memory'.",
          },
        },
      ],
    },
    {
      id: "training",
      title: {
        id: "Bagaimana Jaringan Saraf Belajar",
        en: "How Neural Networks Learn",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Jaringan saraf belajar melalui siklus berulang pada data pelatihan. Model membuat prediksi, menghitung seberapa jauh prediksi itu dari jawaban benar (loss), lalu menelusuri ke belakang untuk mengetahui bagaimana setiap bobot menyumbang kesalahan (backpropagation). Bobot kemudian digeser sedikit ke arah yang mengurangi kesalahan menggunakan gradient descent, dengan ukuran langkah yang disebut learning rate. Satu putaran penuh atas data pelatihan disebut epoch.",
            en: "A neural network learns through repeated cycles over training data. The model makes a prediction, computes how far that prediction is from the correct answer (loss), then traces backward to find how each weight contributed to the error (backpropagation). Weights are then nudged slightly in the direction that reduces error using gradient descent, with a step size called the learning rate. One full pass over the training data is called an epoch.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Tahap", en: "Stage" },
            { id: "Yang terjadi", en: "What happens" },
            { id: "Contoh: mengenali angka 7", en: "Example: recognizing the digit 7" },
          ],
          rows: [
            [
              { id: "Forward pass", en: "Forward pass" },
              {
                id: "Data melewati semua lapisan hingga menghasilkan prediksi",
                en: "Data flows through all layers to produce a prediction",
              },
              {
                id: "Model salah yakin: memberi peluang 80% untuk angka 3",
                en: "The model is wrongly confident: it gives an 80% probability to the digit 3",
              },
            ],
            [
              { id: "Hitung loss", en: "Compute loss" },
              {
                id: "Selisih prediksi dan label benar diukur",
                en: "The gap between prediction and correct label is measured",
              },
              {
                id: "Label sebenarnya 7, sehingga loss besar",
                en: "The true label is 7, so the loss is large",
              },
            ],
            [
              { id: "Backpropagation", en: "Backpropagation" },
              {
                id: "Gradien dihitung mundur untuk tiap bobot",
                en: "Gradients are computed backward for each weight",
              },
              {
                id: "Bobot yang membuat bentuk angka mirip 3 dikoreksi",
                en: "Weights that made the shape look like a 3 are corrected",
              },
            ],
            [
              { id: "Update bobot", en: "Weight update" },
              {
                id: "Gradient descent menggeser bobot melawan arah gradien",
                en: "Gradient descent moves weights against the gradient",
              },
              {
                id: "Setelah banyak epoch, peluang untuk angka 7 meningkat",
                en: "After many epochs, the probability for the digit 7 increases",
              },
            ],
          ],
        },
      ],
    },
    {
      id: "deep-learning",
      title: {
        id: "Deep Learning dan LLM",
        en: "Deep Learning and LLMs",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Jaringan dengan banyak lapisan tersembunyi disebut deep learning. Arsitekturnya disesuaikan dengan jenis data: convolutional neural network (CNN) cocok untuk gambar karena mendeteksi pola lokal seperti tepi dan sudut; transformer cocok untuk teks dan audio karena mekanisme attention-nya menangkap hubungan antar-token. LLM adalah jaringan saraf transformer raksasa dengan miliaran parameter yang dilatih memprediksi token berikutnya, dan embedding di dalamnya juga dipelajari oleh jaringan saraf.",
            en: "Networks with many hidden layers are called deep learning. Their architecture is matched to the data type: convolutional neural networks (CNNs) suit images because they detect local patterns like edges and corners; transformers suit text and audio because their attention mechanism captures relationships between tokens. LLMs are giant transformer neural networks with billions of parameters trained to predict the next token, and the embeddings inside them are learned by the network too.",
          },
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Deep bukan berarti sadar",
            en: "Deep does not mean conscious",
          },
          text: {
            id: "Istilah deep merujuk pada banyaknya lapisan, bukan kesadaran atau pemahaman. Jaringan saraf tetap alat pengenal pola statistik yang bisa keliru, terutama ketika menghadapi data yang berbeda dari pelatihannya.",
            en: "The word deep refers to the number of layers, not consciousness or understanding. A neural network is still a statistical pattern recognizer that can be wrong, especially when facing data unlike its training data.",
          },
        },
      ],
    },
    {
      id: "strengths-limits",
      title: {
        id: "Kekuatan dan Keterbatasan",
        en: "Strengths and Limitations",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Kekuatan jaringan saraf terletak pada kemampuannya mempelajari ciri penting langsung dari data, sehingga aturan tidak perlu ditulis manual. Namun model ini rakus data dan daya komputasi, sulit dijelaskan secara rinci (sering disebut kotak hitam), dapat mengalami overfitting, dan rapuh terhadap gangguan kecil yang tidak biasa pada input.",
            en: "The strength of neural networks lies in their ability to learn important features directly from data, so rules need not be written by hand. However, these models are hungry for data and computing power, are hard to explain in detail (often called black boxes), can overfit, and are fragile to unusual small disturbances in their input.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Kuat: mengenali pola rumit pada gambar, suara, dan bahasa, seperti pengenalan wajah atau terjemahan otomatis.",
              en: "Strong at: recognizing complex patterns in images, sound, and language, such as face recognition or automatic translation.",
            },
            {
              id: "Kuat: belajar fitur otomatis dari data mentah tanpa rekayasa fitur manual.",
              en: "Strong at: learning features automatically from raw data without manual feature engineering.",
            },
            {
              id: "Lemah: boros data dan energi; pelatihan model besar membutuhkan banyak GPU dan waktu.",
              en: "Weak at: data and energy hunger; training large models needs many GPUs and time.",
            },
            {
              id: "Lemah: sulit diinterpretasi, bisa mewarisi bias data, dan mudah tertipu oleh input yang dimodifikasi halus.",
              en: "Weak at: interpretability, inheriting data bias, and can be fooled by subtly modified inputs.",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Bedah sebagai operasi matematika",
            en: "Break it down as math",
          },
          text: {
            id: "Untuk melihat bahwa jaringan saraf hanyalah rangkaian operasi matematika, coba tulis kode forward pass sederhana di Code Explainer atau susun arsitektur langkah demi langkah dengan Algorithm Planner.",
            en: "To see that a neural network is just a chain of mathematical operations, try writing simple forward-pass code in the Code Explainer or lay out an architecture step by step with the Algorithm Planner.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Jaringan saraf tiruan terdiri atas neuron matematika sederhana yang tersusun dalam lapisan dan dihubungkan oleh bobot.",
      en: "An artificial neural network consists of simple mathematical neurons arranged in layers and connected by weights.",
    },
    {
      id: "Neuron menjumlahkan input berbobot, menambahkan bias, dan menerapkan fungsi aktivasi agar model bisa mempelajari pola tidak linear.",
      en: "A neuron sums weighted inputs, adds a bias, and applies an activation function so the model can learn non-linear patterns.",
    },
    {
      id: "Pelatihan berulang melalui forward pass, perhitungan loss, backpropagation, dan pembaruan bobot dengan gradient descent.",
      en: "Training repeats forward pass, loss computation, backpropagation, and weight updates via gradient descent.",
    },
    {
      id: "Deep learning dan LLM adalah jaringan saraf besar yang kuat mengenali pola, tetapi boros data, sulit dijelaskan, dan bisa keliru.",
      en: "Deep learning and LLMs are large neural networks powerful at pattern recognition, but data-hungry, hard to explain, and fallible.",
    },
  ],
  discussion: [
    {
      id: "Mengapa fungsi aktivasi diperlukan dalam jaringan saraf? Apa yang terjadi jika semua neuron hanya menjumlahkan input secara linear?",
      en: "Why are activation functions needed in a neural network? What happens if all neurons only combine inputs linearly?",
    },
    {
      id: "Jelaskan dengan kata-katamu sendiri bagaimana backpropagation membantu model belajar dari kesalahan pada contoh angka 7.",
      en: "Explain in your own words how backpropagation helps a model learn from its mistake on the digit 7 example.",
    },
    {
      id: "Sebutkan dua risiko menggunakan model jaringan saraf tanpa pengawasan manusia, dan bagaimana cara menguranginya.",
      en: "Name two risks of using a neural network model without human oversight, and how to reduce them.",
    },
  ],
  relatedToolSlugs: ["algorithm-planner", "code-explainer"],
};

export default article;
