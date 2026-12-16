import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "ai-in-indonesia",
  title: {
    id: "AI di Indonesia: Peluang dari Sawah hingga Kota",
    en: "AI in Indonesia: Opportunities from Farm to City",
  },
  description: {
    id: "Menjelajahi penerapan AI di pertanian, kesehatan, pendidikan, dan UMKM Indonesia, tantangan bahasa dan infrastruktur, serta arah kebijakan nasional.",
    en: "Explore how AI is applied in Indonesian agriculture, health, education, and MSMEs, the challenges of language and infrastructure, and national policy directions.",
  },
  category: "society",
  phases: ["C", "D", "E"],
  readMinutes: 5,
  sections: [
    {
      id: "agriculture-and-food",
      title: {
        id: "Pertanian dan Ketahanan Pangan",
        en: "Agriculture and Food Security",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Sektor pertanian Indonesia menghadapi cuaca yang makin sulit diprediksi, lahan terbatas, dan rantai distribusi panjang. AI dipakai untuk membantu petani dan penyuluh membuat keputusan lebih cepat dengan data yang tersedia.",
            en: "Indonesia's farm sector faces increasingly unpredictable weather, limited land, and long distribution chains. AI is used to help farmers and extension workers make faster decisions with available data.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Deteksi penyakit tanaman: aplikasi ponsel memfoto daun padi atau jagung lalu memberi dugaan penyakit dan saran penanganan.",
              en: "Crop disease detection: phone apps photograph rice or maize leaves and suggest likely diseases and treatment.",
            },
            {
              id: "Prakiraan cuaca dan irigasi: model memakai data satelit dan sensor untuk memperkirakan kebutuhan air dan waktu tanam.",
              en: "Weather and irrigation forecasting: models use satellite and sensor data to estimate water needs and planting windows.",
            },
            {
              id: "Rantai pasok: analisis data harga pasar membantu koperasi dan distributor mengurangi pemborosan hasil panen.",
              en: "Supply chains: market price analytics help cooperatives and distributors reduce harvest waste.",
            },
            {
              id: "Peringatan dini: citra satelit dan model iklim membantu memantau kekeringan, banjir, dan titik panas kebakaran hutan.",
              en: "Early warning: satellite imagery and climate models help monitor drought, floods, and forest fire hotspots.",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Data lokal menentukan",
            en: "Local data matters",
          },
          text: {
            id: "Model yang dilatih hanya dengan data pertanian negara lain bisa salah membaca varietas dan kondisi tanah Indonesia. Solusi yang baik melibatkan petani lokal dalam pengumpulan data dan pengujian di lapangan.",
            en: "Models trained only on foreign farm data can misread Indonesian varieties and soil conditions. Good solutions involve local farmers in data collection and field testing.",
          },
        },
      ],
    },
    {
      id: "health-and-education",
      title: {
        id: "Kesehatan dan Pendidikan",
        en: "Health and Education",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Di layanan kesehatan, AI dipakai sebagai alat bantu skrining, bukan pengganti dokter. Di pendidikan, AI berperan sebagai tutor tambahan dan pembantu guru menyiapkan materi, dengan tantangan besar berupa kualitas bahasa Indonesia dan kesenjangan akses.",
            en: "In healthcare, AI serves as a screening aid, not a replacement for doctors. In education, it acts as an extra tutor and a teacher's assistant for materials, with major challenges in Indonesian-language quality and access gaps.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Bidang", en: "Field" },
            { id: "Contoh penerapan", en: "Example use" },
            { id: "Syarat penting", en: "Key safeguard" },
          ],
          rows: [
            [
              { id: "Kesehatan", en: "Health" },
              {
                id: "Skrining tuberkulosis dari foto rontgen, deteksi dini retinopati diabetes, bantuan administrasi puskesmas",
                en: "Tuberculosis screening from chest X-rays, early diabetic retinopathy detection, clinic administration support",
              },
              {
                id: "Verifikasi tenaga medis dan persetujuan pasien",
                en: "Clinician verification and patient consent",
              },
            ],
            [
              { id: "Pendidikan", en: "Education" },
              {
                id: "Tutor latihan soal adaptif, umpan balik tulisan, bantuan menyusun rencana pembelajaran",
                en: "Adaptive practice tutors, writing feedback, lesson-plan drafting support",
              },
              {
                id: "Koreksi guru dan pemeriksaan bias",
                en: "Teacher review and bias checks",
              },
            ],
          ],
        },
        {
          type: "example",
          title: {
            id: "Contoh: puskesmas daerah",
            en: "Example: a regional community clinic",
          },
          text: {
            id: "Puskesmas dengan satu dokter bisa memakai bantuan AI untuk mengurutkan prioritas pasien dan mengingatkan jadwal kontrol, tetapi diagnosis tetap ditegakkan oleh tenaga medis dan rekam medis pasien dilindungi sesuai UU PDP.",
            en: "A clinic with one doctor could use AI assistance to prioritise patients and remind them of follow-ups, but diagnoses remain with medical staff and patient records stay protected under the PDP Law.",
          },
        },
      ],
    },
    {
      id: "umkm-and-language",
      title: {
        id: "UMKM dan Keragaman Bahasa",
        en: "MSMEs and Language Diversity",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "UMKM menyumbang porsi besar ekonomi Indonesia. AI generatif membuka akses ke alat yang dulu mahal—desain kemasan, deskripsi produk, pembukuan sederhana, dan layanan pelanggan—asalkan pelaku usaha tahu batas kemampuannya.",
            en: "MSMEs make up a large share of Indonesia's economy. Generative AI opens access to tools once costly—packaging design, product descriptions, simple bookkeeping, and customer service—provided owners know their limits.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Pemasaran: menulis deskripsi produk dan ide konten media sosial dalam bahasa Indonesia dan Inggris.",
              en: "Marketing: writing product descriptions and social media content ideas in Indonesian and English.",
            },
            {
              id: "Operasional: merangkum pesanan WhatsApp dan membuat draf balasan yang sopan.",
              en: "Operations: summarising WhatsApp orders and drafting polite replies.",
            },
            {
              id: "Bahasa daerah: Indonesia memiliki lebih dari 700 bahasa daerah, banyak yang belum terwakili baik dalam model AI sehingga terjemahan dan transkripsi perlu diperiksa manusia.",
              en: "Regional languages: Indonesia has over 700 regional languages, many still poorly represented in AI models, so translation and transcription need human review.",
            },
            {
              id: "Bahasa Indonesia sehari-hari: campuran bahasa gaul dan istilah daerah sering membuat model keliru memahami maksud pelanggan.",
              en: "Everyday Indonesian: mixtures of slang and regional terms often cause models to misread customer intent.",
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Kedaulatan data dan bahasa",
            en: "Data and language sovereignty",
          },
          text: {
            id: "Pengembangan model bahasa Indonesia dan daerah—oleh universitas, komunitas peneliti, dan perusahaan lokal—penting agar manfaat AI tidak hanya bergantung pada model asing yang kurang memahami konteks budaya setempat.",
            en: "Developing Indonesian and regional language models—by universities, research communities, and local firms—matters so AI benefits do not depend solely on foreign models that poorly understand local cultural context.",
          },
        },
      ],
    },
    {
      id: "challenges-and-direction",
      title: {
        id: "Tantangan dan Arah Kebijakan",
        en: "Challenges and Policy Direction",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Indonesia telah memiliki Strategi Nasional Kecerdasan Artifisial 2020–2045 sebagai kerangka pengembangan talenta, infrastruktur, data, dan regulasi. Namun kesenjangan literasi digital, kualitas internet antarpulau, serta kebutuhan perlindungan data tetap menjadi pekerjaan rumah.",
            en: "Indonesia has a National Artificial Intelligence Strategy 2020–2045 as a framework for talent, infrastructure, data, and regulation. Yet gaps in digital literacy, inter-island internet quality, and data protection needs remain work in progress.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Talenta: kebutuhan tenaga ahli data dan AI yang lebih merata di luar Jawa.",
              en: "Talent: the need for data and AI expertise spread more evenly beyond Java.",
            },
            {
              id: "Infrastruktur: konektivitas dan daya komputasi yang terjangkau bagi sekolah, puskesmas, dan UMKM daerah.",
              en: "Infrastructure: affordable connectivity and computing for regional schools, clinics, and MSMEs.",
            },
            {
              id: "Tata kelola: kepatuhan pada UU PDP, transparansi keputusan otomatis, dan pedoman etika sektor publik.",
              en: "Governance: compliance with the PDP Law, transparency of automated decisions, and public-sector ethics guidance.",
            },
            {
              id: "Inklusi: memastikan penyandang disabilitas, perempuan, dan warga daerah terpencil ikut merasakan manfaat.",
              en: "Inclusion: ensuring people with disabilities, women, and remote communities also benefit.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Adopsi bukan tujuan akhir",
            en: "Adoption is not the end goal",
          },
          text: {
            id: "Menggunakan AI hanya agar terlihat modern tanpa masalah yang jelas dan evaluasi dampak bisa membuang anggaran. Mulailah dari kebutuhan nyata warga, uji skala kecil, ukur hasilnya, lalu putuskan apakah layak diperluas.",
            en: "Adopting AI just to look modern, without a clear problem and impact evaluation, can waste budgets. Start from real citizen needs, pilot at small scale, measure outcomes, then decide whether to scale.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Di pertanian, AI membantu deteksi penyakit, prakiraan cuaca, irigasi, dan peringatan dini, dengan data lokal sebagai kunci.",
      en: "In agriculture, AI helps with disease detection, weather forecasting, irrigation, and early warning, with local data as the key.",
    },
    {
      id: "Di kesehatan dan pendidikan, AI berperan sebagai alat bantu skrining dan tutor tambahan yang tetap memerlukan verifikasi manusia.",
      en: "In health and education, AI serves as a screening aid and extra tutor that still requires human verification.",
    },
    {
      id: "UMKM memperoleh manfaat pemasaran dan operasional, tetapi keragaman bahasa Indonesia dan daerah masih menjadi tantangan model AI.",
      en: "MSMEs gain marketing and operational benefits, but Indonesia's linguistic diversity remains a challenge for AI models.",
    },
    {
      id: "Strategi Nasional AI 2020–2045, UU PDP, pemerataan talenta, dan inklusi menjadi fondasi pemanfaatan AI yang adil di Indonesia.",
      en: "The 2020–2045 National AI Strategy, the PDP Law, talent distribution, and inclusion form the foundation for equitable AI use in Indonesia.",
    },
  ],
  discussion: [
    {
      id: "Masalah lokal apa di daerah Anda yang paling bisa dibantu AI, dan data apa yang perlu dikumpulkan lebih dulu?",
      en: "What local problem in your area could most benefit from AI, and what data would need to be collected first?",
    },
    {
      id: "Mengapa model AI yang tidak memahami bahasa daerah berisiko menimbulkan kesalahan di layanan publik?",
      en: "Why are AI models that do not understand regional languages risky in public services?",
    },
    {
      id: "Bagaimana sekolah di daerah dengan internet terbatas tetap bisa mengajarkan literasi AI secara bermakna?",
      en: "How can schools with limited internet still teach meaningful AI literacy?",
    },
  ],
  relatedToolSlugs: ["concept-simplifier", "data-analysis"],
};

export default article;
