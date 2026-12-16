"use client";

import { useCallback } from "react";

import { useLocale, type Locale } from "./preferences";

export type { Locale };

export type Localized<T = string> = { id: T; en: T };

export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

const id = {
  "nav.home": "Beranda",
  "nav.tools": "Alat AI",
  "nav.theory": "Teori AI",
  "nav.contribute": "Berkontribusi",
  "nav.viewAllTools": "Lihat semua {count} alat",
  "nav.viewAllTheory": "Lihat semua {count} teori",
  "nav.toggleMenu": "Buka/tutup menu",
  "nav.toggleLanguage": "Ganti bahasa",
  "nav.toggleTheme": "Ganti mode terang/gelap",
  "nav.themeToLight": "Aktifkan mode terang",
  "nav.themeToDark": "Aktifkan mode gelap",
  "nav.brandSub": "Pendidikan AI",
  "nav.toolsMenuAria": "Buka menu alat AI",
  "nav.theoryMenuAria": "Buka menu teori AI",
  "nav.backHome": "Kembali ke Beranda",

  "common.loading": "Memuat...",
  "common.retry": "Coba lagi",
  "common.examples": "Contoh",
  "common.howItWorks": "Cara kerja & tips AI",
  "common.search": "Cari",
  "common.all": "Semua",
  "common.readingTime": "{minutes} menit baca",
  "common.relatedTools": "Alat AI terkait",
  "common.relatedTheory": "Teori terkait",
  "common.prevArticle": "Artikel sebelumnya",
  "common.nextArticle": "Artikel berikutnya",
  "common.backToTheory": "Kembali ke semua teori",
  "common.close": "Tutup",
  "common.required": "Wajib diisi",
  "common.previewPrompt": "Pratinjau prompt",
  "common.emptyOutput": "Hasil akan muncul di sini setelah Anda mengirim formulir.",
  "common.aiDisclaimer": "AI bisa membuat kesalahan. Selalu periksa kembali informasi penting.",
  "common.errorGeneric": "Terjadi kesalahan. Silakan coba lagi.",
  "common.clearSearch": "Hapus pencarian",
  "common.thinking": "Berpikir...",
  "common.phaseBadge": "Fase {phase}",
  "common.tryNow": "Coba sekarang",

  "settings.title": "Pengaturan AI",
  "settings.model": "Model",
  "settings.effort": "Tingkat berpikir",
  "settings.effortHint":
    "Tingkat lebih tinggi membuat AI lebih teliti, tetapi lebih lambat dan memakai lebih banyak token.",
  "settings.badge": "GPT-6 Luna",

  "effort.none.label": "Tanpa (None)",
  "effort.none.desc": "Tanpa penalaran tambahan — tercepat dan paling hemat untuk tugas sederhana.",
  "effort.low.label": "Rendah (Low)",
  "effort.low.desc": "Penalaran singkat untuk pertanyaan sehari-hari dan penggunaan alat ringan.",
  "effort.medium.label": "Sedang (Medium)",
  "effort.medium.desc": "Keseimbangan kualitas, kecepatan, dan biaya untuk sebagian besar tugas kelas.",
  "effort.high.label": "Tinggi (High)",
  "effort.high.desc": "Penalaran lebih mendalam untuk penjelasan kompleks dan tugas bertahap.",
  "effort.xhigh.label": "Sangat Tinggi (XHigh)",
  "effort.xhigh.desc": "Penalaran sangat mendalam untuk riset dan analisis yang sulit.",
  "effort.max.label": "Maksimal (Max)",
  "effort.max.desc": "Penalaran maksimal untuk masalah tersulit — paling lambat dan paling banyak token.",

  "home.badge": "Kurikulum Indonesia • Fase C–F",
  "home.heroTitle": "KKA",
  "home.heroAccent": "Laboratorium.",
  "home.heroSubtitle":
    "Jelajahi dunia Kecerdasan Artifisial dengan alat belajar interaktif dan materi yang mudah dipahami.",
  "home.ctaTools": "Jelajahi Alat AI",
  "home.ctaTheory": "Pelajari Teori",
  "home.contributeCta": "Ingin berkontribusi? Klik di sini untuk panduan!",
  "home.toolsTab": "Alat AI",
  "home.theoryTab": "Teori",
  "home.toolsDesc":
    "Alat AI interaktif untuk siswa Indonesia Fase C–F. Pilih alat, atur tingkat berpikir, lalu coba!",
  "home.theoryDesc":
    "Pelajari konsep dasar di balik Kecerdasan Artifisial, dampaknya, dan cara berpikir kritis.",
  "home.toolsCount": "{count} alat",
  "home.theoryCount": "{count} artikel",
  "home.tabAria": "Pilih kategori konten",

  "chat.placeholder": "Tulis pesan Anda... (Enter untuk kirim, Shift+Enter untuk baris baru)",
  "chat.send": "Kirim",
  "chat.thinking": "Sedang berpikir...",
  "chat.newChat": "Percakapan baru",
  "chat.searchToggle": "Cari di web (Tavily)",
  "chat.searchHint": "Fitur pencarian menggunakan kuota gratis Tavily.",
  "chat.suggestions": "Coba tanyakan:",
  "chat.you": "Kamu",
  "chat.assistant": "Asisten AI",
  "chat.retry": "Kirim ulang",
  "chat.setupTitle": "Atur sesi Anda",
  "chat.startButton": "Mulai percakapan",
  "chat.changeSetup": "Ubah pengaturan",
  "chat.emptyInput": "Tulis pesan terlebih dahulu.",
  "chat.introBadge": "Percakapan",

  "errors.rateLimit":
    "Terlalu banyak permintaan (maksimal 10 per menit). Tunggu sebentar lalu coba lagi.",
  "errors.auth": "Akses ditolak. Periksa konfigurasi API key aplikasi.",
  "errors.notFound": "Endpoint tidak ditemukan. Periksa konfigurasi alamat backend.",
  "errors.server": "Server mengalami kendala. Silakan coba lagi beberapa saat lagi.",
  "errors.timeout":
    "Waktu permintaan habis. Coba lagi atau turunkan tingkat berpikir.",
  "errors.network": "Tidak dapat terhubung ke layanan AI. Periksa koneksi Anda.",
  "errors.validation": "Permintaan tidak valid. Periksa kembali isian Anda.",
  "errors.tokenBudget":
    "Model kehabisan kuota token saat berpikir. Coba turunkan tingkat berpikir atau naikkan max_tokens.",
  "errors.toolLimit": "Model meminta terlalu banyak pemanggilan alat. Silakan coba lagi.",
  "errors.unknown": "Terjadi kesalahan saat menghubungi layanan AI. Silakan coba lagi.",

  "toolsDir.title": "Alat AI",
  "toolsDir.subtitle":
    "{count} alat interaktif untuk belajar AI sesuai Kurikulum Koding dan Kecerdasan Artifisial Fase C–F.",
  "toolsDir.searchPlaceholder": "Cari alat berdasarkan nama atau deskripsi...",
  "toolsDir.filterCategory": "Kategori",
  "toolsDir.filterPhase": "Fase",
  "toolsDir.count": "Menampilkan {shown} dari {total} alat",
  "toolsDir.emptyTitle": "Tidak ada alat yang cocok",
  "toolsDir.emptyDesc": "Coba kata kunci lain atau hapus filter yang dipilih.",

  "theoryDir.title": "Teori AI",
  "theoryDir.subtitle":
    "{count} artikel untuk memahami cara kerja AI, etika, dampak sosial, dan cara berpikir kritis.",
  "theoryDir.searchPlaceholder": "Cari artikel teori...",
  "theoryDir.filterCategory": "Kategori",
  "theoryDir.filterPhase": "Fase",
  "theoryDir.count": "Menampilkan {shown} dari {total} artikel",
  "theoryDir.emptyTitle": "Tidak ada artikel yang cocok",
  "theoryDir.emptyDesc": "Coba kata kunci lain atau hapus filter yang dipilih.",

  "theory.takeaways": "Poin utama",
  "theory.discussion": "Pertanyaan diskusi & refleksi",
  "theory.inThisArticle": "Daftar isi",
  "theory.readMore": "Baca artikel",
  "theory.category": "Kategori",
  "theory.phases": "Fase",

  "toolCategory.chat": "Obrolan & Prompt",
  "toolCategory.writing": "Menulis & Bahasa",
  "toolCategory.study": "Belajar & Keterampilan",
  "toolCategory.logic": "Koding & Logika",
  "toolCategory.data": "Data & Analisis",
  "toolCategory.ethics": "Berpikir Kritis & Etika",
  "toolCategory.creative": "Kreativitas & Permainan",

  "theoryCategory.fundamentals": "Dasar AI",
  "theoryCategory.ethics": "Etika & Keamanan",
  "theoryCategory.society": "Masyarakat & Masa Depan",
  "theoryCategory.digital": "Literasi Digital & Media",
  "theoryCategory.literacy": "Literasi AI Kritis",

  "footer.tagline":
    "Platform pembelajaran AI interaktif untuk siswa Indonesia. Misi kami: membuat pendidikan AI dapat diakses semua.",
  "footer.tools": "Alat AI",
  "footer.theory": "Teori AI",
  "footer.involved": "Ikut Berkontribusi",
  "footer.contribute": "Berkontribusi",
  "footer.location": "Indonesia",
  "footer.openSource": "Sumber terbuka di GitHub",
  "footer.rights": "© {year} Koding dan Kecerdasan Artificial. Pendidikan Sumber Terbuka.",
  "footer.madeWith": "Dibuat dengan penuh semangat untuk siswa Indonesia",
  "footer.allTools": "Semua alat",
  "footer.allTheory": "Semua teori",

  "contrib.title": "Berkontribusi untuk KKA Laboratory",
  "contrib.subtitle": "Ikut Berkontribusi",
  "contrib.intro":
    "Mari bersama membangun masa depan pendidikan AI. Baik Anda guru, siswa, maupun developer, kontribusi Anda berarti.",
  "contrib.card1Title": "Untuk Guru & Siswa",
  "contrib.card1Desc":
    "Punya ide alat AI atau materi belajar baru? Kami ingin mendengarnya!",
  "contrib.step1Title": "Kirim ide Anda",
  "contrib.step1Desc": "Isi formulir kontribusi untuk berbagi konsep Anda.",
  "contrib.fillForm": "Isi Formulir",
  "contrib.step2Title": "Uji ide Anda",
  "contrib.step2Desc": "Buat prototipe ide Anda menggunakan alat berikut:",
  "contrib.canvaLabel": "Canva AI Code",
  "contrib.geminiLabel": "Gemini 3.0 Pro",
  "contrib.card2Title": "Untuk Developer",
  "contrib.card2Desc":
    "Siap menulis kode? Bantu kami membangun dan meningkatkan platform ini secara langsung.",
  "contrib.devStep1Title": "Kloning repositori",
  "contrib.devStep2Title": "Pilih kontribusi Anda",
  "contrib.devStep2Desc": "Tentukan apakah Anda ingin mengerjakan Alat AI atau Teori Dasar AI.",
  "contrib.devStep3Title": "Implementasi & PR",
  "contrib.devStep3Desc":
    "Tambahkan perubahan Anda di frontend/src/ (halaman, komponen, data/tool-configs, atau content/theories) lalu kirim Pull Request.",
  "contrib.viewRepo": "Lihat Repositori",
  "contrib.issuePrefix": "Atau Anda dapat menyumbang deskripsi ide di bagian",
  "contrib.issueLink": "issues",
  "contrib.issueSuffix": "repositori.",

  "chatbot.title": "Simple Chatbot",
  "chatbot.description":
    "Asisten AI ramah untuk menjawab pertanyaan Anda tentang sains, sejarah, atau dunia di sekitar kita!",
  "chatbot.greeting":
    "Halo! Saya asisten AI kamu. Apa yang ingin kamu pelajari hari ini?",
  "chatbot.suggestions.0": "Apa itu kecerdasan artifisial?",
  "chatbot.suggestions.1": "Ceritakan tentang dinosaurus!",
  "chatbot.suggestions.2": "Bagaimana cara kerja internet?",

  "codeExplainer.description": "Pahami kode program dengan penjelasan AI yang mudah dimengerti.",
  "codeExplainer.language": "Bahasa",
  "codeExplainer.level": "Level Penjelasan",
  "codeExplainer.code": "Kode Anda",
  "codeExplainer.placeholder": "Tempel kode Anda di sini...",
  "codeExplainer.submit": "Jelaskan Kode",
  "codeExplainer.loading": "Sedang Menganalisis...",
  "codeExplainer.outputTitle": "Penjelasan",
  "codeExplainer.empty": "Penjelasan akan muncul di sini.",
  "codeExplainer.codeRequired": "Mohon masukkan kode yang ingin dijelaskan.",
  "codeExplainer.levelSimple": "Sederhana",
  "codeExplainer.levelDetailed": "Detail",
  "codeExplainer.levelAdvanced": "Lanjut",

  "translator.description": "Terjemahkan bahasa dan pelajari konteks budayanya.",
  "translator.from": "Dari",
  "translator.to": "Ke",
  "translator.swap": "Tukar bahasa",
  "translator.inputPlaceholder": "Masukkan teks yang ingin diterjemahkan...",
  "translator.culturalNotes": "Sertakan catatan budaya",
  "translator.submit": "Terjemahkan",
  "translator.loading": "Menerjemahkan...",
  "translator.outputTitle": "Hasil Terjemahan",
  "translator.empty": "Hasil terjemahan akan muncul di sini.",

  "animal.description":
    "Game interaktif di mana AI memberikan petunjuk dan kamu menebak hewannya!",
  "animal.ready": "Siap Bermain?",
  "animal.readyDesc": "Pilih tingkat kesulitan dan mulai petualangan menebak hewanmu!",
  "animal.easy": "Mudah (SD)",
  "animal.medium": "Menengah (SMP)",
  "animal.start": "Mulai Game Baru",
  "animal.starting": "Menyiapkan Game...",
  "animal.clues": "Petunjuk",
  "animal.guessPlaceholder": "Ketik tebakanmu di sini...",
  "animal.guess": "Tebak!",
  "animal.moreClue": "Minta Petunjuk Tambahan (-10 poin)",
  "animal.points": "POIN KAMU",
  "animal.howToPlay": "Cara Bermain",
  "animal.rule1": "AI akan memberikan 3 petunjuk awal.",
  "animal.rule2": "Tebak nama hewan berdasarkan petunjuk.",
  "animal.rule3": "Setiap petunjuk tambahan mengurangi 10 poin.",
  "animal.rule4": "Kamu hanya punya satu kali kesempatan untuk menebak!",
  "animal.playAgain": "Main Lagi",
  "animal.startFailed": "Gagal memulai game. Silakan coba lagi.",
  "animal.clueFailed": "Gagal mengambil petunjuk tambahan. Poin tidak dikurangi.",
  "animal.winTitle": "SELAMAT! KAMU MENANG!",
  "animal.winAnswer": "Jawabannya memang {animal}!",
  "animal.winPoints": "Poin akhir: {points} poin",
  "animal.loseTitle": "MAAF, SALAH!",
  "animal.loseGuess": "Tebakanmu: {guess}",
  "animal.loseAnswer": "Jawaban yang benar: {animal}",
  "animal.tryAgain": "Jangan menyerah! Coba lagi!",

  "data.description":
    "Unggah data atau tempel di bawah untuk menghasilkan wawasan dan visualisasi secara instan. Berguna untuk menganalisis nilai, penjualan, atau hasil survei.",
  "data.inputTitle": "Input Data",
  "data.upload": "Unggah File",
  "data.placeholder": "Masukkan data Anda di sini...",
  "data.exampleStudent": "Contoh: Nilai Siswa",
  "data.exampleSales": "Contoh: Penjualan",
  "data.contextTitle": "Konteks (Disarankan)",
  "data.contextPlaceholder":
    "Ini adalah data nilai siswa saya pada ujian sistem persamaan linear dua variabel, saya mau fokus menemukan siswa yang kesulitan...",
  "data.analyze": "Analisis Data",
  "data.analyzing": "Menganalisis...",
  "data.ready": "Siap menganalisis",
  "data.readyDesc": "Unggah atau tempel data untuk menghasilkan wawasan.",
  "data.analysisTitle": "Analisis & Wawasan AI",
  "data.visualizationTitle": "Visualisasi Data",
  "data.inputRequired": "Masukkan data atau unggah file terlebih dahulu.",
  "data.unsupportedFile": "Format file tidak didukung. Gunakan .txt, .csv, .xlsx, atau .xls.",
  "data.readError": "Gagal membaca file.",
  "data.failed": "Analisis gagal. Silakan coba lagi.",

  "story.description": "Buat cerita kreatif dengan AI! Pilih karakter, tempat, dan tema.",
  "story.character": "Karakter Utama",
  "story.characterPlaceholder": "Contoh: Seekor kelinci pemberani",
  "story.setting": "Setting / Tempat",
  "story.settingPlaceholder": "Contoh: Hutan ajaib",
  "story.theme": "Tema Cerita",
  "story.submit": "Buat Cerita",
  "story.loading": "Sedang Menulis...",
  "story.output": "Cerita Anda",
  "story.empty": "Cerita akan muncul di sini setelah Anda membuatnya.",

  "math.description": "Bantuan matematika instan dengan penjelasan langkah demi langkah.",
  "math.topic": "Topik Matematika",
  "math.problem": "Soal Matematika",
  "math.problemPlaceholder": "Contoh: Jika 2x + 5 = 15, berapakah nilai x?",
  "math.showSteps": "Tampilkan langkah demi langkah",
  "math.submit": "Selesaikan Soal",
  "math.loading": "Sedang Menghitung...",
  "math.output": "Solusi",
  "math.empty": "Solusi akan muncul di sini.",

  "quiz.description": "Buat kuis edukatif tentang topik apa saja secara instan.",
  "quiz.topic": "Topik Kuis",
  "quiz.topicPlaceholder": "Contoh: Sejarah Indonesia, Biologi",
  "quiz.difficulty": "Tingkat Kesulitan",
  "quiz.count": "Jumlah Soal: {count}",
  "quiz.type": "Tipe Soal",
  "quiz.submit": "Buat Kuis",
  "quiz.loading": "Sedang Membuat...",
  "quiz.output": "Kuis Anda",
  "quiz.empty": "Kuis belum dibuat. Isi formulir di sebelah kiri untuk membuat kuis baru.",

  "prompt.playground.description":
    "Susun prompt yang jelas langkah demi langkah, lihat tips, dan bandingkan hasilnya.",
  "token.title": "Token Playground",
  "token.description":
    "Lihat bagaimana teks dipecah menjadi token — satuan yang dibaca dan ditagih oleh model bahasa.",
  "token.inputLabel": "Teks untuk dianalisis",
  "token.inputPlaceholder": "Tulis kata atau kalimat di sini...",
  "token.disclaimer":
    "Perkiraan ilustratif, bukan tokenizer resmi GPT-6 Luna. Jumlah token sebenarnya dapat berbeda.",
  "token.statsTokens": "Perkiraan token",
  "token.statsChars": "Karakter",
  "token.statsWords": "Kata",
  "token.statsRatio": "Karakter / token",
  "token.piecesTitle": "Pecahan token",
  "token.explanationTitle": "Mengapa token penting?",
  "token.explanation1":
    "Model bahasa tidak membaca huruf atau kata utuh; mereka memproses token. Kata panjang, tanda baca, dan bahasa Indonesia sering dipecah menjadi beberapa token.",
  "token.explanation2":
    "Jumlah token memengaruhi panjang konteks, kecepatan, dan biaya. Memahami token membantu Anda menulis prompt yang lebih efisien.",
  "token.explanation3":
    "Demo ini memakai aturan pemecahan sederhana untuk ilustrasi. Tokenizer asli setiap model dapat menghasilkan pecahan berbeda.",
  "token.noText": "Masukkan teks untuk melihat pecahannya.",
} as const;

