/* ==========================================================================
   KONFIGURASI KONTEN WEBSITE ULANG TAHUN LUNA YASVIR SHAQINAH
   --------------------------------------------------------------------------
   Silakan edit teks di dalam tanda kurung siku [...] dan path audio di bawah
   ini tanpa perlu menyentuh logika di script.js.
   ========================================================================== */

window.BIRTHDAY_CONFIG = {
  recipientName: "Luna Yasvir Shaqinah",
  birthdayDate: "14 Desember",
  secretPin: "1412",

  // ------------------------------------------------------------------------
  // 1. BACKSOUND UTAMA
  // Taruh file 'backsound.mp3' di folder yang sama dengan index.html.
  // Jika file belum ada, website otomatis memakai melodi lembut bawaan.
  // ------------------------------------------------------------------------
  audio: {
    backsoundFile: "backsound.mp3",
    backsoundVolume: 0.45,
  },

  // ------------------------------------------------------------------------
  // 2. DAFTAR VOUCHER SLOT MACHINE (3x spin, hasil dijamin tidak duplikat)
  // ------------------------------------------------------------------------
  vouchers: [
    {
      id: "kopi-matcha",
      icon: "☕",
      image: "voucher matcha.jpg",
      text: "☕ Traktir Kopi / Matcha (Tempat bebas)",
    },
    {
      id: "dengerin-cerita",
      icon: "🎧",
      image: "voucher deeptalk.png",
      text: "🎧 Teman Cerita 24/7 (Full dengerin)",
    },
    {
      id: "anti-wacana",
      icon: "🚗",
      image: "voucher jalan.jpg",
      text: "🚗 Tiket Jalan Dadakan (Anti-wacana)",
    },
    {
      id: "bebas-ngambek",
      icon: "🛡️",
      image: "",
      text: "🛡️ Kartu Kebal Ngambek (1x pakai)",
    },
    {
      id: "pilih-film",
      icon: "🎬",
      image: "voucher nonton.jpg",
      text: "🎬 Bebas Pilih Tontonan (Anti-debat)",
    },
  ],

  // ------------------------------------------------------------------------
  // 3. 4 PERSONALITY LUNA (memakai foto dari public/photos/)
  // ------------------------------------------------------------------------
  personalities: [
    {
      name: "The Calm Storm",
      image: "public/photos/luna-2.jpeg",
      art: "storm",
      desc: "Mukanya sih kalem yee.. tapi dalemnya sebenernya galak bangett euyyy AHAHAHAH",
    },
    {
      name: "The Sunshine Maker",
      image: "public/photos/luna-8.jpeg",
      art: "sun",
      desc: "Receh, gampang banget ketawa, n random banget orangnya. Tapi yaa itu kamu, tetep lucu yaaa",
    },
    {
      name: "The Soft Listener",
      image: "public/photos/luna-3.jpeg",
      art: "ear",
      desc: "Kalau orang cerita ke kamu, rasanya beneran diperhatiin, tapi jangan lupa sering-sering ceritaa jugaa yaa kamu juga pantes di dengerr kooo",
    },
    {
      name: "The Quiet Dreamer",
      image: "public/photos/luna-4.jpeg",
      art: "dream",
      desc: "KEBOOOOOOOOOOOOOOOOOOOO AHAHHAHAHAHAHH tapi cantik",
    },
  ],

  // ------------------------------------------------------------------------
  // 3B. KOLEKSI FOTO POLAROID SCRAPBOOK (Chapter 02 Intro)
  // File foto berada di folder /public/photos/
  // ------------------------------------------------------------------------
  scrapbookPhotos: [
    { src: "public/photos/luna-1.jpeg", caption: "Battery: 1% 🔋", rotate: -5, tape: true, sticker: "✦" },
    { src: "public/photos/luna-2.jpeg", caption: "Soft & pretty ♡", rotate: 4, tape: false, sticker: "✨" },
    { src: "public/photos/luna-3.jpeg", caption: "Mukena era 💅", rotate: -3, tape: true, sticker: "" },
    { src: "public/photos/luna-4.jpeg", caption: "Nap time 💤", rotate: 5, tape: true, sticker: "✧" },
    { src: "public/photos/luna-5.jpeg", caption: "Coffee date vibe ☕", rotate: -6, tape: false, sticker: "★" },
    { src: "public/photos/luna-6.jpeg", caption: "Favorite smile ✨", rotate: 3, tape: true, sticker: "" },
    { src: "public/photos/luna-7.jpeg", caption: "Mini Luna 🤏", rotate: -4, tape: false, sticker: "✦" },
    { src: "public/photos/luna-8.jpeg", caption: "Chaos energy 🎉", rotate: 6, tape: true, sticker: "" },
    { src: "public/photos/luna-9.jpeg", caption: "Too cool 😎", rotate: -2, tape: true, sticker: "✨" },
    { src: "public/photos/luna-10.jpeg", caption: "Fokus pilih menu 🍽️", rotate: 4, tape: false, sticker: "♡" },
    { src: "public/photos/luna-11.jpeg", caption: "Close-up gemes 👀", rotate: -5, tape: true, sticker: "" },
    { src: "public/photos/luna-12.jpeg", caption: "Chapter 20 😜", rotate: 3, tape: true, sticker: "✦" },
  ],

  // ------------------------------------------------------------------------
  // 4. TOP 5 SONGS PLAYLIST (Spotify Wrapped + iTunes Search API Preview)
  // ------------------------------------------------------------------------
  topSongs: [
    {
      id: 1,
      title: "Pertama",
      artist: "Reza Artamevia",
      itunesQuery: "Pertama Reza Artamevia",
      quote: "Pertama kali berjumpa, langsung tahu ada yang beda.",
      spotifyUrl: "",
      youtubeUrl: "",
    },
    {
      id: 2,
      title: "Snooze",
      artist: "SZA",
      itunesQuery: "Snooze SZA",
      quote: "Can't afford to lose a single moment when you're around.",
      spotifyUrl: "",
      youtubeUrl: "",
    },
    {
      id: 3,
      title: "Kangen",
      artist: "Dewa 19",
      itunesQuery: "Kangen Dewa 19",
      quote: "Selalu ada alasan buat pengen ketemu lagi.",
      spotifyUrl: "",
      youtubeUrl: "",
    },
    {
      id: 4,
      title: "Here Comes the Sun",
      artist: "The Beatles",
      itunesQuery: "Here Comes the Sun The Beatles",
      quote: "Little darling, it feels like everything gets brighter.",
      spotifyUrl: "",
      youtubeUrl: "",
    },
    {
      id: 5,
      title: "Amin Paling Serius",
      artist: "Sal Priadi & Nadin Amizah",
      itunesQuery: "Amin Paling Serius Sal Priadi Nadin Amizah",
      quote: "Dari sekian banyak kemungkinan, ketemu kamu jadi yang paling disyukuri.",
      spotifyUrl: "",
      youtubeUrl: "",
    },
  ],

  // ------------------------------------------------------------------------
  // 5. GRAND FINALE — LEMBARAN PESAN TERAKHIR (3 LEMBARAN)
  // ------------------------------------------------------------------------
  grandFinale: {
    greeting: "Dear Luna Yasvir Shaqinah,",
    signature: "Dari, Rama",
    sheets: [
      {
        lines: [
          {
            text: "Happy birthday, Luna! 🎂\n\nSelamat masuk umur 20. Welcome to the new chapter!\n\nMakasih ya, udah mau nemenin aku di 3 bulan terakhir ini. Rasanya baru sebentar, tapi bareng kamu semuanya jadi lebih seru.\n\nSorry juga kalau aku sering nyebelin, suka bikin kamu kesel, atau kadang susah dimengerti. Aku lagi belajar jadi lebih baik, pelan-pelan. Dan makasih karena kamu tetep stay.\n\nWeb ini buat kamu. Enjoy ya. 💫",
            align: "left",
          },
        ],
      },
      {
        lines: [
          {
            text: "Ini wish aku buat kamu di umur 20.\n\nSemoga kamu selalu sehat, bahagia, dan nggak lupa istirahat. Semoga semua mimpimu satu per satu kejadian, karena you deserve it all.\n\nKalau ada hari yang berat, inget aja kamu nggak sendirian. Aku di sini, always.\n\nOnce again, happy birthday, Luna. I'm so proud of you. ❤️",
            align: "left",
          },
        ],
      },
      {
        lines: [
          { text: "Mencintai seseorang adalah hal yang *biasa*.", align: "left" },
          { text: "Dicintai oleh seseorang adalah hal yang *istimewa*.", align: "mid-right" },
          { text: "Namun, dicintai oleh seseorang yang kita cintai adalah _segalanya_.", align: "center" },
          { text: "— Bill Russell", align: "right" },
          { text: "(kode aja dulu)", align: "center" },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------------
  // 6. CHAPTER BARU — FUN FACT / BEHIND THE SCENES
  // ------------------------------------------------------------------------
  funFactChapter: {
    badge: "FUN FACT • BEHIND THE SCENES",
    title: "Sedikit Cerita di Balik Web Ini 🛠️",
    paragraphs: [
      "Gue ngerjain ini itu selama seminggu terakhir ini, gimana menurut kamu? Semoga hasilnya oke yaaa HAHAHA.",
      "Gue gatau lu udah pernah dapet kayak gini apa ngga, tapi gue harap ini jadi experience baru buat lu (semoga kwkw).",
      "Dan semoga apa yang udah gue lakuin sebelum ini juga dapet kesan baik ya buat lu.",
    ],
  },
};
