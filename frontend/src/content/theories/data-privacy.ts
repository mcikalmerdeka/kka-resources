import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "data-privacy",
  title: {
    id: "Privasi Data di Era AI",
    en: "Data Privacy in the Age of AI",
  },
  description: {
    id: "Memahami data pribadi, hak-hak Anda menurut UU PDP, risiko berbagi data ke sistem AI, dan cara melindungi diri serta merancang AI yang menghormati privasi.",
    en: "Understand personal data, your rights under Indonesia's Personal Data Protection Law, the risks of sharing data with AI systems, and how to protect yourself and design privacy-respecting AI.",
  },
  category: "ethics",
  phases: ["C", "D", "E", "F"],
  readMinutes: 5,
  sections: [
    {
      id: "what-counts-as-personal-data",
      title: {
        id: "Apa yang Disebut Data Pribadi?",
        en: "What Counts as Personal Data?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Data pribadi adalah setiap informasi tentang seseorang yang dapat mengidentifikasi dirinya, baik langsung maupun tidak langsung. Sistem AI bekerja dengan data dalam jumlah besar, sehingga pertanyaan 'data apa yang saya berikan?' menjadi langkah pertama sebelum privasi.",
            en: "Personal data is any information about a person that can identify them, directly or indirectly. AI systems work with data at great scale, so asking 'what data am I giving away?' is the first step toward privacy.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Jenis", en: "Type" },
            { id: "Contoh", en: "Examples" },
          ],
          rows: [
            [
              { id: "Data umum", en: "General data" },
              {
                id: "Nama, jenis kelamin, kewarganegaraan, status perkawinan",
                en: "Name, gender, nationality, marital status",
              },
            ],
            [
              { id: "Data spesifik", en: "Specific data" },
              {
                id: "Data kesehatan, biometrik (wajah, sidik jari), genetika, catatan kejahatan, data anak, dokumen pribadi",
                en: "Health data, biometrics (face, fingerprint), genetics, criminal records, children's data, identity documents",
              },
            ],
            [
              { id: "Data turunan", en: "Derived data" },
              {
                id: "Profil perilaku, prediksi skor kredit, riwayat lokasi yang dihasilkan AI",
                en: "Behavioural profiles, predicted credit scores, AI-generated location histories",
              },
            ],
          ],
        },
        {
          type: "example",
          title: {
            id: "Contoh nyata: foto KTP ke chatbot",
            en: "Real example: an ID card uploaded to a chatbot",
          },
          text: {
            id: "Mengunggah foto KTP ke chatbot untuk 'dibacakan datanya' berarti mengirim nomor induk kependudukan, nama ibu, dan alamat ke server pihak ketiga yang mungkin menyimpannya untuk pelatihan model. Data itu bisa bocor atau dipakai di luar tujuan awal.",
            en: "Uploading a photo of your national ID card to a chatbot to 'have it read aloud' sends your ID number, mother's maiden name, and address to a third-party server that may retain it for model training. That data can leak or be reused beyond your original purpose.",
          },
        },
      ],
    },
    {
      id: "uu-pdp-rights",
      title: {
        id: "UU PDP dan Hak Anda",
        en: "The PDP Law and Your Rights",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Indonesia memiliki Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), yang berlaku penuh sejak Oktober 2024. UU ini mengatur siapa yang boleh memproses data pribadi, bagaimana persetujuan diminta, dan apa hak subjek data.",
            en: "Indonesia enacted Law No. 27 of 2022 on Personal Data Protection (UU PDP), which became fully enforceable in October 2024. It governs who may process personal data, how consent must be obtained, and what rights data subjects hold.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Hak informasi: tahu identitas pihak yang meminta data dan tujuan pemrosesan.",
              en: "Right to information: know the identity of the party requesting data and the purpose of processing.",
            },
            {
              id: "Hak akses dan koreksi: melihat data Anda dan memperbaiki yang salah.",
              en: "Right of access and correction: view your data and fix inaccuracies.",
            },
            {
              id: "Hak penghapusan dan penarikan persetujuan: meminta data dihapus saat tujuan selesai atau Anda menarik izin.",
              en: "Right to erasure and withdrawal of consent: ask for data to be deleted when the purpose ends or you revoke permission.",
            },
            {
              id: "Hak menolak keputusan otomatis: termasuk keputusan yang sepenuhnya dibuat sistem AI, seperti skoring kredit atau seleksi lamaran.",
              en: "Right to object to automated decisions: including decisions made solely by AI systems, such as credit scoring or application screening.",
            },
            {
              id: "Hak portabilitas: memperoleh dan memindahkan data Anda ke penyedia lain dalam format yang terbaca mesin.",
              en: "Right to data portability: obtain and move your data to another provider in a machine-readable format.",
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: {
            id: "Keputusan otomatis dan AI",
            en: "Automated decisions and AI",
          },
          text: {
            id: "UU PDP memberi Anda hak untuk menolak keputusan yang hanya didasarkan pada pemrosesan otomatis, termasuk profiling. Bila sebuah sistem AI menolak pinjaman atau lamaran kerja Anda, tanyakan logika, data yang dipakai, dan minta peninjauan manusia.",
            en: "UU PDP gives you the right to object to decisions based solely on automated processing, including profiling. If an AI system rejects your loan or job application, ask for the logic, the data used, and request human review.",
          },
        },
      ],
    },
    {
      id: "ai-specific-risks",
      title: {
        id: "Risiko Khas Sistem AI",
        en: "Risks Specific to AI Systems",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Berbeda dari formulir kertas, sistem AI dapat menggabungkan data dari banyak sumber, menyimpulkan hal yang tidak pernah Anda ungkapkan, dan menyimpan data pelatihan lebih lama dari yang Anda bayangkan.",
            en: "Unlike paper forms, AI systems can combine data from many sources, infer things you never explicitly disclosed, and retain training data far longer than you might imagine.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Inferensi sensitif: pola belanja atau lokasi bisa dipakai memprediksi kondisi kesehatan atau agama.",
              en: "Sensitive inference: purchasing or location patterns can be used to predict health conditions or religion.",
            },
            {
              id: "Kebocoran melalui prompt: data yang Anda tempel ke chatbot publik dapat tersimpan di log dan dipakai pelatihan.",
              en: "Leakage through prompts: data you paste into a public chatbot may sit in logs and be used for training.",
            },
            {
              id: "Data pelatihan yang tidak transparan: model bisa dilatih dengan data pribadi tanpa persetujuan yang sah.",
              en: "Opaque training data: models may be trained on personal data without valid consent.",
            },
            {
              id: "Pelanggaran data: kebocoran basis data dapat mengekspos jutaan warga, seperti kasus-kasus kebocoran data di Indonesia.",
              en: "Data breaches: a leaked database can expose millions of citizens, as seen in several high-profile Indonesian breach cases.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Jangan masukkan data spesifik ke alat gratis",
            en: "Never paste specific data into free tools",
          },
          text: {
            id: "Jangan pernah memasukkan NIK, nomor BPJS, rekening bank, kata sandi, atau rekam medis ke alat AI gratis tanpa perjanjian perlindungan data yang jelas. Gunakan versi anonim atau data contoh saat menguji prompt.",
            en: "Never enter your national ID number, health insurance number, bank account, passwords, or medical records into free AI tools without a clear data-protection agreement. Use anonymised or sample data when testing prompts.",
          },
        },
      ],
    },
    {
      id: "protecting-yourself",
      title: {
        id: "Melindungi Diri dalam Praktik",
        en: "Protecting Yourself in Practice",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Privasi bukan soal menyembunyikan diri, melainkan mengendalikan data Anda. Kebiasaan sederhana berikut mengurangi risiko secara signifikan tanpa membuat Anda menolak teknologi.",
            en: "Privacy is not about hiding; it is about controlling your data. The simple habits below cut risk significantly without requiring you to reject technology.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Minimisasi: berikan hanya data yang benar-benar diperlukan layanan.",
              en: "Minimisation: provide only the data a service genuinely needs.",
            },
            {
              id: "Anonimkan sebelum menguji: ganti nama, angka, dan alamat dengan placeholder.",
              en: "Anonymise before testing: swap names, numbers, and addresses for placeholders.",
            },
            {
              id: "Periksa izin aplikasi: cabut akses kontak, lokasi, dan mikrofon yang tidak relevan.",
              en: "Audit app permissions: revoke contact, location, and microphone access that is not relevant.",
            },
            {
              id: "Gunakan autentikasi dua faktor dan kata sandi unik untuk akun penting.",
              en: "Enable two-factor authentication and unique passwords for important accounts.",
            },
            {
              id: "Baca kebijakan privasi setidaknya bagian 'data yang dikumpulkan' dan 'dibagikan kepada siapa'.",
              en: "Read the privacy policy at least for the 'data collected' and 'shared with whom' sections.",
            },
          ],
        },
        {
          type: "example",
          title: {
            id: "Contoh: UMKM dan pelanggan",
            en: "Example: a small business and its customers",
          },
          text: {
            id: "Warung atau toko online yang memakai AI untuk mencatat pesanan cukup menyimpan nama panggilan dan nomor WhatsApp pelanggan, bukan KTP. Jika pelanggan meminta datanya dihapus, hapus dari spreadsheet dan dari akun alat AI yang dipakai.",
            en: "A small shop or online store using AI to record orders should store only a customer's nickname and WhatsApp number, not their ID card. If a customer asks for their data to be deleted, remove it from the spreadsheet and from the AI tool account in use.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Data pribadi mencakup data umum, data spesifik seperti biometrik dan kesehatan, serta data turunan hasil prediksi AI.",
      en: "Personal data includes general data, specific data such as biometrics and health, and derived data produced by AI predictions.",
    },
    {
      id: "UU PDP No. 27/2022 memberi hak akses, koreksi, penghapusan, portabilitas, dan hak menolak keputusan otomatis.",
      en: "UU PDP No. 27/2022 grants rights of access, correction, erasure, portability, and the right to object to automated decisions.",
    },
    {
      id: "Risiko utama AI adalah inferensi sensitif, kebocoran lewat prompt, dan data pelatihan yang tidak transparan.",
      en: "Key AI risks are sensitive inference, leakage through prompts, and opaque training data.",
    },
    {
      id: "Minimisasi data, anonimisasi, dan pemeriksaan izin aplikasi adalah pertahanan praktis sehari-hari.",
      en: "Data minimisation, anonymisation, and auditing app permissions are practical everyday defences.",
    },
  ],
  discussion: [
    {
      id: "Pernahkah Anda menempelkan data pribadi ke chatbot atau formulir online? Data apa yang seharusnya Anda sensor?",
      en: "Have you ever pasted personal data into a chatbot or online form? What should you have redacted?",
    },
    {
      id: "Skenario: aplikasi pinjaman menolak pengajuan Anda secara otomatis. Hak apa yang bisa Anda gunakan menurut UU PDP?",
      en: "Scenario: a lending app automatically rejects your application. What rights can you invoke under UU PDP?",
    },
    {
      id: "Bagaimana sekolah atau puskesmas bisa memakai AI tanpa menyimpan data siswa atau pasien secara berlebihan?",
      en: "How could a school or community clinic use AI without over-collecting student or patient data?",
    },
  ],
  relatedToolSlugs: ["chatbot", "fact-check-detective"],
};

export default article;
