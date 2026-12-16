import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "evaluating-ai-output",
  title: {
    id: "Menilai Keluaran AI: Jangan Percaya Begitu Saja",
    en: "Evaluating AI Output: Don't Just Trust It",
  },
  description: {
    id: "Memahami alasan AI bisa salah dengan yakin, menguasai daftar periksa verifikasi, dan memakai AI sebagai mitra berpikir tanpa menyerahkan penilaian Anda.",
    en: "Understand why AI can be confidently wrong, master a verification checklist, and use AI as a thinking partner without surrendering your own judgement.",
  },
  category: "literacy",
  phases: ["D", "E", "F"],
  readMinutes: 5,
  sections: [
    {
      id: "why-ai-is-confidently-wrong",
      title: {
        id: "Mengapa AI Bisa Salah dengan Yakin?",
        en: "Why Can AI Be Confidently Wrong?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Model bahasa memprediksi kata atau potongan teks berikutnya berdasarkan pola dari data pelatihan. Ia tidak memiliki mesin kebenaran internal: yang tampak seperti 'pengetahuan' sebenarnya adalah pola bahasa yang mirip dengan jawaban benar, sehingga kesalahan pun disampaikan dengan nada percaya diri.",
            en: "Language models predict the next word or text fragment based on patterns in training data. They have no internal truth engine: what looks like 'knowledge' is really language patterns resembling correct answers, so errors arrive in a confident tone.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Halusinasi: mengarang kutipan, nama tokoh, peristiwa, atau tautan yang tidak pernah ada.",
              en: "Hallucination: inventing quotations, names, events, or links that never existed.",
            },
            {
              id: "Informasi kedaluwarsa: pengetahuan model berhenti pada batas waktu pelatihan atau tidak memuat kejadian terbaru.",
              en: "Outdated information: the model's knowledge stops at a training cutoff or misses recent events.",
            },
            {
              id: "Hitungan dan logika rapuh: aritmetika bertahap atau penalaran panjang bisa mengandung langkah yang terlewat, kecuali diverifikasi.",
              en: "Fragile arithmetic and logic: multi-step arithmetic or long reasoning can skip steps unless verified.",
            },
            {
              id: "Sumber tidak nyata: daftar pustaka atau referensi bisa terlihat meyakinkan tetapi tidak dapat ditemukan.",
              en: "Non-existent sources: bibliographies or references can look plausible yet cannot be found.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Kelancaran bukan kebenaran",
            en: "Fluency is not truth",
          },
          text: {
            id: "Teks yang rapi, terstruktur, dan penuh istilah teknis tidak otomatis benar. Semakin penting keputusan Anda, semakin wajib memeriksa klaim kunci ke sumber independen.",
            en: "Neat, structured text full of technical terms is not automatically correct. The more important your decision, the more you must check key claims against independent sources.",
          },
        },
      ],
    },
    {
      id: "verification-checklist",
      title: {
        id: "Daftar Periksa Verifikasi",
        en: "A Verification Checklist",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Verifikasi bukan berarti meragukan semua hal, melainkan memusatkan perhatian pada klaim yang paling menentukan. Gunakan urutan berikut setiap kali keluaran AI akan dipakai untuk tugas, keputusan, atau publikasi.",
            en: "Verification does not mean doubting everything; it means focusing attention on the claims that matter most. Use the following sequence whenever AI output will be used for an assignment, decision, or publication.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Identifikasi klaim kunci: angka, tanggal, nama, kutipan, rumus, dan kesimpulan utama.",
              en: "Identify key claims: figures, dates, names, quotations, formulas, and main conclusions.",
            },
            {
              id: "Cari sumber primer atau kredibel: situs resmi, jurnal, buku, data BPS, atau lembaga terkait.",
              en: "Find primary or credible sources: official sites, journals, books, BPS statistics, or relevant institutions.",
            },
            {
              id: "Minta AI menunjukkan dasar dan ketidakpastiannya, lalu bandingkan dengan sumber tadi.",
              en: "Ask the AI to state its basis and uncertainty, then compare with those sources.",
            },
            {
              id: "Hitung ulang atau uji sendiri: kerjakan matematinya, jalankan kode, atau uji terjemahan balik.",
              en: "Recompute or test yourself: redo the maths, run the code, or back-translate a translation.",
            },
            {
              id: "Uji sudut pandang lain: minta argumen tandingan dan periksa apakah kesimpulan awal masih bertahan.",
              en: "Test another viewpoint: request counter-arguments and check whether the original conclusion holds.",
            },
          ],
        },
      ],
    },
    {
      id: "checking-by-subject",
      title: {
        id: "Cara Memeriksa Berdasarkan Jenis Tugas",
        en: "How to Check by Task Type",
      },
      blocks: [
        {
          type: "table",
          headers: [
            { id: "Tugas", en: "Task" },
            { id: "Langkah verifikasi", en: "Verification step" },
            { id: "Tanda bahaya", en: "Warning sign" },
          ],
          rows: [
            [
              { id: "Riset & sejarah", en: "Research & history" },
              {
                id: "Lacak kutipan ke sumber asli, cek tanggal dan nama",
                en: "Trace quotations to the original, check dates and names",
              },
              {
                id: "Referensi tanpa penerbit atau tautan mati",
                en: "References with no publisher or dead links",
              },
            ],
            [
              { id: "Matematika & sains", en: "Maths & science" },
              {
                id: "Hitung ulang langkah demi langkah dan cek satuan",
                en: "Recalculate step by step and check units",
              },
              {
                id: "Langkah dilompati atau hasil 'terlalu bulat'",
                en: "Skipped steps or suspiciously round results",
              },
            ],
            [
              { id: "Esai & argumen", en: "Essays & arguments" },
              {
                id: "Periksa logika sebab-akibat, bukti pendukung, dan suara penulis",
                en: "Check causal logic, supporting evidence, and authorial voice",
              },
              {
                id: "Klaim luas tanpa contoh atau data",
                en: "Sweeping claims with no examples or data",
              },
            ],
            [
              { id: "Kode & data", en: "Code & data" },
              {
                id: "Jalankan tes, cek kasus tepi, dan verifikasi asal data",
                en: "Run tests, check edge cases, and verify data provenance",
              },
              {
                id: "Fungsi atau pustaka yang tidak ada",
                en: "Non-existent functions or libraries",
              },
            ],
          ],
        },
        {
          type: "example",
          title: {
            id: "Contoh: ringkasan sejarah lokal",
            en: "Example: a local history summary",
          },
          text: {
            id: "AI menulis bahwa sebuah peristiwa terjadi pada 1948 dan menyebut nama tokoh. Sebelum memakainya di presentasi, cari arsip daerah atau buku sejarah terbitan kredibel. Jika tahun atau nama berbeda, percayai sumber primer dan perbaiki catatan Anda.",
            en: "AI writes that an event happened in 1948 and names a figure. Before using it in a presentation, check regional archives or a credible history book. If the year or name differs, trust the primary source and correct your notes.",
          },
        },
      ],
    },
    {
      id: "ai-as-thinking-partner",
      title: {
        id: "AI sebagai Mitra Berpikir",
        en: "AI as a Thinking Partner",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Keluaran AI paling bermanfaat ketika dipakai untuk memperluas dan menguji pemikiran Anda, bukan untuk menggantikan proses berpikir. Minta penjelasan bertingkat, contoh tandingan, atau pertanyaan lanjutan, lalu nilai sendiri mana yang benar-benar membantu.",
            en: "AI output is most useful when it expands and tests your thinking rather than replacing it. Ask for layered explanations, counter-examples, or follow-up questions, then judge for yourself which parts genuinely help.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Minta AI menjelaskan seperti tutor: 'jelaskan langkah ini dan tanyakan balik apakah saya paham'.",
              en: "Ask AI to act like a tutor: 'explain this step and quiz me on whether I understand'.",
            },
            {
              id: "Minta dua sudut pandang: 'berikan argumen terkuat untuk posisi sebaliknya'.",
              en: "Ask for two perspectives: 'give the strongest argument for the opposite position'.",
            },
            {
              id: "Tulis draf Anda sendiri lebih dulu, lalu minta kritik terhadap logika dan bukti, bukan penggantian tulisan.",
              en: "Write your own draft first, then ask for critique of logic and evidence, not a rewrite.",
            },
            {
              id: "Catat bagian mana yang Anda ubah setelah verifikasi, sebagai bukti belajar dan kejujuran akademik.",
              en: "Record which parts you changed after verification, as evidence of learning and academic honesty.",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Kebiasaan tiga menit",
            en: "The three-minute habit",
          },
          text: {
            id: "Sebelum mengumpulkan tugas atau mengirim pesan penting, sisihkan tiga menit untuk memeriksa satu angka, satu nama, dan satu klaim terkuat. Kebiasaan kecil ini mencegah sebagian besar kesalahan yang memalukan.",
            en: "Before submitting an assignment or sending an important message, spend three minutes checking one number, one name, and your strongest claim. This small habit prevents most embarrassing errors.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Model bahasa memprediksi pola teks, bukan kebenaran, sehingga bisa salah dengan nada yakin.",
      en: "Language models predict text patterns, not truth, so they can be wrong in a confident tone.",
    },
    {
      id: "Verifikasi terpusat pada klaim kunci: angka, tanggal, nama, kutipan, rumus, dan kesimpulan utama.",
      en: "Verification focuses on key claims: figures, dates, names, quotations, formulas, and main conclusions.",
    },
    {
      id: "Cara memeriksa berbeda menurut tugas: lacak sumber untuk riset, hitung ulang untuk matematika, uji kode, dan uji terjemahan balik.",
      en: "Checking differs by task: trace sources for research, recompute maths, test code, and back-translate.",
    },
    {
      id: "Gunakan AI untuk memperluas dan mengkritik pemikiran Anda, bukan menggantikan penilaian dan kejujuran akademik.",
      en: "Use AI to expand and critique your thinking, not to replace judgement and academic honesty.",
    },
  ],
  discussion: [
    {
      id: "Pernahkah Anda menemukan AI memberi jawaban yang salah namun terdengar meyakinkan? Klaim apa yang salah dan bagaimana Anda mengetahuinya?",
      en: "Have you found AI giving a wrong answer that sounded convincing? Which claim was wrong and how did you find out?",
    },
    {
      id: "Buat daftar periksa verifikasi untuk tugas tertentu di kelas Anda, lalu bandingkan dengan teman.",
      en: "Create a verification checklist for a specific assignment in your class, then compare it with a classmate's.",
    },
    {
      id: "Batas mana yang Anda tetapkan antara 'AI membantu saya belajar' dan 'AI mengerjakan tugas untuk saya'?",
      en: "Where do you draw the line between 'AI helps me learn' and 'AI does my assignment for me'?",
    },
  ],
  relatedToolSlugs: ["fact-check-detective", "essay-coach", "math-tutor"],
};

export default article;
