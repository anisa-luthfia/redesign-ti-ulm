import Walet from "../assets/burung-walet.jpg"
import Phd from "../assets/berita-ucapan-pak-alkaff.jpg"
import BanjirAI from "../assets/banjir-ai.jpg"
import Workshop from "../assets/workshop.jpg"
import PKM from "../assets/inovasi.jpg"
import Administrasi from "../assets/administrasi.jpg"
import PrototypeWalet from "../assets/prototype-walet.jpg"
import GrafikWalet1 from "../assets/grafik-walet-1.jpg"
import BanjirDetail from "../assets/banjir-detail.jpg"
import BanjirAplikasi from "../assets/banjir-aplikasi.jpg"
import WorkshopDetail from "../assets/workshop-detail.jpg"

export const beritaData = [
  {
    id: "teknologi-iot-rumah-walet",
    title:
      "Dorong Produktivitas ‘Emas Putih’, Tim Dosen TI ULM Implementasikan Teknologi IoT untuk Rumah Burung Walet di Kapuas",
    category: "penelitian",
    date: "01 Jan 2026",
    uploadDate: "2026-01-01",
    author: "Administrator",
    views: 10,
    popular: 99,
    image: Walet,
    excerpt:
      "Program Studi Teknologi Informasi (TI) Universitas Lambung Mangkurat (ULM) kembali menunjukkan komitmennya dalam memberikan solusi nyata bagi masyarakat melalui kegiatan Pengabdian kepada Masyarakat.",
    content: [
      {
        type: "paragraph",
        value:
          "Program Studi Teknologi Informasi (TI) Universitas Lambung Mangkurat (ULM) kembali menunjukkan komitmennya dalam memberikan solusi nyata bagi masyarakat melalui kegiatan Pengabdian kepada Masyarakat (PkM). Kali ini, tim dosen TI ULM menghadirkan inovasi berbasis Internet of Things (IoT) untuk membantu peternak burung walet di Kelurahan Selat Hilir, Kabupaten Kapuas, Kalimantan Tengah.",
      },
      {
        type: "heading",
        value: "Menjawab Tantangan Peternak Walet",
      },
      {
        type: "paragraph",
        value:
          "Budidaya sarang burung walet, yang sering dijuluki sebagai 'Emas Putih', merupakan salah satu komoditas ekonomi unggulan di Kalimantan. Namun, peternak seringkali terkendala oleh fluktuasi cuaca ekstrem yang membuat suhu ruangan menjadi terlalu panas dan kelembapan menurun drastis.",
      },
      {
        type: "heading",
        value: "Teknologi IoT Sederhana",
      },
      {
        type: "paragraph",
        value:
          "Menanggapi masalah tersebut, tim dosen mengembangkan prototype alat pengatur lingkungan yang efisien dan murah. Sistem ini menggunakan sensor DHT22, mikrokontroler ESP32, mesin kabut, penghangat, serta aplikasi Blynk untuk memantau kondisi rumah walet secara real-time.",
      },
      {
        type: "image",
        value: PrototypeWalet,
        caption: "Rancangan Prototype Mesin Kabut dan Mesin Penghangat",
      },
      {
        type: "heading",
        value: "Hasil Nyata: Lingkungan Ideal untuk Produksi Optimal",
      },
      {
        type: "paragraph",
        value:
          "Berdasarkan pengujian lapangan selama 12 jam, teknologi ini terbukti mampu menjaga stabilitas ekosistem mikro di dalam rumah walet. Setelah sistem diimplementasikan, suhu berhasil ditekan hingga rata-rata 29,5°C dan kelembapan meningkat hingga rata-rata 82,7%.",
      },
      {
        type: "image",
        value: GrafikWalet1,
        caption: "Grafik Nilai Kelembaban Hasil Pengujian Ruang dengan Alat",
      },
      {
        type: "heading",
        value: "Integrasi MBKM dan Pengalaman Mahasiswa",
      },
      {
        type: "paragraph",
        value:
          "Kegiatan ini tidak hanya memberikan manfaat bagi masyarakat, tetapi juga menjadi sarana belajar bagi mahasiswa TI ULM melalui integrasi program Merdeka Belajar Kampus Merdeka (MBKM). Mahasiswa yang terlibat mendapatkan pengalaman langsung dalam menangani masalah nyata.",
      },
      {
        type: "paragraph",
        value:
          "Dengan suksesnya penerapan alat ini, TI ULM berharap teknologi serupa dapat diterapkan pada skala yang lebih luas guna mendukung peningkatan ekonomi kerakyatan melalui sektor budidaya walet di Kalimantan Tengah dan Selatan.",
      },
    ],
  },

  {
    id: "lulusan-phd-pertama-indonesia",
    title:
      "Bapak Muhammad Alkaff Menjadi lulusan pertama Ph.D Department of Computer Science dari Indonesia",
    category: "kegiatan",
    date: "17 Oct 2025",
    uploadDate: "2025-10-17",
    author: "Administrator",
    views: 100,
    popular: 97,
    image: Phd,
    excerpt:
      "Program Studi Teknologi Informasi Universitas Lambung Mangkurat mengucapkan selamat kepada Bapak Muhammad Alkaff atas keberhasilannya.",
    content: [
      {
        type: "paragraph",
        value:
          "Program Studi Teknologi Informasi Universitas Lambung Mangkurat mengucapkan selamat kepada bapak Muhammad Alkaff atas keberhasilannya lulus Ujian Akhir Disertasi di Department of Computer Science, King Abdulaziz University, Jeddah, Arab Saudi.",
      },
      {
        type: "paragraph",
        value:
          "Beliau menjadi lulusan pertama Ph.D Department of Computer Science dari Indonesia dalam waktu 3 tahun 1 bulan dan dengan hasil sidang disertasi tanpa revisi.",
      },
      {
        type: "paragraph",
        value:
          "Semoga pencapaian luar biasa ini menjadi inspirasi bagi seluruh sivitas akademika dan memotivasi kita untuk terus berkarya di dunia pendidikan dan riset.",
      },
    ],
  },

  {
    id: "sistem-peringatan-dini-banjir-ai",
    title:
      "Prodi TI Buat Terobosan: Ciptakan Sistem Peringatan Dini Banjir Berbasis Kecerdasan Buatan dengan Akurasi 97,96%",
    category: "penelitian",
    date: "17 Jun 2025",
    uploadDate: "2025-06-17",
    author: "Administrator",
    views: 400,
    popular: 95,
    image: BanjirAI,
    excerpt:
      "Banjarmasin, Februari 2025 — Bencana banjir seringkali menjadi momok terutama di daerah rawan seperti Banjarmasin.",
    content: [
      {
        type: "paragraph",
        value:
          "Banjarmasin, Februari 2025 — Bencana banjir seringkali menjadi momok, terutama di daerah rawan seperti Banjarmasin, Kalimantan Selatan. Sistem peringatan dini (Early Warning System/EWS) konvensional kerap kali menimbulkan keresahan karena adanya false alarm yang menyebabkan kepanikan di masyarakat.",
      },
      {
        type: "paragraph",
        value:
          "Menjawab tantangan ini, tim peneliti dari Universitas Lambung Mangkurat (ULM) berhasil mengembangkan sebuah inovasi canggih: Sistem Peringatan Dini Banjir berbasis Analisis Kecerdasan Buatan (Artificial Intelligence/AI).",
      },
      {
        type: "image",
        value: BanjirDetail,
        caption: "Prototype Sistem Peringatan Dini Banjir Berbasis AI",
      },
      {
        type: "paragraph",
        value:
          "Penelitian ini merupakan Program Dosen Wajib Meneliti (PDWM) yang dipimpin oleh Dr. Ir. Yuslena Sari, S.Kom., M.Kom., dan Andreyan Rizky Baskara, S.Kom., M.Kom. Inovasi ini didorong oleh kenyataan bahwa kampus ULM sendiri, yang terletak di zona rawa pasang surut, sering tergenang banjir, termasuk saat banjir parah di Kalsel pada tahun 2021.",
      },
      {
        type: "heading",
        value: "Mengatasi False Alarm dengan Logika Fuzzy",
      },
      {
        type: "paragraph",
        value:
          "Kunci keberhasilan sistem ini terletak pada penggunaan model Fuzzy Logic tipe Mamdani. Pendekatan AI ini dipilih secara khusus karena kemampuannya dalam menangani ketidakpastian data, sehingga dapat secara signifikan mengurangi risiko munculnya false alarm.",
      },
      {
        type: "paragraph",
        value:
          "Sistem bekerja secara otomatis menggunakan konsep Internet of Things (IoT) dengan empat variabel masukan utama yaitu suhu udara, kelembaban udara, curah hujan, dan tinggi air (pasang surut).",
      },
      {
        type: "paragraph",
        value:
          "Data dari sensor-sensor tersebut diolah oleh mikrokontroler dan dikirim ke cloud melalui Google Firebase sebelum diproses menggunakan logika fuzzy untuk menentukan potensi status banjir.",
      },
      {
        type: "heading",
        value: "Hasil Uji Validasi yang Bagus",
      },
      {
        type: "paragraph",
        value:
          "Setelah melalui serangkaian pengujian dan validasi data, performa sistem ini menunjukkan hasil yang sangat impresif. Hasil penelitian menyimpulkan bahwa sistem peringatan dini banjir berbasis AI ini memiliki tingkat akurasi mencapai 97,96% dan F1-Score sebesar 0,9695.",
      },
      {
        type: "paragraph",
        value:
          "Nilai akurasi yang tinggi ini membuktikan bahwa sistem dapat memberikan peringatan kondisi banjir dengan sangat baik dan akurat sesuai dengan data lapangan.",
      },
      {
        type: "paragraph",
        value:
          "Sistem peringatan dini diwujudkan dalam bentuk aplikasi berbasis Android yang memungkinkan pengguna memantau nilai suhu, kelembaban, curah hujan, dan tinggi air secara real-time. Aplikasi ini juga menampilkan status banjir dengan kode warna, seperti hijau untuk aman, kuning untuk waspada, dan merah untuk bahaya.",
      },
      {
        type: "image",
        value: BanjirAplikasi,
        caption: "Tampilan Aplikasi Monitoring Status Banjir",
      },
      {
        type: "paragraph",
        value:
          "Diharapkan, hasil penelitian ini dapat memberikan informasi yang akurat bagi masyarakat dan menjadi pertimbangan penting bagi para pemangku kepentingan di Kalimantan Selatan dalam mengambil kebijakan mitigasi bencana di masa depan.",
      },
    ],
  },

  {
    id: "workshop-karya-tulis-ilmiah",
    title: "Workshop Karya Tulis Ilmiah Bagi Mahasiswa TI",
    category: "kegiatan",
    date: "16 Jun 2025",
    uploadDate: "2025-06-16",
    author: "Administrator",
    views: 1200,
    popular: 85,
    image: Workshop,
    excerpt:
      "Mahasiswa TI FT ULM Antusias Ikuti Workshop Karya Tulis Ilmiah 2025.",
    content: [
      {
        type: "paragraph",
        value:
          "Banjarmasin, 25 Mei 2025 – Himpunan Mahasiswa Teknologi Informasi (HMTI) Fakultas Teknik (FT) Universitas Lambung Mangkurat (ULM) sukses menggelar Workshop Karya Tulis Ilmiah (KTI) 2025.",
      },
      {
        type: "paragraph",
        value:
          "Acara yang berlangsung di Ruangan A5 & A14 FT ULM Banjarmasin ini dibuka antusias oleh puluhan mahasiswa Teknik Informatika yang ingin mengasah kemampuan menulis ilmiah mereka.",
      },
      {
        type: "paragraph",
        value:
          "Dalam suasana yang interaktif dan penuh keakraban, para peserta terlebih dahulu mengikuti rangkaian sesi ice breaking. Workshop ini bertujuan untuk membekali mahasiswa dengan pengetahuan dan keterampilan dasar dalam penyusunan KTI mulai dari penentuan topik, metodologi penelitian, hingga penulisan yang sesuai kaidah ilmiah.",
      },
      {
        type: "image",
        value: WorkshopDetail,
        caption: "Suasana Workshop Karya Tulis Ilmiah Mahasiswa TI ULM",
      },
      {
        type: "paragraph",
        value:
          "Para peserta dan panitia tampak bersemangat, memanfaatkan kesempatan kebersamaan dan optimisme setelah mengikuti workshop. Dengan adanya kegiatan ini, diharapkan mahasiswa Teknologi Informasi FT ULM semakin termotivasi untuk menghasilkan karya tulis ilmiah berkualitas yang tidak hanya bermanfaat bagi pengembangan ilmu pengetahuan, tetapi juga mampu berkontribusi dalam berbagai kompetisi dan publikasi ilmiah di masa depan.",
      },
      {
        type: "paragraph",
        value:
          "Kegiatan Workshop KTI HMTI ULM 2025 ini menjadi bukti komitmen HMTI dalam mendukung pengembangan akademik dan profesionalisme mahasiswanya.",
      },
    ],
  },

  {
    id: "inovasi-teknologi-kesehatan-ai",
    title:
      "INOVASI TEKNOLOGI BIDANG KESEHATAN BERBASIS AI DARI PRODI TI ULM LOLOS PENDANAAN PKM",
    category: "penelitian",
    date: "01 Jan 2025",
    uploadDate: "2025-01-01",
    author: "Administrator",
    views: 50,
    popular: 88,
    image: PKM,
    excerpt:
      "Selamat dan sukses untuk Tim PKM-KC ULM atas lolosnya pendanaan proposal berbasis AI.",
    content: [
      {
        type: "paragraph",
        value:
          'Selamat dan sukses untuk Tim PKM-KC ULM atas lolosnya pendanaan dengan proposal berjudul "Aplikasi Deteksi Gejala Penyakit Secara Dini Pada Suara Batuk dan Pernapasan"!',
      },
      {
        type: "paragraph",
        value:
          "Inovasi luar biasa ini menggabungkan keahlian dari Teknologi Informasi (Henny, Annisa, Kamania, Putri) dan Kedokteran (Rayhan) di bawah bimbingan Dosen Bapak Andreyan Rizky Baskara, S.Kom., M.Kom.",
      },
      {
        type: "paragraph",
        value:
          "Dukung terus mahasiswa ULM menciptakan solusi teknologi untuk kesehatan masyarakat!",
      },
    ],
  },

  {
    id: "layanan-administrasi-penelitian-online",
    title: "Layanan Administrasi Untuk Penelitian Secara Daring",
    category: "kegiatan",
    date: "01 Jan 2024",
    uploadDate: "2024-01-01",
    author: "Administrator",
    views: 5,
    popular: 70,
    image: Administrasi,
    excerpt:
      "Program Studi Teknologi Informasi ULM kembali menunjukkan komitmennya dalam memberikan layanan digital.",
    content: [
      {
        type: "paragraph",
        value:
          'Layanan "PENELITIAN FT ULM" dapat dilakukan secara daring dan disediakan untuk mendukung berbagai kebutuhan administrasi penelitian di lingkungan Fakultas Teknik Universitas Lambung Mangkurat.',
      },
      {
        type: "heading",
        value: "Layanan yang Disediakan",
      },
      {
        type: "paragraph",
        value:
          "1) Pendataan kegiatan penelitian yang dilaksanakan oleh Dosen FT ULM, baik yang dilaksanakan dengan pembiayaan DRPM (RistekBRIN), Program Dosen Wajib Meneliti (PDWM), maupun penelitian mandiri.",
      },
      {
        type: "paragraph",
        value:
          "2) Permintaan halaman pengesahan proposal atau laporan penelitian secara daring.",
      },
      {
        type: "heading",
        value: "Manfaat Sistem Pendataan Penelitian",
      },
      {
        type: "paragraph",
        value:
          'Selain itu, database "PENELITIAN FT ULM" nantinya dapat dimanfaatkan oleh masing-masing Program Studi dalam penyusunan BORANG AKREDITASI Program Studi.',
      },
      {
        type: "paragraph",
        value:
          "Dengan adanya pendataan ini diharapkan proses sinkronisasi data kegiatan di Program Studi dan di Fakultas dapat berjalan lebih baik, lebih cepat, dan lebih terintegrasi.",
      },
    ],
  },
]