type TranslationKey = keyof typeof id;

const en: Record<TranslationKey, string> = {
  "nav.home": "Home",
  "nav.tools": "AI Tools",
  "nav.theory": "AI Theory",
  "nav.contribute": "Contribute",
  "nav.viewAllTools": "View all {count} tools",
  "nav.viewAllTheory": "View all {count} articles",
  "nav.toggleMenu": "Toggle menu",
  "nav.toggleLanguage": "Switch language",
  "nav.toggleTheme": "Toggle light/dark mode",
  "nav.themeToLight": "Switch to light mode",
  "nav.themeToDark": "Switch to dark mode",
  "nav.brandSub": "AI Education",
  "nav.toolsMenuAria": "Toggle AI Tools menu",
  "nav.theoryMenuAria": "Toggle AI Theory menu",
  "nav.backHome": "Back to Home",

  "common.loading": "Loading...",
  "common.retry": "Try again",
  "common.examples": "Examples",
  "common.howItWorks": "How it works & AI tips",
  "common.search": "Search",
  "common.all": "All",
  "common.readingTime": "{minutes} min read",
  "common.relatedTools": "Related AI tools",
  "common.relatedTheory": "Related theory",
  "common.prevArticle": "Previous article",
  "common.nextArticle": "Next article",
  "common.backToTheory": "Back to all theory",
  "common.close": "Close",
  "common.required": "Required",
  "common.previewPrompt": "Prompt preview",
  "common.emptyOutput": "Your result will appear here after you submit the form.",
  "common.aiDisclaimer": "AI can make mistakes. Always double-check important information.",
  "common.errorGeneric": "Something went wrong. Please try again.",
  "common.clearSearch": "Clear search",
  "common.thinking": "Thinking...",
  "common.phaseBadge": "Phase {phase}",
  "common.tryNow": "Try now",

  "settings.title": "AI Settings",
  "settings.model": "Model",
  "settings.effort": "Thinking effort",
  "settings.effortHint":
    "Higher effort makes the AI more thorough, but slower and more token-hungry.",
  "settings.badge": "GPT-6 Luna",

  "effort.none.label": "None",
  "effort.none.desc": "No extra thinking — fastest and cheapest for simple tasks.",
  "effort.low.label": "Low",
  "effort.low.desc": "Quick reasoning for everyday questions and light tool use.",
  "effort.medium.label": "Medium",
  "effort.medium.desc": "Balanced quality, speed, and cost for most classroom tasks.",
  "effort.high.label": "High",
  "effort.high.desc": "Deeper reasoning for complex explanations and multi-step work.",
  "effort.xhigh.label": "XHigh",
  "effort.xhigh.desc": "Extra-deep reasoning for difficult research and analysis.",
  "effort.max.label": "Max",
  "effort.max.desc": "Maximum thinking for the hardest problems — slowest and most tokens.",

  "home.badge": "Indonesian Curriculum • Phase C–F",
  "home.heroTitle": "KKA",
  "home.heroAccent": "Laboratory.",
  "home.heroSubtitle":
    "Explore the world of Artificial Intelligence with interactive learning tools and approachable theory.",
  "home.ctaTools": "Explore AI Tools",
  "home.ctaTheory": "Learn Theory",
  "home.contributeCta": "Wanna contribute? Click here for guidance!",
  "home.toolsTab": "AI Tools",
  "home.theoryTab": "Theory",
  "home.toolsDesc":
    "Interactive AI tools for Indonesian students Phase C–F. Pick a tool, choose a thinking effort, and try it!",
  "home.theoryDesc":
    "Learn the fundamental ideas behind Artificial Intelligence, its impact, and how to think critically.",
  "home.toolsCount": "{count} tools",
  "home.theoryCount": "{count} articles",
  "home.tabAria": "Choose content category",

  "chat.placeholder": "Type your message... (Enter to send, Shift+Enter for a new line)",
  "chat.send": "Send",
  "chat.thinking": "Thinking...",
  "chat.newChat": "New chat",
  "chat.searchToggle": "Search the web (Tavily)",
  "chat.searchHint": "Web search uses your free Tavily quota.",
  "chat.suggestions": "Try asking:",
  "chat.you": "You",
  "chat.assistant": "AI Assistant",
  "chat.retry": "Send again",
  "chat.setupTitle": "Set up your session",
  "chat.startButton": "Start conversation",
  "chat.changeSetup": "Change setup",
  "chat.emptyInput": "Type a message first.",
  "chat.introBadge": "Conversation",

  "errors.rateLimit":
    "Too many requests (max 10 per minute). Please wait a moment and try again.",
  "errors.auth": "Access denied. Check the app's API key configuration.",
  "errors.notFound": "Endpoint not found. Check the backend URL configuration.",
  "errors.server": "The server hit a problem. Please try again shortly.",
  "errors.timeout": "The request timed out. Try again or lower the thinking effort.",
  "errors.network": "Could not connect to the AI service. Check your connection.",
  "errors.validation": "The request is invalid. Please check your input.",
  "errors.tokenBudget":
    "The model ran out of output tokens while thinking. Try a lower thinking effort or a larger max_tokens value.",
  "errors.toolLimit": "The model requested too many tool calls. Please try again.",
  "errors.unknown": "Something went wrong while contacting the AI service. Please try again.",

  "toolsDir.title": "AI Tools",
  "toolsDir.subtitle":
    "{count} interactive tools for learning AI aligned with the Indonesian Coding & AI curriculum, Phase C–F.",
  "toolsDir.searchPlaceholder": "Search tools by name or description...",
  "toolsDir.filterCategory": "Category",
  "toolsDir.filterPhase": "Phase",
  "toolsDir.count": "Showing {shown} of {total} tools",
  "toolsDir.emptyTitle": "No matching tools",
  "toolsDir.emptyDesc": "Try another keyword or clear the selected filters.",

  "theoryDir.title": "AI Theory",
  "theoryDir.subtitle":
    "{count} articles explaining how AI works, ethics, societal impact, and critical thinking.",
  "theoryDir.searchPlaceholder": "Search theory articles...",
  "theoryDir.filterCategory": "Category",
  "theoryDir.filterPhase": "Phase",
  "theoryDir.count": "Showing {shown} of {total} articles",
  "theoryDir.emptyTitle": "No matching articles",
  "theoryDir.emptyDesc": "Try another keyword or clear the selected filters.",

  "theory.takeaways": "Key takeaways",
  "theory.discussion": "Discussion & reflection questions",
  "theory.inThisArticle": "In this article",
  "theory.readMore": "Read article",
  "theory.category": "Category",
  "theory.phases": "Phase",

  "toolCategory.chat": "Chat & Prompting",
  "toolCategory.writing": "Writing & Language",
  "toolCategory.study": "Study & Skills",
  "toolCategory.logic": "Coding & Logic",
  "toolCategory.data": "Data & Analysis",
  "toolCategory.ethics": "Critical Thinking & Ethics",
  "toolCategory.creative": "Creativity & Games",

  "theoryCategory.fundamentals": "AI Basics",
  "theoryCategory.ethics": "Ethics & Safety",
  "theoryCategory.society": "Society & Future",
  "theoryCategory.digital": "Digital & Media Literacy",
  "theoryCategory.literacy": "Critical AI Literacy",

  "footer.tagline":
    "Interactive AI learning platform for Indonesian students. Our mission: make AI education accessible to all.",
  "footer.tools": "AI Tools",
  "footer.theory": "AI Theory",
  "footer.involved": "Get Involved",
  "footer.contribute": "Contribute",
  "footer.location": "Indonesia",
  "footer.openSource": "Open Source on GitHub",
  "footer.rights": "© {year} Koding dan Kecerdasan Artificial. Open Source Education.",
  "footer.madeWith": "Made with care for Indonesian students",
  "footer.allTools": "All tools",
  "footer.allTheory": "All theory",

  "contrib.title": "Contribute to KKA Laboratory",
  "contrib.subtitle": "Get Involved",
  "contrib.intro":
    "Join us in building the future of AI education. Whether you're a teacher, student, or developer, your contribution matters.",
  "contrib.card1Title": "For Teachers & Students",
  "contrib.card1Desc":
    "Have an idea for a new AI tool or learning resource? We'd love to hear from you!",
  "contrib.step1Title": "Submit your idea",
  "contrib.step1Desc": "Fill out our contribution form to share your concept.",
  "contrib.fillForm": "Fill Form",
  "contrib.step2Title": "Test your idea",
  "contrib.step2Desc": "Prototype your idea using these tools:",
  "contrib.canvaLabel": "Canva AI Code",
  "contrib.geminiLabel": "Gemini 3.0 Pro",
  "contrib.card2Title": "For Developers",
  "contrib.card2Desc":
    "Ready to code? Help us build and improve the platform directly.",
  "contrib.devStep1Title": "Clone the repository",
  "contrib.devStep2Title": "Choose your contribution",
  "contrib.devStep2Desc": "Decide if you want to work on AI Tools or AI Basic Theory.",
  "contrib.devStep3Title": "Implement & PR",
  "contrib.devStep3Desc":
    "Add your changes in frontend/src/ (pages, components, data/tool-configs, or content/theories) and submit a Pull Request.",
  "contrib.viewRepo": "View Repository",
  "contrib.issuePrefix": "Or you can contribute an idea description in the",
  "contrib.issueLink": "issues",
  "contrib.issueSuffix": "section of the repo.",

  "chatbot.title": "Simple Chatbot",
  "chatbot.description":
    "A friendly AI assistant to answer your questions about science, history, or the world around us!",
  "chatbot.greeting": "Hi! I'm your AI assistant. What would you like to learn today?",
  "chatbot.suggestions.0": "What is artificial intelligence?",
  "chatbot.suggestions.1": "Tell me about dinosaurs!",
  "chatbot.suggestions.2": "How does the internet work?",

  "codeExplainer.description": "Understand programming code with easy-to-follow AI explanations.",
  "codeExplainer.language": "Language",
  "codeExplainer.level": "Explanation Level",
  "codeExplainer.code": "Your Code",
  "codeExplainer.placeholder": "Paste your code here...",
  "codeExplainer.submit": "Explain Code",
  "codeExplainer.loading": "Analyzing...",
  "codeExplainer.outputTitle": "Explanation",
  "codeExplainer.empty": "The explanation will appear here.",
  "codeExplainer.codeRequired": "Please enter code to explain.",
  "codeExplainer.levelSimple": "Simple",
  "codeExplainer.levelDetailed": "Detailed",
  "codeExplainer.levelAdvanced": "Advanced",

  "translator.description": "Translate languages and learn the cultural context.",
  "translator.from": "From",
  "translator.to": "To",
  "translator.swap": "Swap languages",
  "translator.inputPlaceholder": "Enter the text you want to translate...",
  "translator.culturalNotes": "Include cultural notes",
  "translator.submit": "Translate",
  "translator.loading": "Translating...",
  "translator.outputTitle": "Translation Result",
  "translator.empty": "The translation will appear here.",

  "animal.description":
    "An interactive game where AI gives clues and you guess the animal!",
  "animal.ready": "Ready to Play?",
  "animal.readyDesc": "Pick a difficulty and start your animal guessing adventure!",
  "animal.easy": "Easy (Elementary)",
  "animal.medium": "Medium (Middle School)",
  "animal.start": "Start New Game",
  "animal.starting": "Preparing Game...",
  "animal.clues": "Clues",
  "animal.guessPlaceholder": "Type your guess here...",
  "animal.guess": "Guess!",
  "animal.moreClue": "Request Another Clue (-10 points)",
  "animal.points": "YOUR POINTS",
  "animal.howToPlay": "How to Play",
  "animal.rule1": "AI gives 3 initial clues.",
  "animal.rule2": "Guess the animal's name from the clues.",
  "animal.rule3": "Each extra clue costs 10 points.",
  "animal.rule4": "You only get one chance to guess!",
  "animal.playAgain": "Play Again",
  "animal.startFailed": "Failed to start the game. Please try again.",
  "animal.clueFailed": "Could not fetch another clue. Points were not deducted.",
  "animal.winTitle": "CONGRATULATIONS! YOU WIN!",
  "animal.winAnswer": "The answer really is {animal}!",
  "animal.winPoints": "Final points: {points} points",
  "animal.loseTitle": "SORRY, WRONG!",
  "animal.loseGuess": "Your guess: {guess}",
  "animal.loseAnswer": "Correct answer: {animal}",
  "animal.tryAgain": "Don't give up! Try again!",

  "data.description":
    "Upload data or paste it below to generate insights and visualizations instantly. Useful for grades, sales, or survey results.",
  "data.inputTitle": "Data Input",
  "data.upload": "Upload File",
  "data.placeholder": "Enter your data here...",
  "data.exampleStudent": "Example: Student Grades",
  "data.exampleSales": "Example: Sales",
  "data.contextTitle": "Context (Recommended)",
  "data.contextPlaceholder":
    "This is my students' exam data on systems of linear equations; I want to find students who are struggling...",
  "data.analyze": "Analyze Data",
  "data.analyzing": "Analyzing...",
  "data.ready": "Ready to analyze",
  "data.readyDesc": "Upload or paste data to generate insights.",
  "data.analysisTitle": "AI Analysis & Insights",
  "data.visualizationTitle": "Data Visualization",
  "data.inputRequired": "Please enter data or upload a file first.",
  "data.unsupportedFile": "Unsupported file format. Please use .txt, .csv, .xlsx, or .xls.",
  "data.readError": "Failed to read file.",
  "data.failed": "Analysis failed. Please try again.",

  "story.description": "Create creative stories with AI! Choose a character, setting, and theme.",
  "story.character": "Main Character",
  "story.characterPlaceholder": "Example: A brave little rabbit",
  "story.setting": "Setting / Place",
  "story.settingPlaceholder": "Example: A magical forest",
  "story.theme": "Story Theme",
  "story.submit": "Generate Story",
  "story.loading": "Writing...",
  "story.output": "Your Story",
  "story.empty": "Your story will appear here after you generate it.",

  "math.description": "Instant math help with step-by-step explanations.",
  "math.topic": "Math Topic",
  "math.problem": "Math Problem",
  "math.problemPlaceholder": "Example: If 2x + 5 = 15, what is the value of x?",
  "math.showSteps": "Show step-by-step solution",
  "math.submit": "Solve Problem",
  "math.loading": "Calculating...",
  "math.output": "Solution",
  "math.empty": "The solution will appear here.",

  "quiz.description": "Create educational quizzes on any topic instantly.",
  "quiz.topic": "Quiz Topic",
  "quiz.topicPlaceholder": "Example: Indonesian History, Biology",
  "quiz.difficulty": "Difficulty Level",
  "quiz.count": "Number of Questions: {count}",
  "quiz.type": "Question Type",
  "quiz.submit": "Generate Quiz",
  "quiz.loading": "Creating...",
  "quiz.output": "Your Quiz",
  "quiz.empty": "No quiz yet. Fill in the form on the left to create a new quiz.",

  "prompt.playground.description":
    "Build a clear prompt step by step, see tips, and compare the results.",
  "token.title": "Token Playground",
  "token.description":
    "See how text is split into tokens — the units language models read and bill.",
  "token.inputLabel": "Text to analyze",
  "token.inputPlaceholder": "Type a word or sentence here...",
  "token.disclaimer":
    "Illustrative approximation, not the official GPT-6 Luna tokenizer. Real token counts may differ.",
  "token.statsTokens": "Approx. tokens",
  "token.statsChars": "Characters",
  "token.statsWords": "Words",
  "token.statsRatio": "Chars / token",
  "token.piecesTitle": "Token pieces",
  "token.explanationTitle": "Why do tokens matter?",
  "token.explanation1":
    "Language models do not read letters or whole words; they process tokens. Long words, punctuation, and Indonesian often split into several tokens.",
  "token.explanation2":
    "Token count affects context length, speed, and cost. Understanding tokens helps you write more efficient prompts.",
  "token.explanation3":
    "This demo uses simple splitting rules for illustration. Real tokenizers for each model may produce different pieces.",
  "token.noText": "Enter text to see its pieces.",
};

export const dictionary: Record<Locale, Record<TranslationKey, string>> = {
  id,
  en,
};

export type { TranslationKey };

export function interpolate(
  template: string,
  params?: Record<string, string | number>
): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in params ? String(params[key]) : match
  );
}

export function translate(
  locale: Locale,
  key: TranslationKey,
  params?: Record<string, string | number>
): string {
  const table = dictionary[locale] ?? dictionary.id;
  return interpolate(table[key] ?? key, params);
}

export function useTranslation() {
  const { locale, setLocale } = useLocale();
  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) =>
      translate(locale, key, params),
    [locale]
  );
  return { locale, setLocale, t };
}
