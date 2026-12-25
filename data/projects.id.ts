import type { ProjectTranslation } from "./projects";

export const projectTranslations: Record<string, ProjectTranslation> = {
  "business-website": {
    title: "Website Bisnis",
    category: "Website Bisnis",
    summary:
      "Situs yang jelas dan kredibel untuk konsultan strategi — apa yang dilakukan firma, bagaimana cara kerjanya, dan jalur langsung untuk memulai percakapan.",
    description:
      "Situs bisnis empat halaman untuk firma konsultan fiktif, dibangun di sekitar satu keputusan: memesan konsultasi pertama.",
    duration: "5 minggu",
    projectType: "Website bisnis",
    industry: "Konsultan & penasihat",
    role: "Strategi, desain & pengembangan",
    overview:
      "Marlow & Co. adalah firma konsultan strategi fiktif yang digunakan sebagai merek demo untuk proyek contoh ini. Firma ini memberi nasihat kepada para pendiri dan tim kepemimpinan, dan situsnya harus menjalankan satu tugas dengan baik: membantu pengunjung memutuskan bahwa percakapan layak dilakukan. Pembangunan mencakup halaman utama, ringkasan layanan, pendekatan firma, dan halaman kontak.",
    problem:
      "Situs sebelumnya berbicara dalam janji-janji besar. Pengunjung tidak bisa tahu masalah apa yang dipecahkan firma, siapa yang benar-benar akan mengerjakan pekerjaan, atau apa yang terjadi setelah mengirim pertanyaan. Setiap halaman diakhiri dengan tombol “Hubungi kami” yang sama dan generik tanpa gambaran tentang langkah berikutnya.",
    goals: [
      "Menjelaskan layanan di layar pertama, dengan bahasa yang sederhana.",
      "Memberi setiap layanan inti deskripsi dan hasil yang jelas.",
      "Membuat jalur pertanyaan jelas di ponsel.",
      "Menetapkan ekspektasi tentang apa yang terjadi setelah seseorang menghubungi.",
    ],
    strategy:
      "Sebelum pekerjaan tata letak apa pun, kami memetakan keputusan yang diambil seorang pendiri saat memilih penasihat: “Apakah mereka memahami masalah saya?”, “Pernahkah mereka melakukan ini sebelumnya?”, “Bagaimana rasanya bekerja dengan mereka?” Sitemap mengikuti urutan itu — Layanan, Pendekatan, Tentang — dan menjaga setiap halaman berjarak satu klik dari formulir kontak. Dua halaman dari draf pertama dihapus karena mengulang apa yang sudah dikatakan halaman utama.",
    designDirection:
      "Arah desainnya editorial dan terkendali: judul sans-serif besar dan percaya diri, serif miring yang dipakai hemat untuk penekanan, dan satu aksen biru yang disediakan untuk ajakan bertindak. Satu foto ruang kerja asli menjadi jangkar di bagian hero. Ruang yang lapang dan garis rambut tipis menjaga struktur, sehingga halaman terasa dipikirkan tanpa menjadi dekoratif.",
    development:
      "Dibangun dengan Next.js App Router, TypeScript, dan Tailwind CSS, dengan konten disimpan di file data bertipe sehingga perubahan teks tidak pernah menyentuh kode tata letak. Formulir kontak divalidasi di klien dan server serta mengirim ke endpoint sungguhan. Metadata, gambar Open Graph, sitemap, dan data terstruktur diperlakukan sebagai bagian dari pembangunan, bukan tambahan belakangan. Motion dibatasi untuk animasi masuk dan urutan hero yang singkat.",
    solution:
      "Situs akhirnya terdiri dari empat halaman — Beranda, Layanan, Pendekatan, dan Kontak — dengan formulir pertanyaan bersama, pernyataan ketersediaan yang jelas, dan ekspektasi waktu respons di setiap ajakan bertindak. Gerakannya halus, dan seluruh situs dapat digunakan dengan keyboard dan pembaca layar.",
    deliverables: [
      "Situs pemasaran empat halaman",
      "Komponen bagian yang dapat digunakan ulang",
      "Formulir kontak dengan validasi server",
      "Metadata per halaman, Open Graph, sitemap",
      "Catatan serah terima dan panduan penggunaan",
    ],
    results: null,
  },
  "product-landing": {
    title: "Landing Page Produk",
    category: "Landing Page",
    summary:
      "Situs peluncuran satu halaman untuk aplikasi keuangan pribadi: satu janji, satu tindakan, dan daftar tunggu yang terasa aman untuk diikuti.",
    description:
      "Halaman landing yang fokus untuk aplikasi keuangan fiktif, dirancang untuk mengubah pengunjung pertama kali menjadi pendaftar akses awal.",
    duration: "3 minggu",
    projectType: "Landing page",
    industry: "Aplikasi keuangan pribadi",
    role: "Desain & pengembangan",
    overview:
      "Pockit adalah aplikasi keuangan pribadi fiktif yang digunakan sebagai merek demo untuk halaman landing contoh ini. Tujuannya adalah satu halaman yang memperkenalkan produk, menunjukkan tampilannya, dan mengumpulkan pendaftaran akses awal — tanpa menu navigasi yang membuat pengunjung tersesat.",
    problem:
      "Draf pertama mencoba menyampaikan semuanya: anggaran, target, keamanan, peta jalan, dan tim. Fitur mengalir selama beberapa layar sebelum pengunjung bisa tahu apa itu Pockit sebenarnya, dan formulir pendaftaran terkubur di bawah lipatan layar.",
    goals: [
      "Menyatakan janji dalam satu baris yang bisa diulang orang asing.",
      "Menunjukkan produk dengan pratinjau antarmuka yang jelas dan jujur.",
      "Menjadikan formulir daftar tunggu sebagai satu-satunya tindakan utama.",
      "Menjaga halaman tetap cepat dan mudah dibaca tanpa animasi.",
    ],
    strategy:
      "Kami memangkas halaman menjadi urutan sebuah keputusan: pahami, percaya, bergabung. Bagian hero membawa janji dan formulir; panel produk menjawab “seperti apa tampilannya?”; tiga poin bukti singkat menggantikan daftar fitur yang panjang. Setiap tautan sekunder dihapus, dan formulir muncul dua kali — sekali di atas dan sekali di akhir.",
    designDirection:
      "Kertas hangat, huruf tinta hitam, dan kanvas mint lembut di belakang produk agar layar aplikasi menonjol. Sans-serif yang membulat dan ramah menjadi judul halaman, sementara serif miring menambah kehangatan pada frasa utama. Dua mockup ponsel yang bertumpuk dan sedikit detail UI mengambang melakukan tugas penjelasan.",
    development:
      "Dibangun sebagai halaman Next.js yang dirender statis dengan React dan Tailwind CSS. Formulir daftar tunggu memvalidasi alamat email di klien dan mengonfirmasi di tempat. Animasi berjalan dengan Motion dan menghormati preferensi gerakan berkurang. Halaman diuji terhadap target Core Web Vitals di viewport ponsel kelas menengah, dan gambar diukur serta dimuat secara lazy di bawah lipatan layar.",
    solution:
      "Satu halaman, lima bagian, satu tindakan: pahami janjinya, lihat produknya, ikut daftar tunggu. Halaman dimuat tanpa animasi hero yang berat framework, terbaca sebagai dokumen biasa jika JavaScript tidak tersedia, dan menjaga formulir pendaftaran tetap terlihat di setiap breakpoint.",
    deliverables: [
      "Situs pemasaran satu halaman",
      "Dua mockup antarmuka ponsel",
      "Formulir daftar tunggu dengan validasi",
      "Kartu Open Graph dan metadata",
      "Penyempurnaan performa gambar dan font",
    ],
    results: null,
  },
  "online-store": {
    title: "Toko Online",
    category: "E-Commerce",
    summary:
      "Etalase yang tenang untuk studio keramik skala kecil — katalog yang mudah ditelusuri dan proses pembayaran yang tidak mengganggu.",
    description:
      "Konsep e-commerce untuk studio perabot rumah fiktif, mencakup halaman toko, halaman produk, keranjang, dan serah terima pembayaran.",
    duration: "7 minggu",
    projectType: "E-commerce",
    industry: "Perabot rumah & keramik",
    role: "Desain & pengembangan",
    overview:
      "Tanah & Clay adalah studio gerabah fiktif yang digunakan sebagai merek demo untuk toko contoh ini. Toko ini perlu menampilkan koleksi kecil benda buatan tangan yang berganti-ganti dengan kehati-hatian yang sama seperti saat dibuat — sekaligus memungkinkan pembeli melihat harga, memeriksa dimensi, dan membayar tanpa hambatan.",
    problem:
      "Toko studio sebelumnya adalah template yang halaman produknya berhenti di foto dan judul. Pembeli terus bertanya tentang ukuran, glasir, dan perawatan melalui pesan langsung, dan proses pembayaran terlihat seperti situs yang berbeda dari yang sedang mereka jelajahi.",
    goals: [
      "Membuat koleksi mudah dipindai tanpa tur berpemandu.",
      "Menjawab pertanyaan praktis di halaman produk.",
      "Menjaga jalur ke pembayaran tetap singkat dan terlihat dapat dipercaya.",
      "Membuat toko terasa bagian dari merek studio.",
    ],
    strategy:
      "Keputusan pertama bersifat editorial: katalog yang lebih kecil dan ditampilkan dengan baik lebih baik daripada katalog besar dengan halaman yang belum selesai. Produk diorganisir dalam tiga koleksi dengan pola kartu yang sama. Setiap halaman produk mengutamakan fotografi, lalu bahan, dimensi, dan detail perawatan yang selama ini ditanyakan pembeli lewat pesan.",
    designDirection:
      "Huruf display serif, kertas hangat, dan fotografi yang membiarkan keramik membawa warna. Antarmukanya tetap tenang: harga dan tindakan tambah ke keranjang tetap mudah ditemukan setelah menggulir, dan aksen mint hanya muncul di tempat keputusan sedang dikonfirmasi.",
    development:
      "Etalase dibangun dengan Next.js dan TypeScript, dengan katalog produk bertipe sebagai satu-satunya sumber kebenaran. Status keranjang dikelola di sisi klien dan diserahkan ke penyedia pembayaran yang disebut dalam lingkup. Gambar produk disajikan dalam ukuran responsif, dan template produk dirender lebih dulu untuk setiap item. Route handler sisi server menjaga perhitungan total tetap di luar tangan browser.",
    solution:
      "Jalur belanja yang lengkap: beranda, koleksi, halaman produk, keranjang geser, dan serah terima ke pembayaran terkelola. Konten produk dapat diedit dalam satu file data, dan panduan serah terima singkat menunjukkan cara studio menambahkan karya baru.",
    deliverables: [
      "Etalase, koleksi, dan halaman produk",
      "Keranjang geser dengan kontrol jumlah",
      "Serah terima ke pembayaran terkelola",
      "Gambar produk responsif",
      "Panduan konten dan serah terima",
    ],
    results: null,
  },
  "company-profile": {
    title: "Profil Perusahaan",
    category: "Website Perusahaan",
    summary:
      "Situs korporat untuk praktik arsitektur dan teknik — satu suara di seluruh proyek, keahlian, karier, dan studio.",
    description:
      "Situs web korporat untuk berbagai audiens milik praktik arsitektur fiktif, dibangun dengan template yang dapat digunakan ulang dan hierarki halaman yang jelas.",
    duration: "6 minggu",
    projectType: "Website korporat",
    industry: "Arsitektur & teknik",
    role: "Desain & pengembangan",
    overview:
      "Aksara adalah praktik arsitektur dan teknik fiktif yang digunakan sebagai merek demo untuk proyek contoh ini. Situsnya melayani tiga pembaca sekaligus: calon klien, mitra atau pemasok, dan seseorang yang mempertimbangkan karier. Pembangunan mencakup halaman utama, proyek, keahlian, studio, dan karier.",
    problem:
      "Bertahun-tahun penambahan membuat setiap departemen memiliki halamannya sendiri tanpa gagasan bersama tentang apa perusahaan ini. Proyek terdaftar tanpa konteks, halaman keahlian terbaca seperti brosur kemampuan, dan bagian karier terakhir diperbarui dengan merek yang berbeda.",
    goals: [
      "Memberi pengunjung baru gambaran yang jelas tentang praktik dalam satu layar.",
      "Membuat jalur terpisah untuk klien, mitra, dan kandidat.",
      "Menyajikan proyek dengan konteks — ringkasan, pendekatan, hasil.",
      "Menggunakan template agar halaman baru tidak membutuhkan tata letak baru.",
    ],
    strategy:
      "Sitemap diedit dalam dokumen bersama sebelum file desain apa pun dibuka. Kami mengelompokkan semuanya di bawah empat jalur — Proyek, Keahlian, Studio, Karier — dan menulis navigasi di sekitarnya. Situs korporat biasanya gagal pada kerangka, bukan pada warna, jadi langkah ini memakan waktu lebih lama daripada desain visual.",
    designDirection:
      "Grid editorial dengan fotografi lebar, satu sans-serif tebal, dan blok mint lembut yang menandai konten unggulan. Garis rambut tipis dan disiplin bernomor memberi irama pada halaman panjang, dan aksen biru hanya muncul pada tautan dan status aktif.",
    development:
      "Next.js dan TypeScript dengan satu template per jenis halaman: indeks proyek, detail proyek, detail keahlian, dan halaman editorial berbagi komponen, jadi halaman layanan baru adalah pekerjaan konten, bukan tata letak. Metadata dan judul dihasilkan dari data yang sama. Ukuran gambar dan pemuatan font disetel untuk menjaga halaman panjang yang didominasi foto tetap cepat.",
    solution:
      "Lima keluarga template, file data proyek bersama, dan navigasi yang memberi setiap audiens jalur yang jelas. Praktik ini dapat menambahkan proyek baru dengan mengedit satu entri. Tidak ada klaim tentang jumlah karyawan, pendapatan, atau logo klien yang muncul di mana pun klaim itu tidak dapat didukung.",
    deliverables: [
      "Beranda dan empat indeks bagian inti",
      "Template detail proyek dan keahlian",
      "Halaman daftar dan detail karier",
      "Sistem navigasi dan footer bersama",
      "Panduan pengeditan konten",
    ],
    results: null,
  },
  "studio-portfolio": {
    title: "Website Portofolio",
    category: "Website Portofolio",
    summary:
      "Portofolio editorial untuk fotografer dan direktur seni — beberapa proyek, ditampilkan dalam skala penuh dan dijelaskan dengan baik.",
    description:
      "Konsep portofolio pribadi untuk fotografer fiktif, dibangun di sekitar grid kolase asimetris dan cerita proyek berformat panjang.",
    duration: "4 minggu",
    projectType: "Website portofolio",
    industry: "Fotografi & arahan seni",
    role: "Desain & pengembangan",
    overview:
      "Mira Sutedja adalah direktur seni dan fotografer fiktif yang digunakan sebagai merek demo untuk portofolio contoh ini. Situs ini menampilkan sekumpulan kecil proyek pilihan dari editorial, perhotelan, dan kampanye merek, masing-masing dengan cerita di balik gambar.",
    problem:
      "Portofolio aslinya menampilkan setiap gambar dalam grid yang identik. Karya yang kuat terlihat bisa tertukar, konteks proyek hilang, dan tidak ada langkah berikutnya yang jelas bagi editor yang berpotensi memberi penugasan atau merek.",
    goals: [
      "Mengutamakan karya daripada slogan.",
      "Membiarkan setiap proyek dibaca pada dua kedalaman — sekilas dan sebagai studi kasus.",
      "Membuat jalur ke pertanyaan penugasan menjadi jelas.",
      "Menjaga gerakan cukup tenang agar fotografi tetap di depan.",
    ],
    strategy:
      "Kami memilih lebih sedikit proyek dan menulis kerangka studi kasus sebelum merancang grid: ringkasan, pendekatan, dan refleksi singkat, masing-masing dipasangkan dengan tiga atau empat gambar. Halaman utama menjadi kolase yang sengaja memvariasikan skala dan posisi gambar, sehingga tidak ada dua entri proyek yang terasa sama.",
    designDirection:
      "Kanvas putih gading yang hangat, huruf display Instrument Serif yang cukup besar untuk menjadi bagian dari komposisi, dan potongan asimetris yang memecah grid tanpa menghilangkannya. Segel biru yang diputar dan tanda bintang menambah kepribadian; sisanya terkendali.",
    development:
      "Next.js dengan React, Tailwind CSS, dan GSAP untuk animasi yang terhubung dengan guliran. Gambar menggunakan ukuran responsif dan dimuat secara lazy di bawah lipatan layar. Studi kasus dihasilkan dari file proyek bertipe, dan setiap gambar memiliki keterangan dan teks alt. Tekstur butiran halus berada di belakang konten tanpa memengaruhi keterbacaan.",
    solution:
      "Halaman utama berbasis kolase, indeks proyek yang dapat difilter, dan cerita proyek pilihan. Situs ini sepenuhnya digerakkan konten: menambahkan proyek berarti menambahkan satu entri dan satu folder gambar.",
    deliverables: [
      "Halaman utama kolase",
      "Indeks karya pilihan",
      "Template cerita proyek dengan keterangan gambar",
      "Sistem animasi gulir dan transisi halaman",
      "Pengaturan optimasi gambar",
    ],
    results: null,
  },
  "client-portal": {
    title: "Portal Klien",
    category: "Aplikasi Web Kustom",
    summary:
      "Ruang kerja yang perlu masuk untuk studio kreatif — proyek, tugas, file, dan faktur dalam satu dasbor yang tenang.",
    description:
      "Konsep aplikasi web kustom untuk studio fiktif, menggantikan spreadsheet dan kotak masuk yang berserakan dengan satu ruang kerja klien bersama.",
    duration: "8 minggu",
    projectType: "Aplikasi web kustom",
    industry: "Operasional studio kreatif",
    role: "Desain produk & pengembangan",
    overview:
      "Atlas adalah ruang kerja klien fiktif yang digunakan sebagai merek demo untuk aplikasi contoh ini. Aplikasi ini memberi manajer studio dan klien mereka satu tempat untuk melihat status proyek, meninjau pekerjaan, melacak jam, dan menyimpan faktur bersama.",
    problem:
      "Studio menjalankan setiap pekerjaan melalui spreadsheet, rangkaian email, dan folder berbagi file. Pembaruan status ditulis tiga kali, klien menanyakan kemajuan lewat pesan, dan tidak ada yang bisa mengatakan pada hari Senin tertentu proyek mana yang menunggu tinjauan.",
    goals: [
      "Menyatukan status, file, dan umpan balik setiap proyek di satu tempat.",
      "Membuat status yang dapat dipercaya — draf, ditinjau, disetujui, selesai.",
      "Merancang antarmuka yang masih masuk akal di minggu kedua, bukan hanya saat demo.",
      "Membatasi akses hanya untuk orang yang seharusnya memilikinya.",
    ],
    strategy:
      "Kami memetakan ritme mingguan bersama orang yang benar-benar menjalankan pekerjaan itu — manajer studio — sebelum merancang satu layar pun. Dasbor menjawab tiga pertanyaan saat dibuka: apa yang aktif, apa yang menunggu saya, dan apa yang akan datang. Fitur yang tidak berada di jalur itu dicatat dan ditinggalkan untuk nanti.",
    designDirection:
      "Antarmuka kerja, bukan halaman kampanye: padat di tempat pekerjaan padat, tenang di tempat lain. Kanvas abu-abu muda, kartu putih, dan hierarki tipografi yang jelas menjaga daftar panjang tetap mudah dibaca. Mint menandai status sehat, biru menandai item yang perlu perhatian.",
    development:
      "Next.js App Router dengan TypeScript dan lapisan data bertipe. Autentikasi dan pemeriksaan akses per ruang kerja berjalan di server; formulir menjelaskan dengan tepat apa yang gagal. Dasbor, tabel proyek, dan tampilan aktivitas berbagi sekumpulan kecil primitif, dan status kosong serta galat dirancang sebelum peluncuran — bukan sesudahnya.",
    solution:
      "Dasbor dengan proyek aktif, antrean tinjauan, jam terlacak, dan faktur terbaru; halaman proyek dengan milestone, file, dan komentar; serta tampilan berbasis peran untuk staf studio dan klien. Data contoh disertakan dengan template agar antarmuka dapat dijelajahi sebelum menghubungkan basis data.",
    deliverables: [
      "Dasbor dan tampilan proyek yang terautentikasi",
      "Akses berbasis peran untuk staf dan klien",
      "Status proyek, milestone, dan alur tinjauan",
      "Ringkasan faktur dan jam",
      "Pustaka komponen dan dokumentasi serah terima",
    ],
    results: null,
  },
};
