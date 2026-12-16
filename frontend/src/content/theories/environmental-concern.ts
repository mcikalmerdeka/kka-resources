import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "environmental-concern",
  title: {
    id: "Kekhawatiran Lingkungan pada AI",
    en: "AI's Environmental Concern",
  },
  description: {
    id: "Mengungkap biaya tersembunyi kecerdasan buatan bagi planet kita, dari konsumsi listrik dan air hingga sampah elektronik, serta solusi menuju AI yang lebih hijau.",
    en: "The hidden costs artificial intelligence imposes on our planet, from electricity and water to electronic waste, and solutions toward greener AI.",
  },
  category: "society",
  phases: ["D", "E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "hidden-cost",
      title: {
        id: "Biaya Tersembunyi di Balik AI",
        en: "The Hidden Cost Behind AI",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Kecerdasan buatan sangat membantu kita, mulai dari mengerjakan tugas hingga membuat gambar. Namun di balik kecanggihannya, AI ternyata \"lapar\" dan \"haus\". Setiap model harus dilatih terlebih dahulu, dan setiap kali kita memakainya, komputer di pusat data bekerja keras sehingga menghasilkan panas dan menghabiskan energi.",
            en: "AI helps us a lot, from finishing assignments to generating images. Yet behind its sophistication, AI is surprisingly \"hungry\" and \"thirsty\". Every model must be trained first, and each use makes data center computers work hard, generating heat and consuming energy.",
          },
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Fakta pelatihan model besar",
            en: "A fact about training large models",
          },
          text: {
            id: "Melatih satu model AI besar seperti GPT-3 menghasilkan sekitar 552 ton CO2. Angka ini setara dengan polusi dari 123 mobil bensin yang dikendarai selama setahun penuh.",
            en: "Training a single large AI model such as GPT-3 emits roughly 552 tons of CO2. That is comparable to the pollution from 123 gasoline cars driven for an entire year.",
          },
        },
      ],
    },
    {
      id: "energy-and-data-centers",
      title: {
        id: "Konsumsi Energi dan Pusat Data",
        en: "Energy Consumption and Data Centers",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Sebelum AI bisa pintar, ia harus \"sekolah\" dengan dukungan ribuan komputer canggih yang menyala terus selama berbulan-bulan. Setelah itu, setiap pertanyaan yang kita ajukan juga memerlukan listrik di tahap penggunaan atau inference. Semakin berat tugasnya, semakin besar energinya.",
            en: "Before AI becomes capable, it must \"go to school\" on thousands of powerful computers running for months. Afterward, every question still draws electricity during inference. The heavier the task, the more energy it takes.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Tahap atau aktivitas", en: "Stage or activity" },
            { id: "Perkiraan dampak energi", en: "Estimated energy impact" },
          ],
          rows: [
            [
              { id: "Pelatihan model besar (training)", en: "Training a large model" },
              {
                id: "Ribuan komputer menyala berbulan-bulan; GPT-3 diperkirakan menghasilkan 552 ton CO2.",
                en: "Thousands of computers run for months; GPT-3 is estimated to emit 552 tons of CO2.",
              },
            ],
            [
              { id: "Pencarian Google biasa", en: "An ordinary Google search" },
              {
                id: "Setara menyalakan lampu sebentar.", en: "Comparable to turning on a light briefly.",
              },
            ],
            [
              { id: "Membuat satu gambar dengan AI", en: "Generating one image with AI" },
              {
                id: "Sekitar 2,91 Wh, kira-kira setara dengan mengisi daya ponsel sampai penuh.",
                en: "About 2.91 Wh, comparable to charging a smartphone to full.",
              },
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Skala pusat data",
            en: "The scale of data centers",
          },
          text: {
            id: "AI tinggal di gedung raksasa berisi ribuan rak komputer. Konsumsi listrik pusat data global pernah dilaporkan mencapai sekitar 460 terawatt-jam, setara konsumsi listrik sebuah negara seperti Prancis, dan beberapa proyeksi memperkirakan pangsanya terhadap listrik dunia akan terus naik hingga sekitar 0,5% pada 2027.",
            en: "AI lives in huge buildings filled with thousands of server racks. Global data center electricity use has been reported around 460 terawatt-hours, comparable to a country like France, and some projections expect its share of world electricity to approach roughly 0.5% by 2027.",
          },
        },
      ],
    },
    {
      id: "water-and-ewaste",
      title: {
        id: "Air dan Sampah Elektronik",
        en: "Water and Electronic Waste",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Selain listrik, AI juga haus. Komputer yang bekerja keras menjadi panas dan membutuhkan pendingin, sering kali menggunakan air. Di sisi lain, agar AI makin pintar, perangkat keras lama terus diganti dengan yang baru sehingga menumpuk sampah elektronik.",
            en: "Besides electricity, AI is also thirsty. Hard-working computers get hot and need cooling, often using water. Meanwhile, keeping AI improving means older hardware is constantly replaced, piling up electronic waste.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Sekitar 20 hingga 50 pertanyaan atau percakapan dengan AI dapat \"meminum\" air setara satu botol kemasan 500 ml.",
              en: "Roughly 20 to 50 queries or chats with AI can \"drink\" water equal to one 500 ml bottle.",
            },
            {
              id: "Satu pusat data Google bisa menghabiskan sekitar 1 miliar galon air dalam setahun, cukup untuk memenuhi kebutuhan air warga sekitarnya selama beberapa hari.",
              en: "A single Google data center can consume around 1 billion gallons of water a year, enough to supply nearby residents for several days.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Gunung sampah elektronik",
            en: "A mountain of electronic waste",
          },
          text: {
            id: "Dunia menghasilkan sekitar 62 juta ton sampah elektronik pada 2022. Sampah ini mengandung bahan beracun seperti timbal dan merkuri. Ibaratnya, mengganti perangkat setiap tahun hanya demi model terbaru sama seperti membuang ponsel yang masih berfungsi.",
            en: "The world produced about 62 million tons of electronic waste in 2022. This waste contains toxic substances such as lead and mercury. Replacing devices every year just to get the newest model is like throwing away phones that still work.",
          },
        },
      ],
    },
    {
      id: "toward-green-ai",
      title: {
        id: "Menuju AI Hijau",
        en: "Toward Green AI",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Dampak lingkungan AI bisa ditekan tanpa mematikan inovasi. Kuncinya adalah memilih sumber energi dan merancang sistem yang lebih efisien, mulai dari listrik pembangkit hingga cara program dijalankan.",
            en: "AI's environmental footprint can be reduced without shutting down innovation. The key is cleaner energy and more efficient systems, from electricity generation to how programs run.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Energi hijau: menjalankan pusat data dengan listrik dari matahari, angin, atau air.",
              en: "Green energy: running data centers on electricity from solar, wind, or water.",
            },
            {
              id: "Perangkat keras hemat: merancang chip yang pintar tetapi irit daya.",
              en: "Efficient hardware: designing chips that are capable yet power-frugal.",
            },
            {
              id: "Algoritma cerdas: menulis kode dan model yang menyelesaikan tugas dengan lebih sedikit komputasi.",
              en: "Smarter algorithms: writing code and models that solve tasks with less computation.",
            },
            {
              id: "Pendingin canggih: memakai pendingin cair atau penempatan bawah laut untuk mengurangi beban pendinginan.",
              en: "Advanced cooling: using liquid cooling or underwater placement to reduce cooling demand.",
            },
          ],
        },
        {
          type: "example",
          title: {
            id: "Ketika AI menjadi pahlawan lingkungan",
            en: "When AI becomes an environmental hero",
          },
          text: {
            id: "AI juga dapat membantu menyelamatkan Bumi: memantau penebangan liar dari citra satelit, mengatur jaringan listrik agar tidak boros, dan membantu merancang baterai kendaraan listrik yang lebih awet.",
            en: "AI can also help save the planet: monitoring illegal logging from satellite imagery, balancing power grids so they waste less, and helping design longer-lasting electric vehicle batteries.",
          },
        },
      ],
    },
    {
      id: "what-we-can-do",
      title: {
        id: "Yang Bisa Kita Lakukan",
        en: "What We Can Do",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Kita tidak perlu berhenti memakai AI, tetapi kita perlu cerdas dalam memakainya. Langkah-langkah kecil dari banyak pengguna dapat mengurangi permintaan komputasi yang boros.",
            en: "We need not stop using AI, but we must use it wisely. Small steps from many users can reduce wasteful computing demand.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Gunakan AI dengan bijak: jangan bertanya hal sepele ke AI jika bisa dicari dengan cepat di mesin pencari.",
              en: "Use AI wisely: do not ask AI trivial things that a quick search could answer.",
            },
            {
              id: "Pikir sebelum generate: ingat bahwa satu gambar AI bisa setara energi mengisi daya ponsel sampai penuh.",
              en: "Think before generating: one AI image can use energy comparable to charging a phone to full.",
            },
            {
              id: "Sebarkan informasi: beri tahu teman bahwa \"cloud\" tetap berupa komputer fisik yang butuh listrik dan air.",
              en: "Spread the word: \"the cloud\" is still physical computers needing electricity and water.",
            },
            {
              id: "Dukung teknologi hijau: pilih produk dan layanan yang peduli terhadap efisiensi dan lingkungan.",
              en: "Support green technology: choose products and services that value efficiency and the environment.",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: {
            id: "Setiap klik, setiap percakapan, dan setiap prompt memiliki dampak. AI adalah teknologi hebat, dan justru karena itu kita harus memastikan masa depannya tetap hijau.",
            en: "Every click, chat, and prompt has an impact. AI is powerful, and precisely for that reason we must ensure its future stays green.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "AI memiliki jejak lingkungan yang nyata: pelatihan model besar dan setiap penggunaan rutin sama-sama mengonsumsi listrik.",
      en: "AI has a real environmental footprint: training large models and everyday use both consume electricity.",
    },
    {
      id: "Pusat data juga haus air untuk pendinginan dan mendorong timbulnya sampah elektronik yang mengandung bahan beracun.",
      en: "Data centers are also thirsty for cooling water and contribute to electronic waste containing toxic materials.",
    },
    {
      id: "Solusinya beragam: energi terbarukan, perangkat keras hemat daya, algoritma efisien, dan sistem pendingin yang lebih baik.",
      en: "The solutions are varied: renewable energy, power-efficient hardware, efficient algorithms, and better cooling systems.",
    },
    {
      id: "Pengguna punya peran: gunakan AI secukupnya, pikirkan setiap permintaan yang berat, dan dukung teknologi hijau.",
      en: "Users have a role too: use AI with restraint, think about heavy requests, and support green technology.",
    },
  ],
  discussion: [
    {
      id: "Apakah menurutmu dampak lingkungan dari membuat satu gambar AI masih sebanding dengan manfaatnya? Jelaskan alasanmu.",
      en: "Do you think the environmental impact of generating one AI image is still worth its benefits? Explain your reasoning.",
    },
    {
      id: "Siapa yang seharusnya menanggung biaya membuat AI lebih hijau: perusahaan AI, pemerintah, atau pengguna? Mengapa?",
      en: "Who should bear the cost of making AI greener: AI companies, governments, or users? Why?",
    },
    {
      id: "Bandingkan penggunaan AI yang bisa digantikan pencarian biasa dengan penggunaan yang benar-benar membutuhkan AI. Di mana batasnya?",
      en: "Compare AI uses that could be replaced by ordinary search with uses that truly need AI. Where is the line?",
    },
  ],
  relatedToolSlugs: ["prompt-playground", "data-analysis"],
};

export default article;
