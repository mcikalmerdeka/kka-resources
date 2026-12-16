import type { TheoryArticle } from "./types";

const article: TheoryArticle = {
  slug: "deepfakes",
  title: {
    id: "Deepfake: Ketika Realitas Bisa Dipalsukan",
    en: "Deepfakes: When Reality Can Be Faked",
  },
  description: {
    id: "Mengenal cara kerja deepfake, tanda-tanda bahaya yang bisa dikenali, dampaknya bagi masyarakat Indonesia, dan kebiasaan verifikasi sebelum percaya atau membagikan.",
    en: "Learn how deepfakes work, the red flags you can spot, their impact on Indonesian society, and verification habits to practise before believing or sharing.",
  },
  category: "literacy",
  phases: ["D", "E", "F"],
  readMinutes: 6,
  sections: [
    {
      id: "how-deepfakes-work",
      title: {
        id: "Bagaimana Deepfake Dibuat?",
        en: "How Are Deepfakes Made?",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Deepfake adalah media—video, audio, atau gambar—yang dihasilkan atau dimanipulasi AI agar tampak asli. Model generatif mempelajari pola wajah dan suara seseorang dari banyak contoh, lalu membuat atau menempelkan wajah serta suara itu ke situasi yang tidak pernah terjadi.",
            en: "A deepfake is AI-generated or AI-manipulated media—video, audio, or image—made to look authentic. Generative models learn a person's facial and vocal patterns from many examples, then synthesise or graft that face and voice onto situations that never happened.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Face swap: wajah seseorang ditempel ke video orang lain.",
              en: "Face swap: one person's face is grafted onto another person's video.",
            },
            {
              id: "Voice cloning: suara ditiru dari beberapa detik sampel, cukup untuk panggilan telepon atau pesan suara.",
              en: "Voice cloning: a voice is imitated from a few seconds of audio, enough for a phone call or voice note.",
            },
            {
              id: "Lip-sync: gerakan mulut disesuaikan dengan naskah palsu agar seolah-olah orang itu berbicara.",
              en: "Lip-sync: mouth movements are matched to a fabricated script so the person appears to say it.",
            },
            {
              id: "Cheapfake: manipulasi sederhana seperti memperlambat video atau memotong konteks, tetap efektif menipu.",
              en: "Cheapfake: simple tricks such as slowing video or cropping context, still effective at deceiving.",
            },
          ],
        },
      ],
    },
    {
      id: "red-flags",
      title: {
        id: "Tanda Bahaya yang Bisa Dikenali",
        en: "Red Flags You Can Spot",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Deepfake berkualitas tinggi semakin sulit dideteksi mata, tetapi banyak kasus yang beredar justru dibuat tergesa-gesa. Perhatikan ketidaksesuaian kecil dan, yang lebih penting, konteks emosional yang mendorong Anda untuk langsung percaya.",
            en: "High-quality deepfakes are increasingly hard to catch by eye, but many viral cases are made hastily. Watch for small inconsistencies and, more importantly, the emotional context pushing you to believe immediately.",
          },
        },
        {
          type: "table",
          headers: [
            { id: "Sinyal", en: "Signal" },
            { id: "Yang perlu diperiksa", en: "What to check" },
          ],
          rows: [
            [
              { id: "Visual", en: "Visual" },
              {
                id: "Tepi wajah kabur, pencahayaan janggal, kedipan tidak wajar, tangan atau perhiasan aneh, gigi melebur",
                en: "Blurry face edges, odd lighting, unnatural blinking, strange hands or jewellery, melting teeth",
              },
            ],
            [
              { id: "Audio", en: "Audio" },
              {
                id: "Intonasi datar, napas hilang, suara latar tidak konsisten, bibir tidak sinkron dengan suku kata",
                en: "Flat intonation, missing breaths, inconsistent background noise, lips out of sync with syllables",
              },
            ],
            [
              { id: "Konteks", en: "Context" },
              {
                id: "Sumber tidak jelas, tokoh publik mendesak transfer uang atau minta data, judul provokatif dan mendesak dibagikan",
                en: "Unclear source, public figure urging a money transfer or data request, provocative headline demanding shares",
              },
            ],
            [
              { id: "Waktu & tempat", en: "Time & place" },
              {
                id: "Tidak ada liputan media kredibel lain, lokasi atau atribut yang tidak cocok",
                en: "No other credible outlet covered it, mismatched location or insignia",
              },
            ],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: {
            id: "Efek 'liar' lebih berbahaya daripada video",
            en: "The 'liar' effect outruns the video",
          },
          text: {
            id: "Deepfake bisa dipakai untuk membuat orang percaya bahwa rekaman asli pun palsu. Jangan biarkan satu video merusak kepercayaan Anda pada semua bukti; verifikasi klaim, bukan hanya video.",
            en: "Deepfakes can be used to make people believe even genuine recordings are fake. Don't let one video destroy your trust in all evidence; verify the claim, not just the clip.",
          },
        },
      ],
    },
    {
      id: "indonesian-impact",
      title: {
        id: "Dampak di Indonesia",
        en: "Impact in Indonesia",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Di Indonesia, deepfake sudah muncul dalam penipuan suara yang meniru kerabat untuk meminta transfer uang, iklan palsu yang memakai wajah tokoh publik atau pejabat, serta konten politik menjelang pemilu. Korban sering merasa malu sehingga kasusnya jarang dilaporkan.",
            en: "In Indonesia, deepfakes have appeared in voice-scam calls imitating relatives asking for transfers, fake ads using the faces of celebrities or officials, and political content around elections. Victims often feel ashamed, so cases go under-reported.",
          },
        },
        {
          type: "list",
          items: [
            {
              id: "Penipuan sosial: suara 'anak' atau 'atasan' meminta uang darurat melalui telepon.",
              en: "Social fraud: a 'child's' or 'boss's' voice asks for emergency money over the phone.",
            },
            {
              id: "Penipuan investasi: tokoh terkenal tampak merekomendasikan aplikasi atau kripto palsu.",
              en: "Investment scams: famous figures appear to endorse fake apps or crypto.",
            },
            {
              id: "Kekerasan berbasis gender: gambar atau video sintetis untuk mengintimidasi dan memeras, terutama pelajar dan perempuan.",
              en: "Gender-based abuse: synthetic images or videos used to intimidate and extort, especially students and women.",
            },
            {
              id: "Disinformasi politik: video palsu pejabat mengucapkan hal yang tidak pernah dikatakan.",
              en: "Political disinformation: fake videos of officials saying things they never said.",
            },
          ],
        },
        {
          type: "example",
          title: {
            id: "Contoh: pesan suara 'Ibu sedang di rumah sakit'",
            en: "Example: a voice note saying 'Mum is in hospital'",
          },
          text: {
            id: "Penipu memakai kloning suara dari video TikTok publik untuk menelepon korban dan meminta biaya rumah sakit. Pertahanan paling efektif adalah kebiasaan keluarga: sepakati kata sandi rahasia dan selalu telepon balik nomor yang sudah dikenal.",
            en: "Scammers clone a voice from public TikTok videos, call the victim, and demand hospital fees. The strongest defence is a family habit: agree on a secret code word and always call back a known number.",
          },
        },
      ],
    },
    {
      id: "verification-habits",
      title: {
        id: "Kebiasaan Verifikasi",
        en: "Verification Habits",
      },
      blocks: [
        {
          type: "paragraph",
          text: {
            id: "Detektor deepfake otomatis membantu, tetapi tidak pernah 100% akurat dan sering salah pada video terkompresi. Yang paling andal adalah alur verifikasi yang melibatkan sumber manusia dan pencarian terbalik.",
            en: "Automated deepfake detectors help but are never 100% accurate and often fail on compressed video. The most reliable approach is a verification flow combining human sources and reverse search.",
          },
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              id: "Berhenti sebelum membagikan; perhatikan reaksi emosi Anda sebagai sinyal untuk lebih skeptis.",
              en: "Pause before sharing; notice your emotional reaction as a cue to be more sceptical.",
            },
            {
              id: "Cari klaim yang sama di media kredibel atau situs pemeriksa fakta seperti turnbackhoax.id atau cekfakta.com.",
              en: "Search the same claim on credible outlets or fact-checkers such as turnbackhoax.id or cekfakta.com.",
            },
            {
              id: "Lakukan pencarian gambar atau video terbalik untuk menemukan versi asli atau bantahan.",
              en: "Run a reverse image or video search to find the original or a debunk.",
            },
            {
              id: "Untuk video tokoh publik, cek kanal resmi mereka dan tanggal unggahan asli.",
              en: "For videos of public figures, check their official channels and the original upload date.",
            },
            {
              id: "Untuk permintaan uang mendesak, verifikasi lewat panggilan balik atau pertemuan langsung.",
              en: "For urgent money requests, verify via a callback or in person.",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: {
            id: "Laporkan, jangan sebarkan",
            en: "Report, don't spread",
          },
          text: {
            id: "Membagikan deepfake 'supaya orang lain waspada' justru memperluas jangkauannya. Tangkap layar, catat tautan, lalu laporkan ke platform dan aduankonten.id. Jika Anda korban, simpan bukti dan hubungi layanan bantuan seperti SAPA129 atau polisi siber.",
            en: "Sharing a deepfake 'so others are warned' actually widens its reach. Screenshot it, note the link, and report to the platform and aduankonten.id. If you are a victim, preserve evidence and contact support services such as SAPA129 or cyber police.",
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      id: "Deepfake mencakup face swap, kloning suara, lip-sync, dan cheapfake yang lebih sederhana namun tetap menipu.",
      en: "Deepfakes include face swaps, voice cloning, lip-sync, and simpler cheapfakes that still deceive.",
    },
    {
      id: "Tanda bahaya ada pada visual, audio, konteks, serta ketiadaan liputan kredibel lain.",
      en: "Red flags lie in visuals, audio, context, and the absence of other credible coverage.",
    },
    {
      id: "Di Indonesia deepfake dipakai untuk penipuan suara, iklan investasi palsu, kekerasan berbasis gender, dan disinformasi politik.",
      en: "In Indonesia deepfakes are used for voice scams, fake investment ads, gender-based abuse, and political disinformation.",
    },
    {
      id: "Verifikasi klaim lewat sumber kredibel, pencarian terbalik, dan panggilan balik lebih andal daripada mengandalkan detektor otomatis.",
      en: "Verifying claims via credible sources, reverse search, and callbacks is more reliable than relying on automated detectors.",
    },
  ],
  discussion: [
    {
      id: "Apa tindakan pertama Anda jika menerima pesan suara keluarga yang meminta transfer uang mendesak?",
      en: "What is your first move if you receive a voice note from a family member urgently asking for a money transfer?",
    },
    {
      id: "Mengapa deepfake politik lebih berbahaya ketika masyarakat sudah tidak percaya pada media apa pun?",
      en: "Why are political deepfakes more dangerous when the public already distrusts all media?",
    },
    {
      id: "Apa aturan sekolah yang adil untuk menangani penyebaran gambar sintetis di antara siswa?",
      en: "What fair school policy would you design for handling synthetic images shared among students?",
    },
  ],
  relatedToolSlugs: ["fact-check-detective", "bias-analyzer"],
};

export default article;
