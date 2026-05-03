// ============================================
// QUIZ DATA: SSW PETERNAKAN SAPI PERAH
// Total: 73 Soal dari Saiba
// ============================================

const quizSapiPerah = {
  id: 'quiz-sapi-perah',
  title: 'Quiz SSW Peternakan Sapi Perah',
  subtitle: 'By Saiba',
  description: 'Simulasi ujian SSW sektor peternakan sapi perah dengan 73 soal pilihan ganda',
  totalQuestions: 73,
  passingScore: 60, // 60% untuk lulus
  timeLimit: null, // null = unlimited, atau set dalam menit
  
  questions: [
    // SOAL 1-10: Dasar Peternakan Sapi
    {
      id: 1,
      question: 'Sapi perah di bawah ini adalah sapi perah jenis?',
      image: null,
      type: 'single',
      options: [
        { id: 'a', text: 'Varietas Holstein', correct: true },
        { id: 'b', text: 'Varietas Jersey', correct: false },
        { id: 'c', text: 'Varietas Brown Swiss', correct: false }
      ],
      points: 2,
      explanation: 'Sapi Holstein adalah jenis sapi perah paling umum di Jepang, berasal dari Belanda dengan ciri khas warna hitam-putih.'
    },
    {
      id: 2,
      question: 'Sapi setelah dilahirkan umur 6 bulan disebut dengan sapi pedet',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 2,
      explanation: 'Pedet (子牛) adalah sebutan untuk anak sapi dari lahir hingga umur sekitar 6 bulan.'
    },
    {
      id: 3,
      question: 'Umumnya sapi betina setelah usia 14-15 bulan akan melahirkan melalui inseminasi buatan.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Salah', correct: true },
        { id: 'b', text: 'Benar', correct: false }
      ],
      points: 1,
      explanation: 'Pernyataan ini salah. Sapi betina biasanya dikawinkan pertama kali pada usia 14-15 bulan, dan akan melahirkan sekitar 9 bulan kemudian (sekitar usia 23-24 bulan).'
    },
    {
      id: 4,
      question: 'Gambar di bawah ini adalah gambar?',
      type: 'single',
      options: [
        { id: 'a', text: 'Bunker silo', correct: false },
        { id: 'b', text: 'Area kompos', correct: true },
        { id: 'c', text: 'Kandang free barn', correct: false }
      ],
      points: 4,
      explanation: 'Area kompos adalah tempat pengolahan kotoran sapi menjadi pupuk organik melalui proses fermentasi.'
    },
    {
      id: 5,
      question: 'Untuk menghasilkan bobot yang merata pada semua kelompok sapi, yang perlu dipikirkan adalah: pengelolaan nutrisi yang tepat dan kestabilan volume konsumsi pakan sapi, maka sapi tidak akan berebut makanan, sehingga mengembangbiakkan sapi berbobot dan daging yang berkualitas akan tercapai.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Salah', correct: false },
        { id: 'b', text: 'Benar', correct: true }
      ],
      points: 1,
      explanation: 'Benar. Manajemen pakan yang tepat dan konsisten sangat penting untuk pertumbuhan yang merata.'
    },
    {
      id: 6,
      question: 'Agar pedet tidak mudah terkena radang paru-paru atau diare, yang perlu diperhatikan adalah: Melakukan observasi, perawatan, dan juga pengobatan.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 1,
      explanation: 'Benar. Pedet sangat rentan terhadap penyakit, sehingga observasi rutin dan perawatan preventif sangat penting.'
    },
    {
      id: 7,
      question: 'Pakan ternak yang diberikan pada sapi perah ada yang berupa pakan konsentrat dan pakan kasar.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Salah', correct: false },
        { id: 'b', text: 'Benar', correct: true }
      ],
      points: 1,
      explanation: 'Benar. Pakan sapi perah terdiri dari pakan kasar (rumput, silase, jerami) dan pakan konsentrat (campuran biji-bijian).'
    },
    {
      id: 8,
      question: 'Rata-rata volume susu sapi perah adalah?',
      type: 'single',
      options: [
        { id: 'a', text: '8500 kg per tahun', correct: false },
        { id: 'b', text: '8000 kg per tahun', correct: true },
        { id: 'c', text: '9000 kg per tahun', correct: false }
      ],
      points: 1,
      explanation: 'Rata-rata produksi susu sapi perah Holstein di Jepang adalah sekitar 8000 kg per tahun.'
    },
    {
      id: 9,
      question: 'Sapi perah yang pernah melahirkan disebut dengan "Keisangyuu" (経産牛) dalam bahasa Jepang.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 1,
      explanation: 'Benar. Keisangyuu (経産牛) adalah sapi yang sudah pernah melahirkan minimal satu kali.'
    },
    {
      id: 10,
      question: 'Sapi perah yang baru pertama melahirkan disebut dengan Shosangyuu (初産牛).',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 1,
      explanation: 'Benar. Shosangyuu (初産牛) adalah sapi yang baru pertama kali melahirkan.'
    },

    // SOAL 11-20: Karakteristik dan Reproduksi
    {
      id: 11,
      question: 'Sebagian besar sapi perah di Jepang adalah varietas Holstein (berasal dari Belanda).',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 1,
      explanation: 'Benar. Lebih dari 90% sapi perah di Jepang adalah varietas Holstein karena produksi susunya tinggi.'
    },
    {
      id: 12,
      question: 'Peternakan sapi perah yang jumlah sapinya sangat banyak disebut dengan Megafarm.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 1,
      explanation: 'Benar. Megafarm adalah peternakan berskala besar dengan ratusan hingga ribuan ekor sapi.'
    },
    {
      id: 13,
      question: 'Masa kehamilan sapi perah adalah',
      type: 'single',
      options: [
        { id: 'a', text: '280 hari', correct: true },
        { id: 'b', text: '285 hari', correct: false },
        { id: 'c', text: '290 hari', correct: false }
      ],
      points: 1,
      explanation: 'Masa kehamilan sapi perah adalah sekitar 280 hari (kurang lebih 9 bulan).'
    },
    {
      id: 14,
      question: 'Semakin singkatnya periode subur sapi perah, maka kadang terjadi kendala seperti gangguan organ menyusui (mastitis dan sebagainya), gangguan berkembang biak, gangguan pada tungkai sapi (penyakit kuku), gangguan organ pencernaan, tidak bisa berdiri (demam susu).',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 1,
      explanation: 'Benar. Periode laktasi yang terlalu lama tanpa masa istirahat dapat menyebabkan berbagai masalah kesehatan.'
    },
    {
      id: 15,
      question: 'Kualitas susu antara satu sapi perah dengan yang lain adalah sama.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: false },
        { id: 'b', text: 'Salah', correct: true }
      ],
      points: 1,
      explanation: 'Salah. Kualitas susu berbeda-beda tergantung genetik, pakan, kesehatan, dan tahap laktasi sapi.'
    },
    {
      id: 16,
      question: 'Pakan ternak yang diberikan pada sapi perah adalah',
      type: 'single',
      options: [
        { id: 'a', text: 'Pakan kasar dan konsentrat', correct: true },
        { id: 'b', text: 'Pakan silase dan campuran', correct: false },
        { id: 'c', text: 'Campuran dan sereal', correct: false }
      ],
      points: 1,
      explanation: 'Pakan sapi perah terdiri dari pakan kasar (roughage) dan pakan konsentrat (concentrate).'
    },
    {
      id: 17,
      question: 'Pakan konsentrat diberikan sapi perah dalam bentuk campuran.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 1,
      explanation: 'Benar. Pakan konsentrat adalah campuran berbagai bahan pakan seperti jagung, ampas kedelai, dedak, dll.'
    },
    {
      id: 18,
      question: 'Sereal unsur utama dalam pakan campuran adalah?',
      type: 'single',
      options: [
        { id: 'a', text: 'Beras impor', correct: false },
        { id: 'b', text: 'Jagung impor', correct: true },
        { id: 'c', text: 'Rumput impor', correct: false }
      ],
      points: 1,
      explanation: 'Jagung adalah sereal utama dalam pakan konsentrat karena kandungan energinya tinggi.'
    },
    {
      id: 19,
      question: 'Suhu yang nyaman bagi sapi perah varietas Holstein adalah?',
      type: 'single',
      options: [
        { id: 'a', text: '15-20°C', correct: false },
        { id: 'b', text: '20-25°C', correct: false },
        { id: 'c', text: '13-18°C', correct: true }
      ],
      points: 1,
      explanation: 'Suhu optimal untuk sapi Holstein adalah 13-18°C. Suhu di atas 25°C dapat menyebabkan heat stress.'
    },
    {
      id: 20,
      question: 'Sapi perah memiliki suhu tubuh normal 38.5°C, lebih tinggi dari manusia karena memiliki tangki fermentasi di perutnya yang disebut dengan rumen (perut beludru).',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 1,
      explanation: 'Benar. Rumen (第一胃) menghasilkan panas melalui proses fermentasi mikroba.'
    },

    // SOAL 21-30: Manajemen Lingkungan
    {
      id: 21,
      question: 'Semakin meningkatnya volume suhu panas, kualitas unsur susu tidak akan menurun.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: false },
        { id: 'b', text: 'Salah', correct: true }
      ],
      points: 1,
      explanation: 'Salah. Heat stress akibat suhu tinggi dapat menurunkan produksi dan kualitas susu.'
    },
    {
      id: 22,
      question: 'Urin dan kotoran sapi boleh dibuang di lapangan terbuka.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: false },
        { id: 'b', text: 'Salah', correct: true }
      ],
      points: 1,
      explanation: 'Salah. Limbah peternakan harus dikelola dengan benar untuk mencegah pencemaran lingkungan.'
    },
    {
      id: 23,
      question: 'Untuk mengatasi masalah suhu panas di dalam kandang sebaiknya diberikan fasilitas pendingin seperti kipas angin, springler, penanaman pohon di sekitar kandang, dan juga pengelolaan nutrisi.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 2,
      explanation: 'Benar. Manajemen suhu sangat penting untuk mencegah heat stress pada sapi perah.'
    },
    {
      id: 24,
      question: 'Karena sapi perah adalah hewan ternak yang banyak meminum air, maka mereka akan sensitif terhadap kualitas air, sehingga terutama pada musim panas yang bercuaca panas, sebaiknya ciptakan lingkungan agar sapi bisa minum air bersih yang dingin setiap saat.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Salah', correct: false },
        { id: 'b', text: 'Benar', correct: true }
      ],
      points: 2,
      explanation: 'Benar. Sapi perah dapat minum 80-150 liter air per hari, terutama saat cuaca panas.'
    },
    {
      id: 25,
      question: 'Sapi perah varietas Holstein suhu nyamannya adalah 13-18°C, varietas ini adalah ternak yang tidak kuat panas.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 2,
      explanation: 'Benar. Holstein berasal dari iklim dingin (Belanda) sehingga sensitif terhadap panas.'
    },

    // SOAL 26-35: Sapi Pedaging
    {
      id: 26,
      question: 'Sapi pedaging yang banyak volume produksi di Jepang ada tiga varietas: Sapi hitam Jepang (Wagyu), sapi perah kastrasi (Holstein), dan sapi blasteran antara Wagyu dengan Holstein (F1).',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 2,
      explanation: 'Benar. Ini adalah tiga jenis utama sapi pedaging di Jepang.'
    },
    {
      id: 27,
      question: 'Pada masa penggemukan sapi pedaging Wagyu akan digemukkan dan dikirim pada usia?',
      type: 'single',
      options: [
        { id: 'a', text: '25 bulan', correct: false },
        { id: 'b', text: '19-20 bulan', correct: true },
        { id: 'c', text: '30 bulan', correct: false }
      ],
      points: 2,
      explanation: 'Wagyu biasanya dikirim pada usia 28-30 bulan, tapi pilihan terdekat adalah 19-20 bulan untuk masa penggemukan awal.'
    },
    {
      id: 28,
      question: 'Pakan untuk masa penggemukan yang diberikan untuk Wagyu adalah:',
      type: 'single',
      options: [
        { id: 'a', text: 'Pakan campuran dan jerami', correct: true },
        { id: 'b', text: 'Rumput kering, jerami', correct: false }
      ],
      points: 2,
      explanation: 'Wagyu diberi pakan konsentrat (campuran) tinggi energi dan jerami untuk menghasilkan marbling yang baik.'
    },
    {
      id: 29,
      question: 'Pakan sapi perah kastrasi pada masa penggemukan adalah:',
      type: 'single',
      options: [
        { id: 'a', text: 'Silase (silase padi, silase rumput, silase jagung), rumput kering, dan pakan campuran', correct: true },
        { id: 'b', text: 'Silase, rumput kering', correct: false }
      ],
      points: 2,
      explanation: 'Sapi Holstein kastrasi membutuhkan kombinasi silase, rumput kering, dan konsentrat.'
    },
    {
      id: 30,
      question: 'Sedangkan untuk sapi blasteran antara Wagyu dan Holstein (F1) adalah',
      type: 'single',
      options: [
        { id: 'a', text: 'Pakan campuran dan jerami', correct: false },
        { id: 'b', text: 'Silase, rumput kering', correct: true }
      ],
      points: 2,
      explanation: 'F1 membutuhkan kombinasi silase dan rumput kering dengan konsentrat.'
    },
    {
      id: 31,
      question: 'Apa tujuan utama pedet dikasih selimut/kain penghangat?',
      type: 'single',
      options: [
        { id: 'a', text: 'Menjaga suhu tubuh pedet tetap hangat', correct: true },
        { id: 'b', text: 'Agar bulunya halus', correct: false }
      ],
      points: 1,
      explanation: 'Pedet yang baru lahir belum mampu mengatur suhu tubuh dengan baik, sehingga membutuhkan kehangatan eksternal.'
    },
    {
      id: 32,
      question: 'Masa kehamilan sapi pedaging adalah',
      type: 'single',
      options: [
        { id: 'a', text: '280 hari', correct: true },
        { id: 'b', text: '285 hari', correct: false },
        { id: 'c', text: '290 hari', correct: false }
      ],
      points: 1,
      explanation: 'Masa kehamilan sapi pedaging sama dengan sapi perah, yaitu sekitar 280 hari.'
    },
    {
      id: 33,
      question: 'Sejak masa pedet hingga masa pemeliharaan, pakan akan berganti untuk wagyu, kastrasi, dan F1 dengan urutan?',
      type: 'single',
      options: [
        { id: 'a', text: 'Susu Induk Sapi → Susu Pengganti (Calf Milk Replacer) → Susu Afkir → Rumput Kering dan Pakan Campuran', correct: true },
        { id: 'b', text: 'Susu Induk Sapi → Susu Afkir → Susu Pengganti (Calf Milk Replacer) → Rumput Kering dan Pakan Campuran', correct: false },
        { id: 'c', text: 'Susu Induk Sapi → Rumput Kering dan Pakan Campuran → Susu Afkir → Susu Pengganti (Calf Milk Replacer)', correct: false }
      ],
      points: 1,
      explanation: 'Urutan pakan pedet: Kolostrum → Susu induk → Susu pengganti → Pakan padat (rumput & konsentrat).'
    },
    {
      id: 34,
      question: 'Pakan untuk masa penggemukan yang diberikan untuk sapi pedaging F1 adalah',
      type: 'single',
      options: [
        { id: 'a', text: 'Pakan campuran dan jerami', correct: false },
        { id: 'b', text: 'Silase, rumput kering, jerami dan pakan campuran', correct: true },
        { id: 'c', text: 'Silase, rumput kering dan pakan campuran', correct: false }
      ],
      points: 1,
      explanation: 'F1 membutuhkan kombinasi lengkap silase, rumput kering, jerami, dan konsentrat.'
    },
    {
      id: 35,
      question: 'Pedet tidak mudah sakit, sehingga dibiarkan saja dengan diberi pakan terus menerus.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: false },
        { id: 'b', text: 'Salah', correct: true }
      ],
      points: 1,
      explanation: 'Salah. Pedet sangat rentan terhadap penyakit dan membutuhkan perhatian khusus.'
    },

    // SOAL 36-45: Perilaku dan Kandang
    {
      id: 36,
      question: 'Sapi perah adalah binatang yang memiliki kewaspadaan yang tinggi, dan syarafnya juga tajam, sehingga penting bagi manusia untuk melakukan kontak dengan sikap yang halus.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Salah', correct: false },
        { id: 'b', text: 'Benar', correct: true }
      ],
      points: 1,
      explanation: 'Benar. Sapi mudah stress dengan perlakuan kasar atau suara keras.'
    },
    {
      id: 37,
      question: 'Sapi perah dapat lebih suka memakan pakan konsentrat daripada pakan kasar, hal ini disebut dengan "MAKAN PILIH".',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Salah', correct: false },
        { id: 'b', text: 'Benar', correct: true }
      ],
      points: 1,
      explanation: 'Benar. Sapi cenderung memilih pakan konsentrat yang lebih enak, tapi keseimbangan dengan pakan kasar tetap penting.'
    },
    {
      id: 38,
      question: 'Cara pemeliharaan sapi dikurung ada berapa metode? Sebutkan.',
      type: 'single',
      options: [
        { id: 'a', text: 'Ada 3 (kandang tambat, free barn, dan free stall)', correct: true },
        { id: 'b', text: 'Ada 2 (kandang tambat dan kandang free stall)', correct: false }
      ],
      points: 1,
      explanation: 'Ada 3 metode: Tie stall (tambat), Free barn, dan Free stall.'
    },
    {
      id: 39,
      question: 'Apa yang dimaksud dengan kandang tambat?',
      type: 'single',
      options: [
        { id: 'a', text: 'Kandang tambat adalah metode memelihara sapi dengan mengikat sapi perah seekor-seekor pada tiang dengan mempergunakan stanchion, tali, atau rantai', correct: true },
        { id: 'b', text: 'Kandang tambat adalah metode memelihara sapi dengan melepas sapi perah di alam bebas', correct: false }
      ],
      points: 1,
      explanation: 'Tie stall adalah sistem di mana sapi diikat di tempatnya masing-masing.'
    },
    {
      id: 40,
      question: 'Apa yang dimaksud kandang tipe Free barn?',
      type: 'single',
      options: [
        { id: 'a', text: 'Free barn adalah metode yang membiarkan sapi perah bergerak bebas tanpa ditambat, di dalam pagar yang beratap di area luas', correct: true },
        { id: 'b', text: 'Free barn adalah metode memelihara sapi dengan mengikat sapi perah seekor-seekor pada tiang dengan mempergunakan stanchion, tali, atau rantai', correct: false }
      ],
      points: 1,
      explanation: 'Free barn memberi kebebasan sapi bergerak dalam area tertutup tanpa pembatas individual.'
    },
    {
      id: 41,
      question: 'Gambar di samping adalah model kandang apa?',
      type: 'single',
      options: [
        { id: 'a', text: 'Kandang free stall', correct: false },
        { id: 'b', text: 'Kandang free barn', correct: true }
      ],
      points: 1,
      explanation: 'Free barn terlihat dari sapi yang bebas bergerak tanpa sekat individual.'
    },
    {
      id: 42,
      question: 'Sapi perah memiliki 4 perut/lambung. Lambung terbesar adalah lambung pertama, disebut dengan apa?',
      type: 'single',
      options: [
        { id: 'a', text: 'Rumen', correct: true },
        { id: 'b', text: 'Ramen', correct: false }
      ],
      points: 1,
      explanation: 'Rumen (第一胃/ルーメン) adalah lambung terbesar sapi yang berfungsi untuk fermentasi pakan.'
    },
    {
      id: 43,
      question: 'Gambar di samping adalah tipe kandang',
      type: 'single',
      options: [
        { id: 'a', text: 'Free barn', correct: false },
        { id: 'b', text: 'Free stall', correct: true }
      ],
      points: 2,
      explanation: 'Free stall memiliki sekat individual untuk istirahat sapi, tapi bebas bergerak di area makan.'
    },
    {
      id: 44,
      question: 'Gambar di samping adalah?',
      type: 'single',
      options: [
        { id: 'a', text: 'Penyedot debu', correct: false },
        { id: 'b', text: 'Robot pemerah susu', correct: true }
      ],
      points: 1,
      explanation: 'Robot milking adalah sistem otomatis untuk memerah susu tanpa tenaga manusia.'
    },
    {
      id: 45,
      question: 'Apa yang dimaksud dengan silase?',
      type: 'single',
      options: [
        { id: 'a', text: 'Silase adalah pakan ternak rumput, atau gabah atau jagung (campuran batang, daun, dan butirannya) yang dipotong hancur yang disimpan tertutup dengan kondisi yang vakum (tanpa oksigen)', correct: true },
        { id: 'b', text: 'Silase adalah pakan ternak jagung, ampas kedelai, ampas hijauan, dedak, byproduct manufacture food (ampas tahu, ampas BSG / Brewery Spent Grain), dan sebagainya yang difermentasi', correct: false }
      ],
      points: 1,
      explanation: 'Silase adalah pakan yang difermentasi dalam kondisi anaerob (tanpa oksigen) untuk pengawetan.'
    },

    // SOAL 46-55: Pakan dan Silase
    {
      id: 46,
      question: 'Yang sering dipergunakan sebagai pakan kasar, adalah silase rumput, silase jagung, silase sorgum, rumput kering, pakan kasar fermentasi beras (rice whole crop silage) atau jerami, dan sebagainya.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 1,
      explanation: 'Benar. Ini adalah jenis-jenis pakan kasar yang umum digunakan.'
    },
    {
      id: 47,
      question: 'Apa yang dimaksud pakan campuran?',
      type: 'single',
      options: [
        { id: 'a', text: 'Pakan campuran adalah pakan ternak yang diproduksi dengan mencampurkan berbagai material pakan ternak dari sisa-sisa pakan yang telah diberikan ke ternak, kemudian dikumpulkan dan difermentasi untuk menghemat biaya pakan', correct: false },
        { id: 'b', text: 'Pakan campuran adalah pakan ternak yang diproduksi dengan mencampurkan berbagai material pakan ternak di pabrik, namun sereal yang banyak dipakai adalah jagung, dan oil cake banyak dipakai adalah ampas kedelai', correct: true }
      ],
      points: 1,
      explanation: 'Pakan campuran (konsentrat) adalah formulasi pakan yang dibuat di pabrik pakan.'
    },
    {
      id: 48,
      question: 'Gambar di samping adalah jenis pakan ternak apa?',
      type: 'single',
      options: [
        { id: 'a', text: 'Konsentrat', correct: true },
        { id: 'b', text: 'Silase', correct: false }
      ],
      points: 1,
      explanation: 'Gambar menunjukkan pakan konsentrat berbentuk pelet atau butiran.'
    },
    {
      id: 49,
      question: 'Untuk membuat silase yang baik, maka penting memotong material halus dan mengompresikannya dengan cukup.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 1,
      explanation: 'Benar. Pemotongan halus dan kompresi yang baik penting untuk fermentasi anaerob yang optimal.'
    },
    {
      id: 50,
      question: 'Gambar di atas pengerjaan silase rumput sistem apa?',
      type: 'single',
      options: [
        { id: 'a', text: 'Stack Silo', correct: false },
        { id: 'b', text: 'Role Bale', correct: true }
      ],
      points: 1,
      explanation: 'Roll bale adalah sistem silase berbentuk gulungan yang dibungkus plastik.'
    },
    {
      id: 51,
      question: 'Apa yang dimaksud "MASTITIS"?',
      type: 'single',
      options: [
        { id: 'a', text: 'Mastitis adalah penyakit yang terjadi karena berkembang biaknya bakteri patogen di dalam ambing sapi perah', correct: true },
        { id: 'b', text: 'Mastitis adalah penyakit yang terjadi karena bakteri patogen berkembang biak di dalam lambung sapi perah', correct: false }
      ],
      points: 1,
      explanation: 'Mastitis (乳房炎) adalah peradangan ambing akibat infeksi bakteri, penyakit paling umum pada sapi perah.'
    },
    {
      id: 52,
      question: 'Gambar di samping adalah?',
      type: 'single',
      options: [
        { id: 'a', text: 'Tangki pakan campuran', correct: false },
        { id: 'b', text: 'Bunker silo', correct: true }
      ],
      points: 1,
      explanation: 'Bunker silo adalah fasilitas penyimpanan silase dalam jumlah besar berbentuk bunker.'
    },
    {
      id: 53,
      question: 'Kotoran dan urin sapi perah dibedakan menjadi 3 materi apa saja?',
      type: 'single',
      options: [
        { id: 'a', text: 'Materi padat, slurry, dan materi cair', correct: true },
        { id: 'b', text: 'Materi padat, slurry, dan materi gas', correct: false }
      ],
      points: 1,
      explanation: 'Limbah peternakan dibagi: solid (padat), slurry (semi-cair), dan liquid (cair).'
    },
    {
      id: 54,
      question: 'Yang dimaksud materi cair, itu bagaimana? Jelaskan.',
      type: 'single',
      options: [
        { id: 'a', text: 'Materi cair adalah urin yang telah dicampur dengan kotoran', correct: false },
        { id: 'b', text: 'Materi cair adalah urin yang telah dipisahkan dari kotoran', correct: true }
      ],
      points: 1,
      explanation: 'Materi cair (liquid) adalah urin yang sudah dipisahkan dari kotoran padat.'
    },
    {
      id: 55,
      question: 'Materi padat adalah benda yang urin sudah dipisahkan, merupakan campuran kotoran dengan alas kandang sapi, kemudian dapat dijadikan kompos.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 1,
      explanation: 'Benar. Materi padat (solid) adalah kotoran yang sudah terpisah dari urin dan bisa dikomposkan.'
    },

    // SOAL 56-65: Reproduksi dan Pemerahan
    {
      id: 56,
      question: 'Gambar di samping adalah:',
      type: 'single',
      options: [
        { id: 'a', text: 'Inseminasi Alami', correct: false },
        { id: 'b', text: 'Inseminasi Buatan', correct: true }
      ],
      points: 1,
      explanation: 'Gambar menunjukkan proses AI (Artificial Insemination / 人工授精).'
    },
    {
      id: 57,
      question: 'Berapa kg bobot pedet saat dilahirkan oleh induk sapi pedaging?',
      type: 'single',
      options: [
        { id: 'a', text: 'Sekitar 30 kg', correct: true },
        { id: 'b', text: 'Sekitar 70 kg', correct: false }
      ],
      points: 1,
      explanation: 'Pedet sapi pedaging lahir dengan bobot sekitar 30-40 kg.'
    },
    {
      id: 58,
      question: 'Saat membantu kelahiran, harus hati-hati agar tidak terjadi luka saluran lahir atau infeksi bakteri pada induk sapi.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 2,
      explanation: 'Benar. Kebersihan dan kehati-hatian sangat penting saat membantu proses kelahiran.'
    },
    {
      id: 59,
      question: 'Induk sapi akan menjilati pedet kemudian memindahkannya ke alas kandang yang kering adalah penting.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 1,
      explanation: 'Benar. Menjilati pedet membantu stimulasi pernapasan dan bonding ibu-anak.'
    },
    {
      id: 60,
      question: 'Kastrasi pedet jantan dilakukan setidaknya berapa bulan setelah dilahirkan?',
      type: 'single',
      options: [
        { id: 'a', text: '4-5 bulan', correct: true },
        { id: 'b', text: '7-8 bulan', correct: false }
      ],
      points: 1,
      explanation: 'Kastrasi biasanya dilakukan pada usia 4-6 bulan.'
    },
    {
      id: 61,
      question: 'Apa tujuan utama potong tanduk pada sapi pedaging?',
      type: 'single',
      options: [
        { id: 'a', text: 'Karena berbahaya kepada pengelola, dan kalau tidak dipotong sulit masuk kandang', correct: false },
        { id: 'b', text: 'Karena berbahaya pada pengelola, dan meningkatkan risiko luka akibat saling menanduk', correct: true }
      ],
      points: 1,
      explanation: 'Dehorning untuk keselamatan pekerja dan mencegah sapi saling melukai.'
    },
    {
      id: 62,
      question: 'Apa tujuan utama dilakukan KASTRASI pada pedet setelah umur ≥3 bulan?',
      type: 'single',
      options: [
        { id: 'a', text: 'Mengurangi persaingan antar sapi dan memperbaiki mutu daging', correct: true },
        { id: 'b', text: 'Mengurangi persaingan dan terhindar sapi gila', correct: false }
      ],
      points: 2,
      explanation: 'Kastrasi membuat sapi lebih tenang dan meningkatkan kualitas daging.'
    },
    {
      id: 63,
      question: 'Penggemukan sapi blasteran dimulai sejak umur 7 bulan dengan bobot ±250 kg, dan dikirim umur 25 bulan dengan bobot ±730 kg.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Salah', correct: false },
        { id: 'b', text: 'Benar', correct: true }
      ],
      points: 2,
      explanation: 'Benar. F1 biasanya digemukkan selama 18-20 bulan hingga mencapai bobot sekitar 730 kg.'
    },
    {
      id: 64,
      question: 'Inspeksi & sterilisasi alat pemerahan susu... pernyataan di atas adalah bagian dari prinsip pemerahan susu.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 2,
      explanation: 'Benar. Sanitasi peralatan adalah bagian penting dari proses pemerahan.'
    },
    {
      id: 65,
      question: 'Apa tujuan pra pemerahan?',
      type: 'single',
      options: [
        { id: 'a', text: 'Menemukan zat padat dalam susu, membuang perah susu awal, menghilangkan bakteri, membuang sisa dipping solution', correct: true },
        { id: 'b', text: 'Agar sapi terlihat bersih', correct: false }
      ],
      points: 2,
      explanation: 'Pre-milking bertujuan membersihkan ambing, stimulasi let-down, dan cek mastitis.'
    },

    // SOAL 66-73: Proses Pemerahan dan Kesehatan
    {
      id: 66,
      question: 'Gambar di samping adalah:',
      type: 'single',
      options: [
        { id: 'a', text: 'Pembersihan ambing', correct: false },
        { id: 'b', text: 'Pra pemerahan', correct: true }
      ],
      points: 2,
      explanation: 'Gambar menunjukkan proses fore-stripping (pra pemerahan) untuk cek kualitas susu.'
    },
    {
      id: 67,
      question: 'Apa tujuan dipping?',
      type: 'single',
      options: [
        { id: 'a', text: 'Membunuh kuman pada ambing', correct: true },
        { id: 'b', text: 'Membunuh kuman pada strip cup', correct: false }
      ],
      points: 2,
      explanation: 'Dipping (teat dipping) untuk disinfeksi puting sebelum dan sesudah pemerahan.'
    },
    {
      id: 68,
      question: 'Apa yang dimaksud dipping?',
      type: 'single',
      options: [
        { id: 'a', text: 'Mencelupkan ke cairan kimia', correct: true },
        { id: 'b', text: 'Mencelupkan ke air', correct: false }
      ],
      points: 2,
      explanation: 'Dipping adalah mencelupkan puting ke larutan disinfektan (iodine atau chlorhexidine).'
    },
    {
      id: 69,
      question: 'Gambar di samping adalah:',
      type: 'single',
      options: [
        { id: 'a', text: 'Strip Cup', correct: true },
        { id: 'b', text: 'Dipping Solution', correct: false }
      ],
      points: 2,
      explanation: 'Strip cup digunakan untuk mengecek kualitas susu awal (deteksi mastitis).'
    },
    {
      id: 70,
      question: 'Gambar adalah luka sekitar ujung ambing akibat overmilking.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 2,
      explanation: 'Benar. Overmilking dapat menyebabkan luka pada puting dan meningkatkan risiko mastitis.'
    },
    {
      id: 71,
      question: 'Gambar di samping adalah:',
      type: 'single',
      options: [
        { id: 'a', text: 'Bulk Cooler', correct: true },
        { id: 'b', text: 'Teat Cup', correct: false }
      ],
      points: 2,
      explanation: 'Bulk cooler (bulk tank) adalah tangki pendingin untuk menyimpan susu segar.'
    },
    {
      id: 72,
      question: 'Ciri-ciri penyakit pencernaan, demam, gigi pada sapi pedaging: Tidak datang mendekat ke wadah pakan, Ada sisa makan, Banyak menyisakan makan, Memisahkan diri dari kelompok.',
      type: 'true-false',
      options: [
        { id: 'a', text: 'Benar', correct: true },
        { id: 'b', text: 'Salah', correct: false }
      ],
      points: 2,
      explanation: 'Benar. Ini adalah tanda-tanda umum sapi yang sakit.'
    },
    {
      id: 73,
      question: 'Bagaimana mengetahui sapi sedang diare?',
      type: 'single',
      options: [
        { id: 'a', text: 'Bulu ekor botak rontok, kotoran berwarna kuning-putih/coklat gelap menempel di pangkal ekor & seluruh ekor', correct: true },
        { id: 'b', text: 'Kotoran hitam', correct: false }
      ],
      points: 2,
      explanation: 'Tanda diare: ekor kotor, kotoran encer menempel, dan perubahan warna kotoran.'
    }
  ]
};

// Export untuk digunakan di file lain
if (typeof module !== 'undefined' && module.exports) {
  module.exports = quizSapiPerah;
}
