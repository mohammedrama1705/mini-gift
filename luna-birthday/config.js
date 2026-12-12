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
      text: "☕ Voucher Traktir Kopi / Matcha (Bebas pilih tempat)",
    },
    {
      id: "dengerin-cerita",
      icon: "🎧",
      image: "voucher deeptalk.png",
      text: "🎧 Voucher Dengerin Cerita 24/7 (Tanpa dipotong)",
    },
    {
      id: "anti-wacana",
      icon: "🚗",
      image: "voucher jalan.jpg",
      text: "🚗 Voucher Anti-Wacana (Sekali ajak jalan langsung gas)",
    },
    {
      id: "bebas-ngambek",
      icon: "🛡️",
      image: "",
      text: "🛡️ Voucher Bebas Ngambek 1x (Kartu sakti anti-debat)",
    },
    {
      id: "pilih-film",
      icon: "🎬",
      image: "voucher nonton.jpg",
      text: "🎬 Voucher Bebas Pilih Film / Playlist",
    },
  ],

  // ------------------------------------------------------------------------
  // 3. 4 PERSONALITY LUNA (ganti teks sesuai yang lu rasain tentang dia)
  // art: storm | sun | ear | dream  (ilustrasi SVG bawaan)
  // ------------------------------------------------------------------------
  personalities: [
    { name: "The Calm Storm", art: "storm",
      desc: "Kelihatan kalem, padahal lagi nahan capek seharian. Tapi kamu tetap bikin orang di sekitarmu ngerasa baik-baik aja." },
    { name: "The Sunshine Maker", art: "sun",
      desc: "Ketawa recehmu bisa nyelamatin suasana paling garing. Satu candaan, dunia langsung ringan lagi." },
    { name: "The Soft Listener", art: "ear",
      desc: "Kamu dengerin pake hati. Orang yang cerita ke kamu pulangnya selalu lebih lega." },
    { name: "The Quiet Dreamer", art: "dream",
      desc: "Pelan, tapi jalan terus ngejar yang kamu mau. Ngeliat kamu berproses bikin gue bangga." },
  ],

  // ------------------------------------------------------------------------
  // 3B. KOLEKSI FOTO POLAROID SCRAPBOOK (Chapter 02 Intro)
  // File foto berada di folder /public/photos/
  // ------------------------------------------------------------------------
  scrapbookPhotos: [
    { src: "public/photos/luna-1.jpeg", caption: "20 & glowing ✨", rotate: -5, tape: true, sticker: "✦" },
    { src: "public/photos/luna-2.jpeg", caption: "Favorite smile", rotate: 4, tape: false, sticker: "✨" },
    { src: "public/photos/luna-3.jpeg", caption: "Main character energy", rotate: -3, tape: true, sticker: "" },
    { src: "public/photos/luna-4.jpeg", caption: "Soft days ♡", rotate: 5, tape: true, sticker: "✧" },
    { src: "public/photos/luna-5.jpeg", caption: "Candid archive", rotate: -6, tape: false, sticker: "★" },
    { src: "public/photos/luna-6.jpeg", caption: "Pure sunshine", rotate: 3, tape: true, sticker: "" },
    { src: "public/photos/luna-7.jpeg", caption: "Little moments", rotate: -4, tape: false, sticker: "✦" },
    { src: "public/photos/luna-8.jpeg", caption: "Always timeless", rotate: 6, tape: true, sticker: "" },
    { src: "public/photos/luna-9.jpeg", caption: "Golden hour", rotate: -2, tape: true, sticker: "✨" },
    { src: "public/photos/luna-10.jpeg", caption: "Unforgettable", rotate: 4, tape: false, sticker: "♡" },
    { src: "public/photos/luna-11.jpeg", caption: "Good vibes only", rotate: -5, tape: true, sticker: "" },
    { src: "public/photos/luna-12.jpeg", caption: "Chapter 20 🌙", rotate: 3, tape: true, sticker: "✦" },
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
};
