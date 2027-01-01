(function () {
      'use strict';

      /* =====================================================================
       * 1. KONFIGURASI UTAMA & KONSTANTA BRAND
       * Ganti URL di bawah dengan tautan grup WhatsApp komunitas Reksarasa.
       * Opsional: isi BRAND_LOGO_IMAGE_URL jika file PNG logo di-host online.
       * ===================================================================== */
      const WHATSAPP_COMMUNITY_URL = '[MASUKKAN_LINK_GROUP_WHATSAPP_REKSARASA]';
      const BRAND_LOGO_IMAGE_URL = '';
      const STORAGE_KEY = 'reksarasa_ruang_jeda_v1';

      /* =====================================================================
       * 2. DATA KONTEN EDITORIAL & REFLEKSI
       * ===================================================================== */
      const PHILOSOPHICAL_QUOTES = [
        {
          tag: 'Filosofi Reksarasa',
          text: 'Manusia tidak selalu membutuhkan jawaban baru. Terkadang ia hanya membutuhkan ruang untuk mendengar dirinya sendiri.'
        },
        {
          tag: 'Catatan Ruang Jeda',
          text: 'Tidak semua pertanyaan harus segera dijawab. Beberapa di antaranya cukup diajak duduk diam sampai maknanya datang sendiri.'
        },
        {
          tag: 'Menjaga Rasa',
          text: 'Yang membuat kita lelah sering kali bukan beratnya langkah, melainkan terus berlari tanpa sempat menoleh ke dalam.'
        },
        {
          tag: 'Kearifan Sunyi',
          text: 'Dalam hening yang jujur, suara yang paling pelan biasanya justru yang paling lama ingin kita dengar.'
        },
        {
          tag: 'Belajar Menerima',
          text: 'Menjadi utuh bukan berarti tidak pernah retak, melainkan berhenti menyembunyikan bagian diri yang sedang belajar pulih.'
        },
        {
          tag: 'Tentang Cukup',
          text: 'Ambil jeda. Dengarkan dirimu. Hidup tidak sedang mengejarmu untuk segera menjadi versi paling sempurna.'
        }
      ];

      const CERMIN_OPTIONS = [
        { value: 5, label: 'Sangat menggambarkan diriku' },
        { value: 4, label: 'Cukup menggambarkan diriku' },
        { value: 3, label: 'Kadang-kadang' },
        { value: 2, label: 'Jarang' },
        { value: 1, label: 'Tidak menggambarkan diriku' }
      ];

      const CERMIN_QUESTIONS = [
        {
          id: 'q1',
          category: 'Kesadaran Diri',
          dimension: 'diri',
          prompt: 'Belakangan ini, aku masih sering memberi ruang untuk benar-benar menjadi diriku sendiri tanpa merasa perlu berpura-pura.',
          subQuestion: 'Kapan terakhir kali kamu merasa benar-benar menjadi dirimu sendiri?',
          reverseForSignal: false
        },
        {
          id: 'q2',
          category: 'Kesadaran Emosional',
          dimension: 'emosi',
          prompt: 'Aku mampu mengenali apa yang sedang menguras energiku sebelum tubuh dan pikiranku terasa benar-benar habis.',
          subQuestion: 'Apa yang paling sering menguras energimu belakangan ini?',
          reverseForSignal: false
        },
        {
          id: 'q3',
          category: 'Ekspektasi Pribadi',
          dimension: 'lingkungan',
          prompt: 'Aku sering merasa harus terus memenuhi ekspektasi orang lain, bahkan ketika itu mengorbankan ketenanganku.',
          subQuestion: 'Seberapa sering kamu merasa harus memenuhi ekspektasi orang lain?',
          reverseForSignal: true
        },
        {
          id: 'q4',
          category: 'Arah Kehidupan',
          dimension: 'makna',
          prompt: 'Ada hal penting yang sebenarnya ingin aku ubah dalam hidupku, tetapi terus kutunda dari waktu ke waktu.',
          subQuestion: 'Apa hal yang sebenarnya ingin kamu ubah, tetapi terus kamu tunda?',
          reverseForSignal: true
        },
        {
          id: 'q5',
          category: 'Dialog Batin',
          dimension: 'emosi',
          prompt: 'Ketika menghadapi masalah, suara pertama dalam pikiranku cenderung memahami diriku, bukan langsung menyalahkan.',
          subQuestion: 'Ketika menghadapi masalah, apa yang biasanya pertama kali muncul dalam pikiranmu?',
          reverseForSignal: false
        },
        {
          id: 'q6',
          category: 'Penerimaan',
          dimension: 'diri',
          prompt: 'Ada bagian dari perjalanan hidupku yang sampai hari ini masih terasa berat untuk kuterima dengan lapang.',
          subQuestion: 'Apa yang paling sulit kamu terima tentang perjalanan hidupmu?',
          reverseForSignal: true
        },
        {
          id: 'q7',
          category: 'Relasi & Batasan',
          dimension: 'lingkungan',
          prompt: 'Dalam keseharian, aku lebih mudah mendengarkan kebutuhan diriku dibanding hanya menuruti tuntutan lingkungan sekitar.',
          subQuestion: 'Apakah kamu lebih sering mendengarkan kebutuhan dirimu atau tuntutan lingkungan?',
          reverseForSignal: false
        },
        {
          id: 'q8',
          category: 'Makna Pribadi',
          dimension: 'makna',
          prompt: 'Aku mulai memiliki gambaran yang cukup jujur tentang apa yang sebenarnya sedang kucari dalam hidup saat ini.',
          subQuestion: 'Apa yang sedang kamu cari dalam hidup saat ini?',
          reverseForSignal: false
        },
        {
          id: 'q9',
          category: 'Pelepasan',
          dimension: 'diri',
          prompt: 'Aku siap perlahan melepaskan kebiasaan, beban, atau cerita lama yang sebenarnya tidak lagi membantuku bertumbuh.',
          subQuestion: 'Hal apa yang ingin kamu lepaskan?',
          reverseForSignal: false
        },
        {
          id: 'q10',
          category: 'Arah & Kebebasan Batin',
          dimension: 'makna',
          prompt: 'Aku bisa membayangkan kehidupan yang benar-benar terasa jujur dan damai seandainya tidak ada yang menghakimi pilihanku.',
          subQuestion: 'Jika tidak ada yang menghakimi, kehidupan seperti apa yang ingin kamu jalani?',
          reverseForSignal: false
        }
      ];

      const DAILY_QUESTIONS = [
        { id: 'd01', category: 'Batasan Diri', question: 'Apa yang sedang kamu toleransi padahal sebenarnya menyakitimu?', whisper: 'Kamu tidak harus langsung mengubahnya hari ini. Cukup akui keberadaannya dulu.' },
        { id: 'd02', category: 'Rasa Cukup', question: 'Kapan terakhir kali kamu merasa benar-benar cukup?', whisper: 'Ingat suasananya, bukan hanya pencapaiannya.' },
        { id: 'd03', category: 'Kejujuran Hidup', question: 'Apakah hidup yang sedang kamu jalani benar-benar hidup yang kamu inginkan?', whisper: 'Biarkan jawaban pertamamu hadir tanpa disaring oleh ekspektasi siapa pun.' },
        { id: 'd04', category: 'Pemaafan', question: 'Apa yang perlu kamu maafkan dari dirimu sendiri hari ini?', whisper: 'Setiap versi dirimu di masa lalu hanya sedang mencoba bertahan dengan bekal yang ia miliki.' },
        { id: 'd05', category: 'Awal Baru', question: 'Jika hari ini adalah kesempatan untuk memulai kembali, apa yang ingin kamu lakukan berbeda?', whisper: 'Mulailah dari hal paling kecil yang terasa ramah bagimu.' },
        { id: 'd06', category: 'Energi Batin', question: 'Percakapan atau aktivitas apa yang diam-diam paling banyak menguras tenagamu minggu ini?', whisper: 'Perhatikan tubuhmu ketika mengingatnya.' },
        { id: 'd07', category: 'Keheningan', question: 'Apa yang muncul di pikiranmu ketika semua kebisingan benar-benar berhenti selama lima menit?', whisper: 'Sering kali yang kita hindari hanyalah suara yang belum pernah kita sapa.' },
        { id: 'd08', category: 'Kebutuhan Dasar', question: 'Jika boleh jujur, apa satu kebutuhan batinmu yang paling lama diabaikan?', whisper: 'Menyadarinya adalah bentuk pertama dari merawat diri.' },
        { id: 'd09', category: 'Ekspektasi', question: 'Standar siapa yang sedang kamu kejar dengan begitu keras akhir-akhir ini?', whisper: 'Coba pisahkan antara mimpimu sendiri dan titipan orang lain.' },
        { id: 'd10', category: 'Syukur Sederhana', question: 'Hal kecil apa hari ini yang biasanya kamu lewatkan, tetapi sebenarnya sangat membantu?', whisper: 'Rasa hangat tidak selalu datang dari peristiwa besar.' },
        { id: 'd11', category: 'Relasi', question: 'Di hadapan siapa kamu merasa paling tidak perlu berpura-pura?', whisper: 'Kehadiran seperti itu layak dijaga dengan penuh rasa.' },
        { id: 'd12', category: 'Rasa Takut', question: 'Jika ketakutanmu bisa berbicara dengan tenang, sebenarnya apa yang sedang ia coba lindungi?', whisper: 'Tidak semua rasa takut adalah musuh; sebagian hanya belum dipercaya.' },
        { id: 'd13', category: 'Melepaskan', question: 'Beban masa lalu mana yang sebenarnya masih kamu bawa meski peristiwanya sudah lama selesai?', whisper: 'Kamu berhak meletakkannya perlahan.' },
        { id: 'd14', category: 'Ritme Hidup', question: 'Bagian mana dari harimu yang terasa terlalu terburu-buru?', whisper: 'Apa jadinya jika satu bagian itu kamu pelankan setengahnya saja?' },
        { id: 'd15', category: 'Dialog Batin', question: 'Jika seorang sahabat mengalami tepat seperti yang kamu alami, kalimat apa yang akan kamu ucapkan kepadanya?', whisper: 'Mengapa kalimat sehangat itu jarang kita berikan pada diri sendiri?' },
        { id: 'd16', category: 'Kewajaran', question: 'Hal apa dalam hidupmu yang dulu kamu kira kegagalan, tetapi sekarang justru membentuk kebijaksanaanmu?', whisper: 'Beberapa pelajaran memang datang dengan wajah yang sulit dikenali.' },
        { id: 'd17', category: 'Kejujuran Emosi', question: 'Perasaan apa yang paling sering kamu tutupi dengan kata “tidak apa-apa”?', whisper: 'Di ruang ini, kamu tidak wajib terlihat selalu kuat.' },
        { id: 'd18', category: 'Kehadiran', question: 'Bagian mana dari hari ini yang benar-benar kamu rasakan secara utuh?', whisper: 'Hadir sesaat kadang lebih berarti daripada merencanakan seharian.' },
        { id: 'd19', category: 'Pertumbuhan', question: 'Sikap atau pola apa yang dulu melindungi dirimu, tetapi sekarang mulai terasa sempit?', whisper: 'Bertumbuh juga berarti berterima kasih lalu pamit pada kebiasaan lama.' },
        { id: 'd20', category: 'Harapan', question: 'Kabar baik sederhana seperti apa yang sedang diam-diam kamu nantikan?', whisper: 'Biarkan harapan itu bernapas tanpa paksaan jadwal.' },
        { id: 'd21', category: 'Identitas', question: 'Siapa dirimu ketika semua peran dan tanggung jawab sedang diletakkan sejenak?', whisper: 'Kamu lebih luas dari pekerjaan, status, atau penilaian orang.' },
        { id: 'd22', category: 'Kesetiaan pada Diri', question: 'Keputusan kecil apa yang akhir-akhir ini membuatmu merasa lebih menghargai dirimu sendiri?', whisper: 'Kepercayaan pada diri dibangun dari janji-janji kecil yang ditepati.' },
        { id: 'd23', category: 'Kerinduan', question: 'Versi dirimu yang mana dari masa lalu yang paling kamu rindukan?', whisper: 'Barangkali sebagian darinya masih menunggu untuk disapa kembali.' },
        { id: 'd24', category: 'Kelelahan', question: 'Apakah lelahmu hari ini lebih membutuhkan istirahat tubuh, istirahat pikiran, atau istirahat dari berpura-pura?', whisper: 'Jenis lelah yang berbeda meminta cara pulang yang berbeda.' },
        { id: 'd25', category: 'Keberanian', question: 'Percakapan jujur apa yang paling lama kamu tunda?', whisper: 'Bukan untuk menang, melainkan agar tidak ada yang mengendap terlalu lama.' },
        { id: 'd26', category: 'Makna', question: 'Jika suatu hari kamu menoleh ke belakang pada bulan ini, hal apa yang ingin kamu ingat?', whisper: 'Hari biasa pun bisa menjadi kenangan yang berarti.' },
        { id: 'd27', category: 'Kendali', question: 'Hal apa yang terlalu keras kamu usahakan kendalikan, padahal sebenarnya berada di luar kuasa tanganmu?', whisper: 'Ada ketenangan aneh saat kita belajar membuka genggaman.' },
        { id: 'd28', category: 'Rumah Batin', question: 'Seperti apa suasana yang membuat jiwamu merasa benar-benar pulang?', whisper: 'Apakah kamu sudah memberi diri sedikit waktu untuk singgah ke sana?' },
        { id: 'd29', category: 'Cinta & Kepedulian', question: 'Bagaimana caramu merawat orang yang kamu sayangi—dan kapan kamu melakukannya untuk dirimu sendiri?', whisper: 'Kamu juga termasuk seseorang yang layak dirawat.' },
        { id: 'd30', category: 'Ketidakpastian', question: 'Bagian hidup mana yang sedang terasa kabur, dan mungkinkah ia hanya butuh waktu untuk menjadi jelas?', whisper: 'Kabut bukan tanda jalan buntu; ia hanya mengajak melangkah lebih pelan.' },
        { id: 'd31', category: 'Pujian yang Sunyi', question: 'Apa satu hal tentang cara dirimu bertahan sejauh ini yang pantas kamu apresiasi?', whisper: 'Tidak harus besar. Bertahan pun sudah merupakan bentuk keberanian.' },
        { id: 'd32', category: 'Titik Jeda', question: 'Jika malam ini kamu menutup hari dengan satu kalimat jujur, kalimat apa yang ingin kamu tulis?', whisper: 'Tidak ada yang menilai. Tuliskan saja apa adanya.' }
      ];

      const EMOTIONS = [
        { id: 'Tenang', color: '#5F8472' },
        { id: 'Bahagia', color: '#C79F52' },
        { id: 'Bersyukur', color: '#849A6E' },
        { id: 'Gelisah', color: '#A38B63' },
        { id: 'Lelah', color: '#6E7A74' },
        { id: 'Sedih', color: '#5C707E' },
        { id: 'Bingung', color: '#847B8C' },
        { id: 'Berharap', color: '#B39157' },
        { id: 'Marah', color: '#995E50' },
        { id: 'Tidak tahu harus merasa apa', color: '#849384' }
      ];

      const LETTER_RECIPIENTS = [
        { id: 'Untuk diriku sendiri', prompt: 'Tuliskan apa yang paling ingin didengar oleh dirimu hari ini—tanpa tuntutan, tanpa menghakimi.' },
        { id: 'Untuk ayah', prompt: 'Entah ada rasa terima kasih, jarak, kerinduan, atau kalimat yang tak pernah sempat terucap dengan tenang.' },
        { id: 'Untuk ibu', prompt: 'Sampaikan apa yang mungkin selama ini hanya tersimpan dalam diam, baik hangat maupun yang terasa rumit.' },
        { id: 'Untuk pasangan', prompt: 'Apa yang sebenarnya ingin kamu jelaskan pelan-pelan tentang isi hatimu dan harapanmu?' },
        { id: 'Untuk seseorang yang pernah hadir', prompt: 'Kepada ia yang singgah dan meninggalkan bekas—terima kasih, maaf, atau salam perpisahan yang tertunda.' },
        { id: 'Untuk masa lalu', prompt: 'Jika kamu bisa menoleh tanpa tergesa, apa yang ingin kamu sampaikan kepada hari-hari yang sudah berlalu?' },
        { id: 'Untuk masa depanku', prompt: 'Titipkan harapan sederhana, pengingat lembut, atau janji kecil bagi dirimu di waktu mendatang.' },
        { id: 'Untuk seseorang yang belum sempat aku maafkan', prompt: 'Menulis bukan berarti memaksa diri memaafkan hari ini; ini hanya ruang untuk mengurangi sesak di dada.' }
      ];

      const AKSARA_CATEGORIES = [
        'Semua',
        'Cermin Diri',
        'Catatan Kehidupan',
        'Surat yang Tak Terkirim',
        'Belajar Menjadi Manusia',
        'Temu Makna'
      ];

      const AKSARA_ARTICLES = [
        {
          id: 'a01',
          category: 'Cermin Diri',
          title: 'Ketika Kita Lupa Rasanya Hanya Menjadi Diri Sendiri',
          readTime: '3 menit baca',
          body: [
            'Ada masa ketika kita begitu mahir membaca apa yang diinginkan orang lain, sampai perlahan lupa bagaimana cara membaca isi kepala kita sendiri.',
            'Di kantor kita belajar tampak siap. Di keluarga kita belajar tampak sabar. Di lingkar pertemanan kita belajar tampak menyenangkan. Semua peran itu tidak salah—tetapi jika dipakai tanpa pernah dilepas, kita mulai merasa asing saat berdiri sendiri di kamar yang sunyi.',
            'Mengenal diri bukanlah proyek mencari jati diri baru di tempat jauh. Sering kali ia hanyalah perjalanan melepas lapisan yang tidak lagi kita perlukan, sampai kita kembali mengenali suara asli yang sempat teredam.'
          ],
          question: 'Peran apa yang hari ini paling ingin kamu letakkan sejenak?'
        },
        {
          id: 'a02',
          category: 'Catatan Kehidupan',
          title: 'Tidak Semua Lelah Sembuh dengan Tidur',
          readTime: '2 menit baca',
          body: [
            'Pernahkah kamu bangun setelah tidur panjang, tetapi dada tetap terasa penuh dan tubuh enggan memulai hari?',
            'Mungkin yang lelah bukanlah otot atau kelopak mata. Bisa jadi itu adalah lelah karena terlalu sering menahan kalimat jujur, memikul kekhawatiran yang tidak pernah dibagikan, atau terus-menerus memaksa diri terlihat baik-baik saja.',
            'Istirahat yang sejati tidak selalu berarti berbaring. Terkadang ia hadir dalam bentuk satu jam tanpa berpura-pura, satu percakapan tanpa takut dinilai, atau satu halaman kosong yang mau menerima apa adanya.'
          ],
          question: 'Bagian mana dari dirimu yang sebenarnya paling butuh istirahat minggu ini?'
        },
        {
          id: 'a03',
          category: 'Belajar Menjadi Manusia',
          title: 'Seni Tidak Segera Punya Jawaban',
          readTime: '3 menit baca',
          body: [
            'Kita hidup di zaman yang menyukai kepastian cepat. Setiap kebingungan langsung dicari jalan pintasnya. Setiap kegelisahan segera diminta dicari solusinya.',
            'Padahal tidak semua pertanyaan hidup diciptakan untuk dijawab sore ini. Ada fase di mana kita memang hanya perlu tinggal bersama ketidakpastian tanpa panik—membiarkan pengalaman, waktu, dan kejujuran perlahan menyusun polanya.',
            'Menunda jawaban bukan tanda kemalasan berpikir. Terkadang itu adalah bentuk penghormatan kepada kedalaman persoalan yang sedang kita jalani.'
          ],
          question: 'Pertanyaan besar apa yang hari ini boleh kamu biarkan belum terjawab dulu?'
        },
        {
          id: 'a04',
          category: 'Surat yang Tak Terkirim',
          title: 'Kalimat yang Kita Simpan Terlalu Lama',
          readTime: '2 menit baca',
          body: [
            'Sebagian kesedihan tidak terasa berat karena kejadiannya, melainkan karena kalimat yang tidak pernah menemukan pintu keluar.',
            'Ada ucapan maaf yang terlambat beberapa tahun. Ada rasa terima kasih yang tertahan rasa canggung. Ada kemarahan yang terus dipoles dengan senyuman sopan. Semua itu diam-diam menempati ruang di ingatan kita.',
            'Menulisnya dalam sebuah surat yang tidak dikirim bukan bertujuan mengubah masa lalu. Ia hanya cara sederhana mengatakan kepada diri sendiri: perasaan ini nyata, dan kini ia tidak lagi harus kusimpan sendirian.'
          ],
          question: 'Jika tak harus mengirimnya, kepada siapa sebenarnya kamu ingin menulis hari ini?'
        },
        {
          id: 'a05',
          category: 'Temu Makna',
          title: 'Filosofi Jeda: Ruang di Antara Dua Langkah',
          readTime: '3 menit baca',
          body: [
            'Musik yang indah tidak hanya lahir dari nada yang dimainkan, melainkan juga dari jeda hening di antara nada-nada itu. Tanpa jeda, melodi hanya akan terdengar seperti kebisingan yang terburu-buru.',
            'Begitu pula hidup manusia. Dalam tradisi kearifan Nusantara, sikap eling lan waspada sering bermula dari keberanian untuk berhenti sebentar—menarik napas, mengamati arah angin, lalu memilih langkah berikutnya dengan sadar.',
            'Jeda bukan lawan dari kemajuan. Ia adalah syarat agar langkah kita tetap punya arah dan tidak sekadar mengikuti arus.'
          ],
          question: 'Di bagian hari mana kamu bisa menyelipkan lima menit jeda tanpa layar?'
        },
        {
          id: 'a06',
          category: 'Cermin Diri',
          title: 'Suara Keras di Kepala yang Bernama Ekspektasi',
          readTime: '3 menit baca',
          body: [
            '“Seharusnya aku sudah sampai di sana.” Kalimat pendek ini sering terdengar begitu wajar, sampai kita lupa memeriksa dari mana asal kata “seharusnya” itu.',
            'Sebagian berasal dari lingkungan yang penuh perbandingan. Sebagian lagi dari rasa takut mengecewakan orang-orang yang kita sayangi. Ketika terlalu lama hidup di bawah kata seharusnya, kita mudah memperlakukan diri sendiri seperti proyek yang selalu kurang.',
            'Sesekali, cobalah mengganti kalimat itu menjadi lebih jujur: “Mengingat semua yang pernah kulalui, sudah sangat layak aku sampai di titik ini.”'
          ],
          question: 'Ekspektasi mana yang paling berat bukan karena nilainya, melainkan karena bukan milikmu?'
        },
        {
          id: 'a07',
          category: 'Catatan Kehidupan',
          title: 'Tentang Hari-Hari yang Terasa Biasa Saja',
          readTime: '2 menit baca',
          body: [
            'Kita sering mengukur kualitas hidup dari peristiwa besar: pencapaian baru, perjalanan jauh, atau perubahan drastis. Hari-hari biasa sering dianggap sekadar jembatan yang membosankan.',
            'Tetapi jika diperhatikan lebih dekat, hampir seluruh hidup manusia justru terjadi di hari-hari biasa itu. Dalam secangkir teh hangat sebelum matahari penuh, dalam sapaan pendek dari orang rumah, dalam ketenangan menyelesaikan satu hal kecil.',
            'Mungkin makna tidak selalu bersembunyi di puncak pencapaian. Barangkali ia duduk tenang di meja makan pagi ini.'
          ],
          question: 'Hal biasa apa hari ini yang diam-diam sebenarnya sedang menopangmu?'
        },
        {
          id: 'a08',
          category: 'Belajar Menjadi Manusia',
          title: 'Memaafkan Diri yang Belum Tahu Banyak',
          readTime: '3 menit baca',
          body: [
            'Mudah sekali menghakimi keputusan masa lalu menggunakan pengetahuan yang baru kita punya hari ini.',
            'Kita menoleh ke belakang lalu berkata, “Harusnya dulu aku lebih berani,” atau “Harusnya aku tidak tinggal selama itu.” Kita lupa bahwa versi diri yang dulu tidak memiliki peta yang sekarang ada di tangan kita.',
            'Menjadi manusia memang berarti belajar sambil berjalan. Kita boleh merasa menyesal secukupnya, tetapi tidak perlu menghukum diri sendiri seumur hidup atas pelajaran yang telah kita bayar mahal.'
          ],
          question: 'Kesalahan masa lalu mana yang sudah terlalu lama kamu simpan sebagai hukuman?'
        },
        {
          id: 'a09',
          category: 'Temu Makna',
          title: 'Reksa dan Rasa: Merawat yang Tak Terlihat',
          readTime: '3 menit baca',
          body: [
            'Dalam bahasa kita, “reksa” berarti menjaga, merawat, dan memelihara. Sementara “rasa” melampaui sekadar emosi; ia mencakup kepekaan, kesadaran, makna, dan kebijaksanaan batin.',
            'Kita terbiasa merawat rumah, pekerjaan, dan penampilan yang tampak dari luar. Tetapi jarang ada pelajaran tentang cara merawat rasa—agar tidak menjadi tumpul karena terlalu sibuk, dan tidak pula hancur karena terlalu terbuka.',
            'Merawat rasa bukan menjadi rapuh. Justru sebaliknya: ia melatih kita hadir lebih jujur dalam setiap pertemuan dan peristiwa.'
          ],
          question: 'Apa satu kebiasaan kecil yang bisa membantumu merawat rasa minggu ini?'
        },
        {
          id: 'a10',
          category: 'Surat yang Tak Terkirim',
          title: 'Berpisah dengan Versi Diri yang Pernah Menolong',
          readTime: '3 menit baca',
          body: [
            'Ada sifat-sifat dalam diri kita yang lahir dari kebutuhan bertahan di masa lalu. Sikap selalu mengalah, selalu siaga, atau sulit meminta bantuan mungkin pernah menyelamatkan kita dulu.',
            'Namun seiring waktu, baju pelindung yang terlalu lama dipakai bisa berubah menjadi beban yang membatasi gerak. Kita mulai merasa sesak, tetapi sekaligus takut melepasnya.',
            'Tidak perlu membenci kebiasaan lama itu. Cukup ucapkan terima kasih karena pernah menjagamu—lalu biarkan dirimu belajar cara baru yang lebih lega.'
          ],
          question: 'Kebiasaan bertahan apa yang dulu menolongmu, tetapi kini terasa mulai sempit?'
        },
        {
          id: 'a11',
          category: 'Catatan Kehidupan',
          title: 'Rindu pada Percakapan yang Tidak Terburu-buru',
          readTime: '2 menit baca',
          body: [
            'Semakin dewasa, kita punya banyak grup percakapan tetapi semakin sedikit ruang tempat kita bisa bercerita tanpa takut dipotong atau segera diberi nasihat.',
            'Terkadang ketika seseorang menceritakan kesulitannya, ia tidak sedang meminta solusi cepat. Ia hanya ingin tahu bahwa ada manusia lain yang bersedia duduk sebentar dan berkata, “Aku mendengarkan.”',
            'Keajaiban sebuah ruang aman terletak bukan pada kepintaran jawaban di dalamnya, melainkan pada kehangatan perhatian yang saling dijaga.'
          ],
          question: 'Kapan terakhir kali kamu didengarkan sampai selesai tanpa langsung dinasihati?'
        },
        {
          id: 'a12',
          category: 'Cermin Diri',
          title: 'Batas yang Tenang Tidak Membutuhkan Amarah',
          readTime: '3 menit baca',
          body: [
            'Banyak orang menunda menetapkan batasan karena mengira menolak berarti melukai, atau tegas berarti dingin. Akibatnya, perasaan tidak nyaman dipendam sampai akhirnya meledak dalam kemarahan.',
            'Padahal batasan yang sehat justru sering lahir dari keinginan menjaga hubungan agar tetap jujur. Mengatakan “hari ini aku belum sanggup” dengan tenang jauh lebih hangat daripada berkata “iya” sambil menyimpan kesal.',
            'Menjaga ruang sendiri bukanlah bentuk egoisme; itu adalah cara memastikan kehadiran kita tetap tulus.'
          ],
          question: 'Di area mana kamu ingin belajar berkata “tidak” dengan lebih tenang?'
        },
        {
          id: 'a13',
          category: 'Belajar Menjadi Manusia',
          title: 'Tentang Iri yang Sebenarnya Sedang Menunjuk Arah',
          readTime: '2 menit baca',
          body: [
            'Rasa iri sering kita sembunyikan karena terasa memalukan. Kita cepat-cepat menepisnya dan berpura-pura tidak peduli.',
            'Namun jika diamati tanpa penghakiman, rasa iri sesekali membawa pesan sederhana: ada sesuatu dalam hidup orang lain yang menyentuh kerinduan yang belum sempat kita akui dalam diri sendiri.',
            'Alih-alih membenci perasaannya, cobalah bertanya pelan: apakah yang benar-benar kuinginkan adalah kehidupannya, atau sekadar keberaniannya memilih?'
          ],
          question: 'Rasa cemburu kecil apa yang belakangan ini diam-diam sedang memberitahumu sebuah kerinduan?'
        },
        {
          id: 'a14',
          category: 'Temu Makna',
          title: 'Menemukan Cukup di Tengah Dunia yang Selalu Kurang',
          readTime: '3 menit baca',
          body: [
            'Hampir setiap sudut dunia modern dirancang agar kita merasa masih ada yang kurang—kurang cepat, kurang menarik, kurang berhasil, kurang berarti.',
            'Maka mengatakan “cukup untuk hari ini” sebenarnya adalah tindakan perlawanan yang sangat lembut. Ia tidak berarti berhenti belajar atau bermimpi; ia hanya menolak menyerahkan ketenangan hari ini kepada garis finis yang terus bergeser.',
            'Dari rasa cukup itulah langkah berikutnya biasanya lahir lebih jernih dan tidak tergesa-gesa.'
          ],
          question: 'Di hal apa hari ini kamu bisa berkata, “ini sudah cukup dulu”?'
        },
        {
          id: 'a15',
          category: 'Surat yang Tak Terkirim',
          title: 'Untuk Anak Kecil yang Masih Tinggal di Dalam Diri',
          readTime: '2 menit baca',
          body: [
            'Saat merasa cemas secara berlebihan atau sangat takut ditinggalkan, terkadang yang sedang berbicara bukan diri kita yang dewasa hari ini, melainkan bagian kecil di masa lalu yang dulu kurang merasa aman.',
            'Ia tidak sedang mencoba menyulitkanmu. Ia hanya mengingat cara lama untuk meminta perhatian dan perlindungan.',
            'Hari ini, kamu sudah memiliki kemampuan yang dulu belum ia miliki: kemampuan untuk menemani dirimu sendiri dengan sabar.'
          ],
          question: 'Kalimat menenangkan apa yang paling ingin didengar oleh dirimu di masa kecil?'
        },
        {
          id: 'a16',
          category: 'Temu Makna',
          title: 'Kita Tidak Harus Sembuh Total untuk Mulai Hidup',
          readTime: '3 menit baca',
          body: [
            'Sering kita menunda kebahagiaan sampai semua masalah beres, semua luka menutup sempurna, dan semua keraguan hilang tak bersisa.',
            'Tetapi jika kita menunggu hingga benar-benar tanpa retak, kapan kita akan sempat menikmati perjalanan ini? Banyak hal indah justru tumbuh berdampingan dengan bagian diri yang masih belajar.',
            'Hidup boleh dimulai pelan-pelan hari ini—dengan segala ketidaksempurnaan yang jujur ini.'
          ],
          question: 'Hal baik sederhana apa yang tidak perlu menunggu kamu “sempurna” dulu?'
        }
      ];

      const COMMUNITY_ECHOES = [
        {
          quote: '“Baru pertama kali ikut Lingkar Cerita dan rasanya lega sekali—tidak ada yang buru-buru menasihati, hanya didengarkan dengan tenang.”',
          by: 'Anggota Lingkar Cerita'
        },
        {
          quote: '“Program Surat untuk Diri membuatku akhirnya menuliskan hal yang bertahun-tahun cuma berputar di kepala.”',
          by: 'Peserta Ruang Rasa'
        },
        {
          quote: '“Suasananya tidak sok bijak. Seperti duduk sore bareng teman-teman yang sama-sama masih belajar memahami hidup.”',
          by: 'Sahabat Reksarasa'
        }
      ];

      /* =====================================================================
       * 3. IDENTITAS LOGO RUANG REKSARASA (Vektor Tajam Presisi)
       * ID unik mencegah benturan gradasi/clipPath antar instance SVG.
       * ===================================================================== */
      let __rrSvgSeq = 0;

      function getLotusIconSvg() {
        const p = `rrI${++__rrSvgSeq}`;
        return `
          <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full block" role="img" aria-label="Logo Ruang Reksarasa">
            <defs>
              <radialGradient id="${p}Bg" cx="50%" cy="42%" r="60%">
                <stop offset="0%" stop-color="#144937"/>
                <stop offset="68%" stop-color="#092A20"/>
                <stop offset="100%" stop-color="#041913"/>
              </radialGradient>
              <linearGradient id="${p}Gold" x1="12" y1="10" x2="108" y2="112" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#B0843A"/>
                <stop offset="30%" stop-color="#F2DFAA"/>
                <stop offset="56%" stop-color="#C99D4A"/>
                <stop offset="82%" stop-color="#ECD495"/>
                <stop offset="100%" stop-color="#9A712E"/>
              </linearGradient>
              <linearGradient id="${p}LeafCream" x1="60" y1="48" x2="60" y2="96" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#F5E9CA"/>
                <stop offset="100%" stop-color="#CFB479"/>
              </linearGradient>
              <linearGradient id="${p}FlameGold" x1="60" y1="40" x2="60" y2="75" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#F7E3A0"/>
                <stop offset="55%" stop-color="#D4A244"/>
                <stop offset="100%" stop-color="#9C6E24"/>
              </linearGradient>
              <radialGradient id="${p}Bead" cx="35%" cy="32%" r="68%">
                <stop offset="0%" stop-color="#FFF0BF"/>
                <stop offset="58%" stop-color="#D6A951"/>
                <stop offset="100%" stop-color="#8C6321"/>
              </radialGradient>
              <clipPath id="${p}Clip">
                <circle cx="60" cy="60" r="56"/>
              </clipPath>
            </defs>

            <circle cx="60" cy="60" r="56" fill="url(#${p}Bg)"/>
            <g clip-path="url(#${p}Clip)" opacity="0.5">
              <path d="M-4 28 C12 22 18 34 28 31 C34 29 36 40 24 44 C15 47 8 42 -4 48 Z" fill="#184C3B"/>
              <path d="M124 28 C108 22 102 34 92 31 C86 29 84 40 96 44 C105 47 112 42 124 48 Z" fill="#184C3B"/>
              <path d="M36 116 L46 106 L52 106 L56 99 L64 99 L68 106 L74 106 L84 116 Z" fill="#164636"/>
            </g>

            <circle cx="60" cy="60" r="56" stroke="url(#${p}Gold)" stroke-width="2.4"/>

            <path d="M51 22.8 A38 38 0 0 0 51 97.2" stroke="url(#${p}LeafCream)" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M69 22.8 A38 38 0 0 1 69 97.2" stroke="url(#${p}LeafCream)" stroke-width="2.6" stroke-linecap="round"/>
            <circle cx="60" cy="21" r="3.2" fill="url(#${p}Bead)"/>
            <circle cx="60" cy="99" r="3.2" fill="url(#${p}Bead)"/>

            <path d="M35.5 64 C37 42 47 32 60 32 C73 32 83 42 84.5 64 C80.5 47 72 36 60 36 C48 36 39.5 47 35.5 64 Z" fill="url(#${p}Gold)"/>
            <path d="M43 66 C45 50 51.5 42 60 42 C68.5 42 75 50 77 66 C73.5 53.5 68 45.5 60 45.5 C52 45.5 46.5 53.5 43 66 Z" fill="url(#${p}FlameGold)"/>

            <path d="M60 44 C64.5 53 70 59.5 67 68 C65.2 72.5 62.6 74.5 60 76 C57.4 74.5 54.8 72.5 53 68 C50 59.5 55.5 53 60 44 Z" fill="url(#${p}FlameGold)"/>
            <path d="M60 58 C62.3 63.2 63.2 67.2 60 72.2 C56.8 67.2 57.7 63.2 60 58 Z" fill="#0A2B21"/>

            <path d="M58.5 91.5 C54 81.5 42 79 31 64.5 C34 80.5 46.5 84.5 58.5 91.5 Z" fill="url(#${p}LeafCream)"/>
            <path d="M57.6 86 C51 77.5 40 75 34.5 68.5" stroke="#0A2B21" stroke-width="1.9" stroke-linecap="round"/>
            <path d="M61.5 91.5 C66 81.5 78 79 89 64.5 C86 80.5 73.5 84.5 61.5 91.5 Z" fill="url(#${p}LeafCream)"/>
            <path d="M62.4 86 C69 77.5 80 75 85.5 68.5" stroke="#0A2B21" stroke-width="1.9" stroke-linecap="round"/>
          </svg>
        `;
      }

      try {
        if (typeof window !== 'undefined') window.__rrGetFallbackIconSvg = getLotusIconSvg;
        if (typeof globalThis !== 'undefined') globalThis.__rrGetFallbackIconSvg = getLotusIconSvg;
      } catch (e) {}

      // Tangani kegagalan muat gambar logo pada capture phase tanpa bergantung pada inline onerror
      function handleLogoImageError(event) {
        const target = event.target;
        if (!target || String(target.tagName).toUpperCase() !== 'IMG') return;
        const isManagedLogo = target.hasAttribute('data-rr-logo-fallback') || target.getAttribute('alt') === 'Ruang Reksarasa';
        if (!isManagedLogo || !target.parentNode) return;
        if (target.dataset && target.dataset.rrFallbackApplied === '1') return;
        if (target.dataset) target.dataset.rrFallbackApplied = '1';
        target.onerror = null;
        const fallbackClass = target.getAttribute('data-rr-class') || 'w-full h-full';
        const wrapper = document.createElement('span');
        wrapper.className = `block ${fallbackClass}`;
        wrapper.innerHTML = getLotusIconSvg();
        if (typeof target.replaceWith === 'function') {
          target.replaceWith(wrapper);
        } else {
          target.parentNode.replaceChild(wrapper, target);
        }
      }
      document.addEventListener('error', handleLogoImageError, true);

      function emblemSvg(className = 'w-full h-full') {
        const safeClass = escapeHtml(className);
        const logoUrl = (BRAND_LOGO_IMAGE_URL || '').trim();
        if (logoUrl) {
          return `<img src="${escapeHtml(logoUrl)}" alt="Ruang Reksarasa" data-rr-logo-fallback="1" data-rr-class="${safeClass}" class="${safeClass} rounded-full object-cover border border-gold/60" />`;
        }
        return `<span class="block ${safeClass}">${getLotusIconSvg()}</span>`;
      }

      function heroMandalaSvg() {
        const p = `rrH${++__rrSvgSeq}`;
        return `
          <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full select-none block" role="img" aria-label="Lambang Ruang Reksarasa — Merawat Rasa, Memperluas Kesadaran, Memaknai Kehidupan">
            <defs>
              <radialGradient id="${p}Bg" cx="50%" cy="38%" r="64%">
                <stop offset="0%" stop-color="#17523E"/>
                <stop offset="56%" stop-color="#0B2E23"/>
                <stop offset="100%" stop-color="#041913"/>
              </radialGradient>
              <radialGradient id="${p}AuraGlow" cx="50%" cy="38%" r="48%">
                <stop offset="0%" stop-color="#E7C879" stop-opacity="0.22"/>
                <stop offset="65%" stop-color="#C79F52" stop-opacity="0.05"/>
                <stop offset="100%" stop-color="#09261D" stop-opacity="0"/>
              </radialGradient>
              <linearGradient id="${p}Ring" x1="20" y1="16" x2="340" y2="344" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#A67B33"/>
                <stop offset="28%" stop-color="#F5E5B8"/>
                <stop offset="52%" stop-color="#C79944"/>
                <stop offset="78%" stop-color="#F0D89B"/>
                <stop offset="100%" stop-color="#8F6728"/>
              </linearGradient>
              <linearGradient id="${p}Cream" x1="180" y1="74" x2="180" y2="212" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#F7EBD0"/>
                <stop offset="100%" stop-color="#CEB073"/>
              </linearGradient>
              <linearGradient id="${p}Flame" x1="180" y1="88" x2="180" y2="162" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#FBE9B2"/>
                <stop offset="55%" stop-color="#D7A443"/>
                <stop offset="100%" stop-color="#9A6C22"/>
              </linearGradient>
              <linearGradient id="${p}TextGold" x1="80" y1="240" x2="280" y2="278" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#DFC48A"/>
                <stop offset="48%" stop-color="#F6EAD0"/>
                <stop offset="100%" stop-color="#CFA95F"/>
              </linearGradient>
              <radialGradient id="${p}GoldSphere" cx="35%" cy="32%" r="68%">
                <stop offset="0%" stop-color="#FFF2C6"/>
                <stop offset="56%" stop-color="#D6A951"/>
                <stop offset="100%" stop-color="#8B611E"/>
              </radialGradient>
              <clipPath id="${p}Clip">
                <circle cx="180" cy="180" r="168"/>
              </clipPath>
            </defs>

            <circle cx="180" cy="180" r="176" stroke="#C79F52" stroke-opacity="0.18" stroke-width="1" stroke-dasharray="3 6"/>
            <circle cx="180" cy="180" r="168" fill="url(#${p}Bg)"/>
            <circle cx="180" cy="150" r="142" fill="url(#${p}AuraGlow)"/>

            <g clip-path="url(#${p}Clip)" opacity="0.58">
              <path d="M-2 78 C24 68 34 86 52 80 C68 74 72 95 54 102 C36 109 22 98 -2 110 Z" fill="#174B3A"/>
              <path d="M-2 106 C20 96 42 112 58 106 C70 102 74 118 58 124 C40 130 22 122 -2 134 Z" fill="#123F30"/>
              <path d="M362 78 C336 68 326 86 308 80 C292 74 288 95 306 102 C324 109 338 98 362 110 Z" fill="#174B3A"/>
              <path d="M362 106 C340 96 318 112 302 106 C290 102 286 118 302 124 C320 130 338 122 362 134 Z" fill="#123F30"/>
              <path d="M126 350 L144 334 L154 334 L160 322 L168 322 L173 309 L177 309 L180 296 L183 309 L187 309 L192 322 L200 322 L206 334 L216 334 L234 350 Z" fill="#144434"/>
              <path d="M52 346 C80 322 100 336 126 322 C136 317 148 336 130 348 Z" fill="#113B2D"/>
              <path d="M308 346 C280 322 260 336 234 322 C224 317 212 336 230 348 Z" fill="#113B2D"/>
              <path d="M180 318 C164 334 150 336 144 348 L216 348 C210 336 196 334 180 318 Z" fill="#0E3327"/>
            </g>

            <circle cx="180" cy="180" r="168" stroke="url(#${p}Ring)" stroke-width="4.2"/>
            <circle cx="180" cy="180" r="163" stroke="#E8CF92" stroke-opacity="0.22" stroke-width="0.9"/>

            <g id="breathAura" class="animate-slow-breathe">
              <path d="M167 48.5 A74 74 0 0 0 167 195.5" stroke="url(#${p}Cream)" stroke-width="4.5" stroke-linecap="round"/>
              <path d="M193 48.5 A74 74 0 0 1 193 195.5" stroke="url(#${p}Cream)" stroke-width="4.5" stroke-linecap="round"/>
              <circle cx="180" cy="46.5" r="5.6" fill="url(#${p}GoldSphere)"/>
              <circle cx="180" cy="197.5" r="5.6" fill="url(#${p}GoldSphere)"/>

              <path d="M132 132 C135 88 154 67 180 67 C206 67 225 88 228 132 C220 96 204 75 180 75 C156 75 140 96 132 132 Z" fill="url(#${p}Ring)"/>
              <path d="M146 138 C150 104 162 88 180 88 C198 88 210 104 214 138 C207 110 196 95 180 95 C164 95 153 110 146 138 Z" fill="url(#${p}Flame)"/>

              <g class="rr-flame-anim">
                <path d="M180 92 C189 111 200 124 194 142 C190 151 185 155 180 158 C175 155 170 151 166 142 C160 124 171 111 180 92 Z" fill="url(#${p}Flame)"/>
                <path d="M180 122 C184.6 133 186.2 141.5 180 151 C173.8 141.5 175.4 133 180 122 Z" fill="#0B2D22"/>
              </g>

              <path d="M177 187 C168 167 146 162 124 133 C129 164 154 172 177 187 Z" fill="url(#${p}Cream)"/>
              <path d="M175.2 177 C163 159 143 154 130.5 141" stroke="#0B2D22" stroke-width="3.6" stroke-linecap="round"/>

              <path d="M183 187 C192 167 214 162 236 133 C231 164 206 172 183 187 Z" fill="url(#${p}Cream)"/>
              <path d="M184.8 177 C197 159 217 154 229.5 141" stroke="#0B2D22" stroke-width="3.6" stroke-linecap="round"/>
            </g>

            <line x1="74" y1="223" x2="122" y2="223" stroke="url(#${p}Ring)" stroke-width="1.3"/>
            <text x="180" y="229" text-anchor="middle" fill="url(#${p}TextGold)" font-family="'Cormorant Garamond', Georgia, serif" font-size="21" font-weight="500" letter-spacing="8">RUANG</text>
            <line x1="238" y1="223" x2="286" y2="223" stroke="url(#${p}Ring)" stroke-width="1.3"/>

            <text x="180" y="266" text-anchor="middle" fill="url(#${p}TextGold)" font-family="'Cormorant Garamond', Georgia, serif" font-size="37" font-weight="600" letter-spacing="4.6">REKSARASA</text>

            <text x="180" y="284" text-anchor="middle" fill="#EAE2CE" fill-opacity="0.90" font-family="'Plus Jakarta Sans', sans-serif" font-size="7.15" font-weight="400" letter-spacing="0.88">MERAWAT RASA &#183; MEMPERLUAS KESADARAN &#183; MEMAKNAI KEHIDUPAN</text>

            <line x1="126" y1="306" x2="159" y2="306" stroke="url(#${p}Ring)" stroke-width="1" stroke-opacity="0.85"/>
            <g transform="translate(180, 306)">
              <path d="M0 -11 C4 -4 4 2 0 7 C-4 2 -4 -4 0 -11 Z" fill="url(#${p}Ring)"/>
              <path d="M-1 6 C-6 2 -11 -2 -13 -7 C-7 -5 -3 -1 -1 6 Z" fill="url(#${p}Cream)"/>
              <path d="M1 6 C6 2 11 -2 13 -7 C7 -5 3 -1 1 6 Z" fill="url(#${p}Cream)"/>
              <path d="M-2 7 C-9 6 -15 3 -18 -1 C-11 -1 -5 2 -2 7 Z" stroke="url(#${p}Ring)" stroke-width="0.9" fill="none"/>
              <path d="M2 7 C9 6 15 3 18 -1 C11 -1 5 2 2 7 Z" stroke="url(#${p}Ring)" stroke-width="0.9" fill="none"/>
            </g>
            <line x1="201" y1="306" x2="234" y2="306" stroke="url(#${p}Ring)" stroke-width="1" stroke-opacity="0.85"/>
          </svg>
        `;
      }

      function ornamentDividerSvg() {
        return `
          <div class="flex items-center justify-center gap-3 my-6 text-gold/85" aria-hidden="true">
            <span class="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-gold/[0.55]"></span>
            <svg class="w-8 h-5" viewBox="0 0 36 22" fill="none" stroke="currentColor" stroke-width="1.2">
              <path d="M18 2C21.2 7.2 21.2 11.8 18 17C14.8 11.8 14.8 7.2 18 2Z" fill="currentColor" fill-opacity="0.22"/>
              <path d="M17 16.5C12.5 13 8.8 10 6.5 6C11.5 8 15 11.5 17 16.5Z" fill="currentColor" fill-opacity="0.14"/>
              <path d="M19 16.5C23.5 13 27.2 10 29.5 6C24.5 8 21 11.5 19 16.5Z" fill="currentColor" fill-opacity="0.14"/>
              <circle cx="18" cy="19" r="1.2" fill="currentColor"/>
            </svg>
            <span class="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-gold/[0.55]"></span>
          </div>
        `;
      }

      const ICONS = {
        home: '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.5 10.8 12 4l8.5 6.8V19a1.5 1.5 0 0 1-1.5 1.5h-4.5v-5.2a2.5 2.5 0 0 0-5 0v5.2H5A1.5 1.5 0 0 1 3.5 19v-8.2Z"/></svg>',
        cermin: '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="10.5" r="6.5"/><path stroke-linecap="round" d="M8.5 20.5h7M12 17v3.5M10 8.5a2.8 2.8 0 0 1 2.5-1.5"/></svg>',
        peta: '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8.5"/><polygon points="10.2,10.2 15.8,8.2 13.8,13.8 8.2,15.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
        daily: '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 3v2m0 14v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M3 12h2m14 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/></svg>',
        jurnal: '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 4.5h11.5A2.5 2.5 0 0 1 19 7v12.5H7.5A2.5 2.5 0 0 1 5 17V4.5Z"/><path stroke-linecap="round" d="M9 9h6m-6 3.5h6m-6 3.5h3.5"/></svg>',
        surat: '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 7 7.5 6 7.5-6"/></svg>',
        aksara: '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.5C10 5 7 4.5 4 5.5v13c3-1 6-.5 8 1 2-1.5 5-2 8-1v-13c-3-1-6-.5-8 1Zm0 0v13"/></svg>',
        komunitas: '<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="8.5" r="3"/><circle cx="16.5" cy="9.5" r="2.5"/><path stroke-linecap="round" d="M3.5 18.5c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M14.5 14.5c2.2 0 4.2 1.2 5 3.8"/></svg>',
        arrowRight: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6"/></svg>',
        arrowLeft: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m6-6-6 6 6 6"/></svg>',
        copy: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path stroke-linecap="round" d="M5.5 15.5H5a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 5 3.5h9A1.5 1.5 0 0 1 15.5 5v.5"/></svg>',
        download: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14"/></svg>',
        trash: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 7h15M9.5 4h5m-8 3 1 12.5a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5L17.5 7"/></svg>',
        edit: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z"/></svg>',
        close: '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" d="m6 6 12 12M18 6 6 18"/></svg>',
        share: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path stroke-linecap="round" d="m8.2 10.8 7.6-4.1m-7.6 6.5 7.6 4.1"/></svg>',
        bookmark: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4L5.5 20V5.5a1 1 0 0 1 1-1Z"/></svg>',
        bookmarkFilled: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-4L5.5 20V5.5a1 1 0 0 1 1-1Z"/></svg>',
        search: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="6.5"/><path stroke-linecap="round" d="m16 16 4 4"/></svg>',
        check: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
        sun: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2.5v2m0 15v2M4.5 4.5l1.4 1.4m12.2 12.2 1.4 1.4M2.5 12h2m15 0h2M4.5 19.5l1.4-1.4m12.2-12.2 1.4-1.4"/></svg>',
        moon: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/></svg>'
      };

      const HOME_MOOD_WHISPERS = {
        'Tenang': 'Ketenangan hari ini layak dirawat dengan jeda yang hangat.',
        'Bersyukur': 'Syukur yang jujur sering lahir dari hal-hal kecil yang sempat kita sadari.',
        'Lelah': 'Tidak apa-apa jika hari ini terasa berat. Kamu boleh melambat sejenak di sini.',
        'Gelisah': 'Saat pikiran terlalu ramai, menuliskannya satu per satu membantu meredakan riuhnya.',
        'Bingung': 'Tidak semua hal harus segera jelas hari ini. Duduk bersama kebingungan pun bagian dari jalan.',
        'Berharap': 'Rawat harapan itu pelan-pelan, tanpa terlalu menekan dirimu tentang kapan ia tiba.'
      };

      /* =====================================================================
       * 4. STATE & PENYIMPANAN LOKAL (PRIVAT DI PERANGKAT)
       * ===================================================================== */
      function buildInitialState() {
        const now = new Date();
        const yesterday = new Date(now.getTime() - 86400000);
        return {
          theme: 'light',
          readerSize: 'md',
          welcomeDismissed: false,
          visitorName: '',
          quoteIdx: 0,
          cermin: {
            answers: {},
            notes: {},
            completedAt: null
          },
          peta: {
            notes: {},
            selectedNode: 'terjadi'
          },
          daily: {
            entries: {}
          },
          journals: [
            {
              id: 'sample_jrn_1',
              isSample: true,
              title: 'Sore yang akhirnya melambat',
              emotion: 'Tenang',
              body: 'Hari ini aku mencoba tidak membuka ponsel selama tiga puluh menit pertama setelah pulang. Rasanya sempat canggung karena terbiasa ramai, tetapi setelah beberapa menit, pundakku terasa sedikit lebih ringan.\n\nAku tidak harus menyelesaikan semuanya malam ini.',
              createdAt: yesterday.toISOString(),
              updatedAt: yesterday.toISOString()
            }
          ],
          letters: [
            {
              id: 'sample_ltr_1',
              isSample: true,
              recipient: 'Untuk diriku sendiri',
              title: 'Terima kasih sudah bertahan sejauh ini',
              body: 'Barangkali aku terlalu jarang berterima kasih kepadamu. Selama beberapa bulan terakhir kamu terus mencoba berjalan meski beberapa hari terasa membingungkan.\n\nTidak apa-apa untuk melambat. Kamu tidak harus selalu tahu jawabannya sekarang.',
              createdAt: yesterday.toISOString(),
              updatedAt: yesterday.toISOString()
            }
          ],
          bookmarks: ['a01']
        };
      }

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return buildInitialState();
          const parsed = JSON.parse(raw);
          const base = buildInitialState();
          return {
            ...base,
            ...parsed,
            cermin: {
              answers: (parsed.cermin && parsed.cermin.answers) || {},
              notes: (parsed.cermin && parsed.cermin.notes) || {},
              completedAt: (parsed.cermin && parsed.cermin.completedAt) || null
            },
            peta: {
              notes: (parsed.peta && parsed.peta.notes) || {},
              selectedNode: (parsed.peta && parsed.peta.selectedNode) || 'terjadi'
            },
            daily: {
              entries: (parsed.daily && parsed.daily.entries) || {}
            },
            journals: Array.isArray(parsed.journals) ? parsed.journals : base.journals,
            letters: Array.isArray(parsed.letters) ? parsed.letters : base.letters,
            bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : base.bookmarks
          };
        } catch (err) {
          return buildInitialState();
        }
      }

      let state = loadState();

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (err) {
          showToast('Ruang penyimpanan perangkat penuh atau dibatasi.');
        }
      }

      const ui = {
        route: 'home',
        cerminStep: 'intro', // 'intro' | number(0..9) | 'review' | 'result'
        dailyTab: 'today',   // 'today' | 'archive'
        journalTab: 'write', // 'write' | 'archive'
        journalEditingId: null,
        journalSearch: '',
        journalFilterEmotion: 'Semua',
        journalSavedInvite: false,
        journalPreselectEmotion: null,
        suratTab: 'write',   // 'write' | 'archive'
        suratEditingId: null,
        suratRecipient: LETTER_RECIPIENTS[0].id,
        aksaraCategory: 'Semua',
        aksaraSearch: '',
        aksaraOnlyBookmarks: false,
        breathActive: false,
        breathTimer: null,
        breathSession: 0,
        petaPreviewSample: false,
        petaDrafts: {},
        homeMood: ''
      };

      /* =====================================================================
       * 5. HELPER UMUM & KEAMANAN
       * ===================================================================== */
      function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function uid(prefix) {
        return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
      }

      function formatDateID(iso) {
        try {
          const d = iso ? new Date(iso) : new Date();
          return d.toLocaleDateString('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          });
        } catch (e) {
          return '';
        }
      }

      function formatShortDateID(iso) {
        try {
          const d = iso ? new Date(iso) : new Date();
          return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
        } catch (e) {
          return '';
        }
      }

      function getGreetingWIB() {
        const hour = new Date().getHours();
        if (hour >= 4 && hour < 11) return 'Selamat pagi';
        if (hour >= 11 && hour < 15) return 'Selamat siang';
        if (hour >= 15 && hour < 18) return 'Selamat sore';
        return 'Selamat malam';
      }

      function getTodayDailyQuestion() {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 0);
        const diff = now - start;
        const dayOfYear = Math.floor(diff / 86400000);
        return DAILY_QUESTIONS[Math.abs(dayOfYear) % DAILY_QUESTIONS.length];
      }

      function isWhatsappConfigured() {
        return Boolean(WHATSAPP_COMMUNITY_URL && /^https?:\/\//i.test(WHATSAPP_COMMUNITY_URL));
      }

      function showToast(msg) {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        const el = document.createElement('div');
        el.className = 'pointer-events-auto rounded-full bg-forest text-ivory px-5 py-2.5 shadow-sanctuary border border-gold/40 text-[12.5px] flex items-center gap-2.5 animate-fade-rise';
        el.innerHTML = `<span class="text-gold-light">${ICONS.check}</span><span>${escapeHtml(msg)}</span>`;
        container.appendChild(el);
        setTimeout(() => {
          el.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
          el.style.opacity = '0';
          el.style.transform = 'translateY(-8px)';
          setTimeout(() => el.remove(), 380);
        }, 2800);
      }

      function copyText(text, successMsg = 'Berhasil disalin ke papan klip.') {
        const fallbackCopy = () => {
          try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            ta.setSelectionRange(0, text.length);
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            if (ok) showToast(successMsg);
            else showToast('Silakan salin teks secara manual.');
          } catch (e) {
            showToast('Peramban tidak mengizinkan penyalinan otomatis.');
          }
        };

        // Utamakan execCommand di lingkungan iframe agar andal, lalu fallback ke Clipboard API
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          ta.select();
          ta.setSelectionRange(0, text.length);
          const ok = document.execCommand('copy');
          document.body.removeChild(ta);
          if (ok) {
            showToast(successMsg);
            return;
          }
        } catch (e) {}

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(text).then(
            () => showToast(successMsg),
            fallbackCopy
          );
        } else {
          fallbackCopy();
        }
      }

      function downloadTextFile(filename, content) {
        try {
          const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          showToast('Berkas berhasil diunduh.');
        } catch (e) {
          showToast('Gagal mengunduh berkas di perangkat ini.');
        }
      }

      function applyTheme() {
        const mode = state.theme === 'dark' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', mode);
        const deskLabel = document.getElementById('themeToggleDesktopLabel');
        const deskIcon = document.getElementById('themeToggleDesktopIcon');
        const mobBtn = document.getElementById('themeToggleMobile');
        const heroBtn = document.getElementById('heroThemeToggle');
        const readerBtn = document.getElementById('readerThemeToggle');
        if (deskLabel) deskLabel.textContent = mode === 'dark' ? 'Mode Siang Teduh' : 'Mode Malam Hening';
        if (deskIcon) deskIcon.innerHTML = mode === 'dark' ? ICONS.sun : ICONS.moon;
        if (mobBtn) {
          mobBtn.innerHTML = mode === 'dark' ? ICONS.sun : ICONS.moon;
          mobBtn.setAttribute('title', mode === 'dark' ? 'Ganti ke Siang Teduh' : 'Ganti ke Malam Hening');
        }
        if (heroBtn) {
          heroBtn.innerHTML = `${mode === 'dark' ? ICONS.sun : ICONS.moon}<span>${mode === 'dark' ? 'Nuansa Siang Teduh' : 'Nuansa Malam Hening'}</span>`;
        }
        if (readerBtn) {
          readerBtn.innerHTML = mode === 'dark' ? ICONS.sun : ICONS.moon;
          readerBtn.setAttribute('title', mode === 'dark' ? 'Ganti ke Siang Teduh' : 'Ganti ke Malam Hening');
        }
      }

      function toggleTheme() {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        saveState();
        applyTheme();
        showToast(state.theme === 'dark' ? 'Beralih ke Mode Malam Hening.' : 'Beralih ke Mode Siang Teduh.');
      }

      function closeModal() {
        const root = document.getElementById('modalRoot');
        if (root) root.innerHTML = '';
      }

      function openConfirmModal({ title, message, confirmLabel = 'Ya, lanjutkan', danger = false, onConfirm }) {
        const root = document.getElementById('modalRoot');
        if (!root) return;
        root.innerHTML = `
          <div class="fixed inset-0 bg-forest-deep/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-rise" data-action="close-modal-bg">
            <div class="bg-ivory w-full max-w-md rounded-3xl shadow-sanctuary p-6 sm:p-7 border border-gold/25">
              <h3 class="font-serif text-[28px] text-forest leading-tight mb-2">${escapeHtml(title)}</h3>
              <p class="text-[13.5px] text-charcoal-soft leading-relaxed mb-6">${escapeHtml(message)}</p>
              <div class="flex items-center justify-end gap-2.5">
                <button data-action="close-modal" class="px-4 py-2.5 rounded-full bg-cream text-sage-dark hover:text-forest text-[12.5px] font-medium transition-colors">Batal</button>
                <button id="confirmActionBtn" class="px-5 py-2.5 rounded-full text-[12.5px] font-medium transition-colors ${danger ? 'bg-[#8F4B3E] hover:bg-[#7A3D31] text-[#FAF5EC]' : 'bg-forest hover:bg-forest-soft text-ivory'}">${escapeHtml(confirmLabel)}</button>
              </div>
            </div>
          </div>
        `;
        const btn = document.getElementById('confirmActionBtn');
        if (btn) {
          btn.addEventListener('click', () => {
            closeModal();
            if (typeof onConfirm === 'function') onConfirm();
          });
        }
      }

      /* =====================================================================
       * 6. NAVIGASI & KERANGKA HALAMAN
       * ===================================================================== */
      function navigate(route) {
        stopBreathExercise();
        ui.route = route;
        if (route === 'cermin') {
          const answeredCount = Object.keys(state.cermin.answers).length;
          if (state.cermin.completedAt) ui.cerminStep = 'result';
          else if (answeredCount > 0 && ui.cerminStep === 'intro') ui.cerminStep = 'intro';
        }
        renderNavigation();
        renderMain();
        renderFooter();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      function renderNavigation() {
        const navBtnHtml = (id, label, iconKey, badge = '') => {
          const active = ui.route === id;
          return `
            <button data-nav="${id}" class="w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-[13px] transition-all ${
              active
                ? 'bg-forest text-ivory font-medium shadow-sm'
                : 'text-sage-dark hover:bg-cream/80 hover:text-forest'
            }">
              <span class="flex items-center gap-2.5 min-w-0">
                <span class="shrink-0 ${active ? 'text-gold-light' : 'text-gold-muted'}">${ICONS[iconKey]}</span>
                <span class="truncate">${escapeHtml(label)}</span>
              </span>
              ${badge ? `<span class="text-[10px] px-2 py-0.5 rounded-full shrink-0 ${active ? 'bg-ivory/15 text-ivory' : 'bg-cream text-gold-muted'}">${escapeHtml(badge)}</span>` : ''}
            </button>
          `;
        };

        const mainEl = document.getElementById('desktopNavMain');
        const writeEl = document.getElementById('desktopNavWrite');
        const commEl = document.getElementById('desktopNavCommunity');
        const mobEl = document.getElementById('mobileBottomNav');

        if (mainEl) {
          mainEl.innerHTML = [
            navBtnHtml('home', 'Beranda', 'home'),
            navBtnHtml('cermin', 'Cermin Diri', 'cermin', state.cermin.completedAt ? 'Hasil' : '10'),
            navBtnHtml('peta', 'Peta Diri', 'peta', state.cermin.completedAt ? 'Terbuka' : ''),
            navBtnHtml('daily', 'Pertanyaan Hari Ini', 'daily')
          ].join('');
        }
        if (writeEl) {
          writeEl.innerHTML = [
            navBtnHtml('jurnal', 'Jurnal Rasa', 'jurnal', state.journals.length ? String(state.journals.length) : ''),
            navBtnHtml('surat', 'Surat Tak Terkirim', 'surat', state.letters.length ? String(state.letters.length) : '')
          ].join('');
        }
        if (commEl) {
          commEl.innerHTML = [
            navBtnHtml('aksara', 'Aksara Rasa', 'aksara'),
            navBtnHtml('komunitas', 'Ruang Cerita', 'komunitas')
          ].join('');
        }

        if (mobEl) {
          const items = [
            { id: 'home', label: 'Beranda', icon: 'home', match: ['home', 'daily'] },
            { id: 'cermin', label: 'Cermin', icon: 'cermin', match: ['cermin', 'peta'] },
            { id: 'jurnal', label: 'Jurnal', icon: 'jurnal', match: ['jurnal', 'surat'] },
            { id: 'aksara', label: 'Aksara', icon: 'aksara', match: ['aksara'] },
            { id: 'komunitas', label: 'Komunitas', icon: 'komunitas', match: ['komunitas'] }
          ];
          mobEl.innerHTML = `
            <div class="grid grid-cols-5 gap-1 max-w-lg mx-auto">
              ${items.map(it => {
                const active = it.match.includes(ui.route);
                return `
                  <button data-nav="${it.id}" class="flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-colors ${
                    active ? 'text-forest bg-cream/70 font-medium' : 'text-charcoal-muted hover:text-forest'
                  }">
                    <span class="${active ? 'text-gold-muted' : ''}">${ICONS[it.icon]}</span>
                    <span class="text-[10.5px] mt-1 leading-none">${escapeHtml(it.label)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          `;
        }
      }

      function renderFooter() {
        const footer = document.getElementById('appFooter');
        if (!footer) return;
        footer.innerHTML = `
          <div class="border-t border-sage-dark/[0.12] pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-charcoal-muted">
            <div class="space-y-1">
              <p class="font-serif italic text-[17px] text-forest">“Tidak semua pertanyaan harus segera dijawab.”</p>
              <p>Ambil jeda. Dengarkan dirimu. &mdash; <span class="tracking-[0.12em] uppercase text-[10.5px] text-gold-muted">Ruang Reksarasa</span></p>
            </div>
            <div class="flex flex-wrap items-center gap-4 text-[12px]">
              <button data-action="open-philosophy" class="hover:text-forest transition-colors">Filosofi</button>
              <button data-nav="peta" class="hover:text-forest transition-colors">Peta Diri</button>
              <button data-nav="komunitas" class="hover:text-forest transition-colors">Ruang Cerita</button>
              <button data-action="open-privacy" class="hover:text-forest transition-colors">Privasi &amp; Data Lokal</button>
            </div>
          </div>
        `;
      }

      function renderMain() {
        const main = document.getElementById('mainContent');
        if (!main) return;
        let html = '';
        switch (ui.route) {
          case 'home': html = viewHome(); break;
          case 'cermin': html = viewCermin(); break;
          case 'peta': html = viewPeta(); break;
          case 'daily': html = viewDaily(); break;
          case 'jurnal': html = viewJurnal(); break;
          case 'surat': html = viewSurat(); break;
          case 'aksara': html = viewAksara(); break;
          case 'komunitas': html = viewKomunitas(); break;
          default: html = viewHome();
        }
        main.innerHTML = `<div class="animate-fade-rise">${html}</div>`;
      }

      /* =====================================================================
       * 7. MODUL 1: HOME / RUANG JEDA
       * ===================================================================== */
      function viewHome() {
        const greeting = getGreetingWIB();
        const todayQ = getTodayDailyQuestion();
        const todayAnswered = Boolean(state.daily.entries && state.daily.entries[todayQ.id]);
        const quoteLen = PHILOSOPHICAL_QUOTES.length;
        const safeQuoteIdx = quoteLen ? (((Number(state.quoteIdx) || 0) % quoteLen) + quoteLen) % quoteLen : 0;
        const quote = PHILOSOPHICAL_QUOTES[safeQuoteIdx];
        const hasCerminResult = Boolean(state.cermin.completedAt);
        const namePart = state.visitorName ? `, ${escapeHtml(state.visitorName)}` : '';
        const quickMoods = ['Tenang', 'Bersyukur', 'Lelah', 'Gelisah', 'Bingung', 'Berharap'];

        return `
          ${!state.welcomeDismissed ? `
            <section class="mb-6 rounded-2xl bg-cream/[0.78] hairline px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="space-y-1">
                <p class="text-[11px] uppercase tracking-[0.18em] text-gold-muted font-medium">Singgah Tanpa Syarat</p>
                <p class="text-[13.5px] text-charcoal-soft leading-relaxed">
                  Tidak perlu mendaftar atau masuk akun untuk berada di sini. Semua tulisan dan refleksimu tersimpan pribadi hanya di perangkat ini.
                </p>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <button data-action="open-name-prompt" class="px-3.5 py-2 rounded-full bg-ivory hairline text-[12px] text-forest hover:bg-forest hover:text-ivory transition-colors">
                  Sapa dengan nama
                </button>
                <button data-action="dismiss-welcome" class="p-2 rounded-full text-charcoal-muted hover:text-forest hover:bg-ivory/70 transition-colors" aria-label="Tutup sambutan">
                  ${ICONS.close}
                </button>
              </div>
            </section>
          ` : ''}

          <section class="rounded-[2rem] forest-backdrop text-ivory p-7 sm:p-11 lg:p-12 relative overflow-hidden shadow-sanctuary border border-gold/25">
            <div class="absolute -left-20 -bottom-24 w-72 h-72 rounded-full border border-gold/10 pointer-events-none"></div>
            <div class="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center relative z-10">
              <div class="lg:col-span-7 space-y-5">
                <div class="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-gold-light">
                  <span class="w-5 h-px bg-gold/70"></span>
                  <span>${greeting}${namePart}</span>
                </div>

                <h1 class="font-serif text-[38px] sm:text-[50px] lg:text-[54px] font-medium leading-[1.06] tracking-[-0.01em] text-ivory">
                  Selamat datang di Ruang Jeda.
                </h1>

                <p class="text-[15px] sm:text-[15.5px] text-ivory/82 leading-[1.82] max-w-xl font-light">
                  Di tengah dunia yang terus bergerak, mungkin ada bagian dari dirimu yang sedang menunggu untuk didengarkan.
                </p>

                <p class="font-serif italic text-[19.5px] text-gold-light/95">
                  “Sebuah ruang kecil untuk kembali mengenal diri.”
                </p>

                <div class="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
                  <button data-nav="cermin" class="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold hover:bg-gold-light text-[#071D16] font-semibold px-7 py-3.5 text-[12px] tracking-[0.14em] uppercase transition-all shadow-goldSoft">
                    Mulai Perjalanan
                    ${ICONS.arrowRight}
                  </button>
                  <button data-action="scroll-explore" class="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/30 hover:border-gold-light hover:text-gold-light text-ivory/90 px-6 py-3.5 text-[13px] transition-all">
                    Jelajahi Ruang Reksarasa
                  </button>
                </div>

                <div class="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-ivory/70">
                  <span class="inline-flex items-center gap-1.5">
                    <span class="w-1.5 h-1.5 rounded-full bg-gold-light"></span>
                    Privat di perangkat
                  </span>
                  <button id="heroThemeToggle" data-action="toggle-theme" class="inline-flex items-center gap-1.5 hover:text-gold-light transition-colors">
                    ${state.theme === 'dark' ? ICONS.sun : ICONS.moon}
                    <span>${state.theme === 'dark' ? 'Nuansa Siang Teduh' : 'Nuansa Malam Hening'}</span>
                  </button>
                </div>
              </div>

              <div class="lg:col-span-5 flex flex-col items-center justify-center">
                <button
                  id="heroCrestBtn"
                  data-action="toggle-breath"
                  type="button"
                  aria-label="Sentuh lambang Ruang Reksarasa untuk mengambil jeda bernapas"
                  class="group relative w-64 h-64 sm:w-72 sm:h-72 md:w-[304px] md:h-[304px] flex items-center justify-center rounded-full focus-visible:outline-gold cursor-pointer">
                  <span id="crestRipple" class="absolute inset-2 rounded-full border border-gold-light/70 opacity-0 pointer-events-none"></span>
                  <div id="heroCrestInner" class="crest-interactive w-full h-full drop-shadow-2xl">
                    ${heroMandalaSvg()}
                  </div>
                  <div id="breathLabel" class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-0 transition-opacity duration-500">
                    <div class="px-4 py-2 rounded-full bg-[#061A13]/85 border border-gold/50 backdrop-blur-sm shadow-lg">
                      <span class="font-serif italic text-[20px] text-gold-light" id="breathText">Tarik napas...</span>
                    </div>
                  </div>
                </button>
                <button id="breathToggleBtn" data-action="toggle-breath" class="mt-3 inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-gold-light/90 hover:text-ivory border-b border-gold/40 pb-1 transition-colors">
                  Ambil jeda sejenak
                </button>
              </div>
            </div>
          </section>

          <section class="mt-6 rounded-3xl bg-ivory/95 hairline px-6 py-5 sm:px-7 sm:py-6 shadow-paper">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div class="shrink-0">
                <p class="text-[10.5px] uppercase tracking-[0.2em] text-gold-muted mb-1">Sapaan Singkat</p>
                <h2 class="font-serif text-[23px] text-forest leading-tight">Bagaimana rasamu saat ini?</h2>
              </div>
              <div class="flex flex-wrap gap-2">
                ${quickMoods.map(m => {
                  const active = ui.homeMood === m;
                  const emObj = EMOTIONS.find(e => e.id === m) || EMOTIONS[0];
                  return `
                    <button data-action="home-mood-pick" data-mood="${escapeHtml(m)}" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[12.5px] transition-all ${
                      active
                        ? 'bg-forest text-ivory border-forest shadow-sm'
                        : 'bg-cream-light/70 border-sage-dark/15 text-charcoal hover:border-gold hover:bg-cream'
                    }">
                      <span class="w-2 h-2 rounded-full shrink-0" style="background:${emObj.color}"></span>
                      ${escapeHtml(m)}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
            ${ui.homeMood ? `
              <div class="mt-4 pt-4 border-t border-sage-dark/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-rise">
                <p class="font-editorial italic text-[14.5px] text-charcoal-soft leading-relaxed">
                  “${escapeHtml(HOME_MOOD_WHISPERS[ui.homeMood] || 'Apa pun yang hadir hari ini, terima kasih sudah menyadarinya.')}”
                </p>
                <button data-action="home-mood-to-journal" data-mood="${escapeHtml(ui.homeMood)}" class="shrink-0 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-forest hover:text-gold-muted transition-colors">
                  Tuangkan ke Jurnal Rasa ${ICONS.arrowRight}
                </button>
              </div>
            ` : ''}
          </section>

          <section class="mt-6 grid lg:grid-cols-12 gap-5 items-stretch">
            <div class="lg:col-span-7 rounded-3xl bg-ivory/95 hairline p-6 sm:p-8 shadow-paper flex flex-col justify-between module-card-hover">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="text-[10.5px] uppercase tracking-[0.2em] text-gold-muted font-medium">Satu Pertanyaan Hari Ini</span>
                  <span class="text-[11px] px-2.5 py-0.5 rounded-full ${todayAnswered ? 'bg-sage-mist text-forest' : 'bg-cream text-sage-dark'}">
                    ${todayAnswered ? 'Sudah direnungkan' : escapeHtml(todayQ.category)}
                  </span>
                </div>
                <h2 class="font-serif text-[28px] sm:text-[32px] text-forest leading-[1.18] mb-3">
                  “${escapeHtml(todayQ.question)}”
                </h2>
                <p class="font-editorial italic text-[14px] text-charcoal-muted leading-relaxed">
                  ${escapeHtml(todayQ.whisper)}
                </p>
              </div>
              <div class="mt-6 pt-4 border-t border-sage-dark/10 flex flex-wrap items-center justify-between gap-3">
                <button data-nav="daily" class="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-soft text-ivory px-5 py-2.5 text-[12px] tracking-[0.08em] uppercase font-medium transition-colors">
                  ${todayAnswered ? 'Buka Refleksiku' : 'Jawab Pelan-Pelan'} ${ICONS.arrowRight}
                </button>
                <button data-action="open-share-card" data-qid="${todayQ.id}" class="inline-flex items-center gap-1.5 text-[12px] text-sage-dark hover:text-forest transition-colors">
                  ${ICONS.share} Simpan Kartu
                </button>
              </div>
            </div>

            <div class="lg:col-span-5 rounded-3xl bg-cream/80 hairline-gold p-6 sm:p-8 flex flex-col justify-between text-center">
              <div class="flex items-center justify-between text-[10.5px] uppercase tracking-[0.2em] text-gold-muted">
                <span>${escapeHtml(quote.tag)}</span>
                <span>${safeQuoteIdx + 1} / ${quoteLen}</span>
              </div>
              <div class="my-4">
                ${ornamentDividerSvg()}
                <blockquote class="font-serif italic text-[22px] sm:text-[23.5px] text-forest leading-snug">
                  “${escapeHtml(quote.text)}”
                </blockquote>
              </div>
              <div>
                <button data-action="next-quote" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ivory/85 hairline text-[12px] text-sage-dark hover:text-forest hover:border-gold transition-colors">
                  Ganti renungan berikutnya ${ICONS.arrowRight}
                </button>
              </div>
            </div>
          </section>

          <section class="mt-6 rounded-[2rem] bg-cream/[0.78] hairline-gold p-6 sm:p-8 lg:p-10 shadow-paper relative overflow-hidden">
            <div class="grid md:grid-cols-12 gap-6 items-center relative z-10">
              <div class="md:col-span-8 space-y-3">
                <div class="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.22em] text-gold-muted font-medium">
                  <span class="w-4 h-px bg-gold"></span>
                  <span>Pengalaman Utama Reksarasa</span>
                </div>
                <h2 class="font-serif text-[32px] sm:text-[38px] text-forest leading-[1.1]">
                  Peta Perjalanan Diri
                </h2>
                <p class="text-[14px] sm:text-[14.5px] text-charcoal-soft leading-relaxed max-w-xl">
                  Lebih dari sekadar hasil refleksi. Setelah menyelesaikan 10 pertanyaan Cermin Diri, lihat kehidupanmu dari sudut pandang baru melalui empat wilayah kompas batin: apa yang sedang terjadi, yang terhindari, yang dibutuhkan, dan yang ingin dipahami selanjutnya.
                </p>
                <div class="flex flex-wrap gap-2 pt-1 text-[11.5px] text-sage-dark">
                  <span class="px-3 py-1 rounded-full bg-ivory/90 hairline">01 · Yang Sedang Terjadi</span>
                  <span class="px-3 py-1 rounded-full bg-ivory/90 hairline">02 · Yang Kuhindari</span>
                  <span class="px-3 py-1 rounded-full bg-ivory/90 hairline">03 · Yang Kubutuhkan</span>
                  <span class="px-3 py-1 rounded-full bg-ivory/90 hairline">04 · Yang Ingin Kupahami</span>
                </div>
                <div class="pt-3 flex flex-wrap items-center gap-3">
                  <button data-nav="peta" class="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-soft text-ivory px-6 py-3 text-[12px] tracking-[0.12em] uppercase font-medium shadow-paper transition-all">
                    ${hasCerminResult ? 'Buka Peta Perjalananku' : 'Jelajahi Peta Perjalanan'}
                    ${ICONS.arrowRight}
                  </button>
                  ${!hasCerminResult ? `
                    <button data-action="peta-open-sample-direct" class="text-[12.5px] text-sage-dark hover:text-forest underline underline-offset-4 transition-colors">
                      Intip contoh peta
                    </button>
                  ` : ''}
                </div>
              </div>
              <div class="md:col-span-4 flex justify-center md:justify-end">
                <button data-nav="peta" aria-label="Buka Peta Perjalanan Diri" class="group w-44 h-44 sm:w-48 sm:h-48 rounded-full forest-backdrop border border-gold/45 p-4 shadow-sanctuary relative flex items-center justify-center transition-transform duration-500 hover:scale-105">
                  <svg viewBox="0 0 180 180" fill="none" class="w-full h-full" aria-hidden="true">
                    <circle cx="90" cy="90" r="80" stroke="#C79F52" stroke-opacity="0.34" stroke-width="1" stroke-dasharray="3 5"/>
                    <circle cx="90" cy="90" r="56" stroke="#F4EEE0" stroke-opacity="0.22" stroke-width="1"/>
                    <path d="M90 34 Q146 34 146 90 Q146 146 90 146 Q34 146 34 90 Q34 34 90 34 Z" stroke="#C79F52" stroke-opacity="0.52" stroke-width="1.2"/>
                    <line x1="90" y1="34" x2="90" y2="146" stroke="#F4EEE0" stroke-opacity="0.16" stroke-width="1"/>
                    <line x1="34" y1="90" x2="146" y2="90" stroke="#F4EEE0" stroke-opacity="0.16" stroke-width="1"/>
                    <circle cx="90" cy="34" r="7" fill="#E9D39D"/>
                    <circle cx="34" cy="90" r="6" fill="#F4EEE0" fill-opacity="0.82"/>
                    <circle cx="146" cy="90" r="6" fill="#F4EEE0" fill-opacity="0.82"/>
                    <circle cx="90" cy="146" r="6" fill="#C79F52" fill-opacity="0.9"/>
                    <circle cx="90" cy="90" r="16" fill="#08261D" stroke="#C79F52" stroke-width="1.5"/>
                    <path d="M90 80 C93.5 86 94 91 90 97 C86 91 86.5 86 90 80 Z" fill="#E9D39D"/>
                  </svg>
                </button>
              </div>
            </div>
          </section>

          <section id="exploreSection" class="mt-12 scroll-mt-20">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <p class="text-[10.5px] uppercase tracking-[0.22em] text-gold-muted mb-1.5">Peta Ruang Reksarasa</p>
                <h2 class="font-serif text-[32px] sm:text-[36px] text-forest leading-tight">
                  Pilih ruang yang paling ingin kamu singgahi
                </h2>
              </div>
              <p class="text-[13px] text-charcoal-muted max-w-xs">
                Tidak ada urutan wajib. Masuklah dari pintu yang terasa paling dekat hari ini.
              </p>
            </div>

            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              ${moduleCard({
                nav: 'cermin',
                num: '01',
                tag: hasCerminResult ? 'Selesai — Lihat Hasil' : '10 Pertanyaan',
                title: 'Cermin Diri',
                desc: 'Perjalanan reflektif singkat untuk mendengar pola perasaan, kebutuhan, dan arah yang sedang memanggil.',
                icon: 'cermin',
                featured: true
              })}
              ${moduleCard({
                nav: 'daily',
                num: '02',
                tag: 'Refleksi Harian',
                title: 'Satu Pertanyaan Hari Ini',
                desc: 'Satu pertanyaan sunyi setiap hari lengkap dengan arsip 32 pertanyaan dan kartu kutipan visual.',
                icon: 'daily'
              })}
              ${moduleCard({
                nav: 'jurnal',
                num: '03',
                tag: `${state.journals.length} catatan lokal`,
                title: 'Jurnal Rasa',
                desc: 'Ruang menulis pribadi tanpa tuntutan kata sempurna. Catat emosimu secara aman di perangkatmu.',
                icon: 'jurnal'
              })}
              ${moduleCard({
                nav: 'surat',
                num: '04',
                tag: `${state.letters.length} surat tersimpan`,
                title: 'Surat yang Tak Terkirim',
                desc: 'Tulis kata-kata yang tidak sempat terucap kepada diri sendiri, orang tua, masa lalu, atau seseorang.',
                icon: 'surat'
              })}
              ${moduleCard({
                nav: 'aksara',
                num: '05',
                tag: `${AKSARA_ARTICLES.length} esai pilihan`,
                title: 'Aksara Rasa',
                desc: 'Pustaka bacaan pendek yang hangat, puitis, dan jujur tentang belajar menjadi manusia.',
                icon: 'aksara'
              })}
              ${moduleCard({
                nav: 'komunitas',
                num: '06',
                tag: 'Ruang Bersama',
                title: 'Ruang Cerita',
                desc: 'Komunitas tanpa penghakiman untuk saling mendengarkan, bertukar cerita, dan bertumbuh perlahan.',
                icon: 'komunitas'
              })}
            </div>
          </section>
        `;
      }

      function moduleCard({ nav, num, tag, title, desc, icon, featured }) {
        return `
          <button data-nav="${nav}" class="group module-card-hover text-left rounded-3xl p-6 flex flex-col justify-between min-h-[214px] ${
            featured
              ? 'bg-cream/90 hairline-gold shadow-paper'
              : 'bg-ivory/95 hairline hover:bg-cream-light hover:shadow-paper'
          }">
            <div>
              <div class="flex items-center justify-between mb-5">
                <span class="w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  featured ? 'bg-forest text-gold-light' : 'bg-cream text-sage-dark group-hover:bg-forest group-hover:text-ivory'
                }">${ICONS[icon]}</span>
                <span class="font-serif italic text-[17px] text-gold-muted/90">${num}</span>
              </div>
              <p class="text-[10.5px] uppercase tracking-[0.18em] text-sage-dark/85 mb-1.5">${escapeHtml(tag)}</p>
              <h3 class="font-serif text-[25px] text-forest leading-tight mb-2">${escapeHtml(title)}</h3>
              <p class="text-[13px] text-charcoal-soft leading-relaxed">${escapeHtml(desc)}</p>
            </div>
            <div class="mt-5 pt-3 border-t border-sage-dark/10 inline-flex items-center gap-1.5 text-[12px] font-medium text-forest group-hover:gap-2.5 transition-all">
              Masuk ke ruang ini ${ICONS.arrowRight}
            </div>
          </button>
        `;
      }

      function stopBreathExercise() {
        ui.breathSession = (ui.breathSession || 0) + 1;
        if (ui.breathTimer) {
          clearTimeout(ui.breathTimer);
          ui.breathTimer = null;
        }
        ui.breathActive = false;
      }

      function toggleBreathExercise() {
        const label = document.getElementById('breathLabel');
        const text = document.getElementById('breathText');
        const aura = document.getElementById('breathAura');
        const btn = document.getElementById('breathToggleBtn');
        const ripple = document.getElementById('crestRipple');
        if (!label || !text || !aura || !btn) {
          stopBreathExercise();
          return;
        }

        if (ripple) {
          ripple.classList.remove('rr-ripple-burst');
          void ripple.offsetWidth;
          ripple.classList.add('rr-ripple-burst');
        }

        if (ui.breathActive) {
          stopBreathExercise();
          label.style.opacity = '0';
          aura.style.animation = '';
          btn.textContent = 'Ambil jeda sejenak';
          return;
        }

        const sessionId = ++ui.breathSession;
        ui.breathActive = true;
        label.style.opacity = '1';
        btn.textContent = 'Hentikan jeda';

        const phases = [
          { msg: 'Tarik napas...', anim: 'guideInhale 4s ease-in-out forwards', ms: 4000 },
          { msg: 'Tahan pelan...', anim: 'none', ms: 3000 },
          { msg: 'Lepaskan perlahan...', anim: 'guideExhale 5s ease-in-out forwards', ms: 5000 }
        ];
        let step = 0;
        const runPhase = () => {
          if (!ui.breathActive || ui.breathSession !== sessionId) return;
          const p = phases[step % phases.length];
          const tEl = document.getElementById('breathText');
          const aEl = document.getElementById('breathAura');
          if (!tEl || !aEl) {
            stopBreathExercise();
            return;
          }
          tEl.textContent = p.msg;
          if (p.anim !== 'none') {
            aEl.style.animation = 'none';
            void aEl.offsetWidth;
            aEl.style.animation = p.anim;
          }
          step++;
          ui.breathTimer = setTimeout(runPhase, p.ms);
        };
        runPhase();
      }

      /* =====================================================================
       * 8. MODUL 2: CERMIN DIRI (10 PERTANYAAN + LAPORAN REFLEKSI)
       * ===================================================================== */
      function computeCerminReflection(answersObj) {
        const answers = answersObj || state.cermin.answers || {};
        const scoreFor = (q) => {
          const raw = Number(answers[q.id] || 3);
          return q.reverseForSignal ? (6 - raw) : raw;
        };

        const dimBuckets = { diri: [], emosi: [], makna: [], lingkungan: [] };
        CERMIN_QUESTIONS.forEach(q => {
          if (dimBuckets[q.dimension]) dimBuckets[q.dimension].push(scoreFor(q));
        });

        const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 3;
        const dims = [
          {
            key: 'diri',
            label: 'Hubungan dengan diri sendiri',
            score: avg(dimBuckets.diri),
            descHigh: 'Kamu mulai memiliki kepekaan yang cukup hangat terhadap diri sendiri dan ruang untuk bertumbuh pelan.',
            descMid: 'Ada momen ketika kamu bisa hadir untuk dirimu, namun di sisi lain masih ada beban lama yang terasa berat dilepas.',
            descLow: 'Belakangan ini tampaknya ada bagian dirimu yang cukup lama menunggu untuk diterima dengan lebih lembut.'
          },
          {
            key: 'emosi',
            label: 'Kesadaran emosional',
            score: avg(dimBuckets.emosi),
            descHigh: 'Kamu cukup peka mengenali sinyal lelah dan mulai belajar berbicara lebih ramah kepada diri saat kesulitan datang.',
            descMid: 'Kamu menyadari beberapa emosi yang hadir, walau di saat sibuk suara kritik batin masih sesekali terdengar lebih keras.',
            descLow: 'Energi batinmu mungkin sering habis sebelum kamu sempat menyadarinya. Tidak salah untuk mulai berhenti lebih awal.'
          },
          {
            key: 'makna',
            label: 'Arah dan makna kehidupan',
            score: avg(dimBuckets.makna),
            descHigh: 'Meski tidak semua jawaban sudah final, kamu cukup jujur terhadap hal-hal yang ingin kamu tuju dan rasakan.',
            descMid: 'Ada kerinduan akan perubahan atau kejelasan arah, meski beberapa langkah masih tertahan rasa ragu.',
            descLow: 'Mungkin hari-harimu sedang terasa kabur. Itu bukan akhir jalan—sering kali hanya pertanda butuh jeda menata ulang.'
          },
          {
            key: 'lingkungan',
            label: 'Hubungan dengan lingkungan',
            score: avg(dimBuckets.lingkungan),
            descHigh: 'Kamu cukup mampu menjaga keseimbangan antara menghargai orang lain dan mendengarkan kebutuhan dirimu.',
            descMid: 'Di beberapa situasi kamu mulai berani menjaga batas, namun di tempat lain ekspektasi sekitar masih terasa menuntut.',
            descLow: 'Kamu tampak cukup sering mendahulukan tuntutan luar dibanding ketenanganmu sendiri.'
          }
        ];

        dims.forEach(d => {
          d.level = d.score >= 3.8 ? 'high' : d.score >= 2.7 ? 'mid' : 'low';
          d.levelLabel = d.level === 'high' ? 'Cukup Selaras' : d.level === 'mid' ? 'Sedang Bertumbuh' : 'Butuh Ruang Lebih';
          d.pct = Math.round(((d.score - 1) / 4) * 100);
          d.text = d.level === 'high' ? d.descHigh : d.level === 'mid' ? d.descMid : d.descLow;
        });

        const sorted = [...dims].sort((a, b) => a.score - b.score);
        const lowest = sorted[0];
        const second = sorted[1];
        const highest = sorted[sorted.length - 1];

        const observations = [
          `Pada sisi ${lowest.label.toLowerCase()}, refleksimu menunjukkan area yang saat ini paling meminta perhatian lembut—bukan untuk diperbaiki tergesa-gesa, melainkan untuk didengarkan dulu.`,
          `Di sisi lain, ${highest.label.toLowerCase()} tampak menjadi salah satu pijakan yang paling membantumu tetap terhubung dengan diri sendiri.`,
          `Beberapa jawabanmu mengisyaratkan adanya percakapan batin antara apa yang sedang dirasakan hari ini dan ekspektasi yang ingin kamu lepaskan perlahan.`
        ];

        const questionMap = {
          diri: 'Bagian kecil mana dari dirimu yang minggu ini boleh kamu terima tanpa syarat?',
          emosi: 'Tanda kelelahan apa yang sebenarnya sudah muncul sejak awal, tetapi baru kamu sadari belakangan?',
          makna: 'Jika tidak perlu mengejar waktu siapa pun, perubahan kecil apa yang paling terasa jujur bagimu?',
          lingkungan: 'Kapan terakhir kali kamu berkata “tidak” dengan tenang demi menjaga ketenangan batinmu?'
        };

        const actionMap = {
          diri: 'Luangkan lima menit malam ini untuk menuliskan satu hal yang berhasil kamu lewati hari ini, tanpa membandingkannya dengan siapa pun.',
          emosi: 'Sebelum tidur, beri nama pada satu emosi yang paling dominan hari ini di Jurnal Rasa—cukup satu kalimat pun tidak masalah.',
          makna: 'Tuliskan satu hal kecil yang sudah lama kamu tunda, lalu pecah menjadi langkah paling ringan yang bisa dimulai dalam 10 menit.',
          lingkungan: 'Pilih satu permintaan kecil minggu ini yang tidak mendesak, dan latih dirimu menjawab dengan jujur tentang kapasitas waktumu.'
        };

        const titleByLowest = {
          diri: 'Mungkin, Ada Bagian dari Dirimu yang Ingin Didengarkan.',
          emosi: 'Sepertinya Energi Batinmu Sedang Mengajak Beristirahat.',
          makna: 'Di Balik Keraguanmu, Ada Arah yang Sedang Menemukan Bentuk.',
          lingkungan: 'Mungkin Sudah Saatnya Mendengar Dirimu Sebelum Dunia.'
        };

        const opening = 'Tidak ada label atau diagnosis di halaman ini. Refleksi berikut hanyalah cermin sederhana yang disusun dari jawabanmu sendiri—sebagai teman duduk untuk melihat kembali ke mana perhatian dan rasamu sedang tertuju hari ini.';

        return {
          title: titleByLowest[lowest.key] || 'Mungkin, Ada Bagian dari Dirimu yang Ingin Didengarkan.',
          opening,
          dims,
          lowest,
          second,
          highest,
          observations,
          questions: [questionMap[lowest.key], questionMap[second.key]],
          smallAction: actionMap[lowest.key],
          closing: 'Terima kasih sudah berhenti sebentar dan menjawab dengan jujur. Apa pun yang sedang kamu jalani hari ini, kamu tidak perlu menuntaskannya dalam satu malam.'
        };
      }

      function viewCermin() {
        const answeredCount = Object.keys(state.cermin.answers || {}).length;
        const step = ui.cerminStep;

        if (step === 'intro') {
          return `
            <div class="max-w-3xl mx-auto">
              <div class="text-center mb-8">
                <p class="text-[11px] uppercase tracking-[0.22em] text-gold-muted mb-2">Modul Refleksi Utama</p>
                <h1 class="font-serif text-[40px] sm:text-[48px] text-forest leading-[1.08] mb-3">Cermin Diri</h1>
                <p class="text-[14.5px] sm:text-[15.5px] text-charcoal-soft leading-relaxed max-w-xl mx-auto">
                  Sepuluh pertanyaan sederhana untuk berhenti sejenak dan mengamati pola perasaan, kebutuhan, serta arah yang sedang hadir dalam hidupmu.
                </p>
              </div>

              <div class="rounded-[2rem] bg-ivory/95 hairline p-7 sm:p-10 shadow-paper space-y-6">
                <div class="grid sm:grid-cols-3 gap-4 text-center">
                  <div class="rounded-2xl bg-cream/70 p-4">
                    <div class="font-serif text-[28px] text-forest leading-none mb-1">10</div>
                    <div class="text-[12px] text-charcoal-muted">Pertanyaan reflektif</div>
                  </div>
                  <div class="rounded-2xl bg-cream/70 p-4">
                    <div class="font-serif text-[28px] text-forest leading-none mb-1">~4 mnt</div>
                    <div class="text-[12px] text-charcoal-muted">Tanpa batas waktu</div>
                  </div>
                  <div class="rounded-2xl bg-cream/70 p-4">
                    <div class="font-serif text-[28px] text-forest leading-none mb-1">Privat</div>
                    <div class="text-[12px] text-charcoal-muted">Tersimpan di perangkat</div>
                  </div>
                </div>

                <div class="rounded-2xl bg-cream-light/80 hairline p-5 text-[13.5px] text-charcoal-soft leading-relaxed">
                  Ini <strong class="text-forest font-medium">bukan tes psikologi, diagnosis, atau penentuan tipe kepribadian</strong>. Setelah selesai, kamu akan mendapatkan ringkasan refleksi empat dimensi sekaligus membuka <strong class="text-forest font-medium">Peta Perjalanan Diri</strong>—sebuah kompas untuk melihat hidupmu dari sudut pandang baru.
                </div>

                <div class="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button data-action="cermin-start" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-forest-soft text-ivory px-7 py-3.5 text-[12px] tracking-[0.14em] uppercase font-medium shadow-paper transition-colors">
                    ${answeredCount > 0 && !state.cermin.completedAt ? `Lanjutkan (${answeredCount}/10)` : 'Mulai Cermin Diri'}
                    ${ICONS.arrowRight}
                  </button>
                  ${state.cermin.completedAt ? `
                    <button data-action="cermin-show-result" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-cream hairline hover:border-gold text-forest px-6 py-3.5 text-[12.5px] transition-colors">
                      Lihat Hasil Terakhir
                    </button>
                  ` : ''}
                </div>
              </div>
            </div>
          `;
        }

        if (typeof step === 'number') {
          const idx = Math.max(0, Math.min(CERMIN_QUESTIONS.length - 1, step));
          const q = CERMIN_QUESTIONS[idx];
          const chosen = state.cermin.answers[q.id];
          const noteVal = state.cermin.notes[q.id] || '';
          const pct = Math.round(((idx + 1) / CERMIN_QUESTIONS.length) * 100);

          return `
            <div class="max-w-2xl mx-auto">
              <div class="mb-6">
                <div class="flex items-center justify-between text-[11.5px] text-charcoal-muted mb-2">
                  <span class="uppercase tracking-[0.18em] text-gold-muted font-medium">${escapeHtml(q.category)}</span>
                  <span>Pertanyaan ${idx + 1} dari ${CERMIN_QUESTIONS.length}</span>
                </div>
                <div class="h-1.5 w-full rounded-full bg-cream overflow-hidden">
                  <div class="h-full rounded-full bg-gold transition-all duration-500" style="width:${pct}%"></div>
                </div>
              </div>

              <div class="rounded-[2rem] bg-ivory/95 hairline p-6 sm:p-9 shadow-paper">
                <p class="font-editorial italic text-[13.5px] text-sage-dark mb-3">
                  Renungkan: “${escapeHtml(q.subQuestion)}”
                </p>
                <h2 class="font-serif text-[29px] sm:text-[34px] text-forest leading-[1.2] mb-6">
                  ${escapeHtml(q.prompt)}
                </h2>

                <div class="space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban">
                  ${CERMIN_OPTIONS.map(opt => {
                    const active = Number(chosen) === opt.value;
                    return `
                      <button
                        type="button"
                        data-action="cermin-answer"
                        data-qid="${q.id}"
                        data-val="${opt.value}"
                        class="w-full text-left px-5 py-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-all ${
                          active
                            ? 'bg-forest text-ivory border-forest shadow-sm'
                            : 'bg-cream-light/65 border-sage-dark/15 text-charcoal hover:border-gold hover:bg-cream'
                        }">
                        <span class="text-[14px]">${escapeHtml(opt.label)}</span>
                        <span class="w-5 h-5 rounded-full border shrink-0 flex items-center justify-center ${
                          active ? 'border-gold-light bg-gold text-[#071D16]' : 'border-sage-dark/35'
                        }">${active ? '<svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></svg>' : ''}</span>
                      </button>
                    `;
                  }).join('')}
                </div>

                <div class="mt-6 pt-5 border-t border-sage-dark/10">
                  <label for="cerminNoteInput" class="block text-[12px] text-charcoal-muted mb-2">
                    Catatan pribadi singkat (opsional, tidak ikut disalin saat berbagi):
                  </label>
                  <textarea
                    id="cerminNoteInput"
                    data-action-input="cermin-note"
                    data-qid="${q.id}"
                    rows="2"
                    placeholder="Tulis kalimat yang tiba-tiba muncul di pikiranmu..."
                    class="w-full rounded-2xl bg-cream-light/60 hairline px-4 py-3 text-[13.5px] text-charcoal placeholder:text-charcoal-muted/70 focus:border-gold resize-none transition-colors">${escapeHtml(noteVal)}</textarea>
                </div>

                <div class="mt-7 flex items-center justify-between gap-3">
                  <button data-action="cermin-prev" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-cream text-sage-dark hover:text-forest text-[12.5px] transition-colors">
                    ${ICONS.arrowLeft} ${idx === 0 ? 'Pengantar' : 'Kembali'}
                  </button>
                  <button data-action="cermin-next" class="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-[12.5px] font-medium transition-colors ${
                    chosen ? 'bg-forest hover:bg-forest-soft text-ivory' : 'bg-cream text-charcoal-muted hover:text-forest'
                  }">
                    ${idx === CERMIN_QUESTIONS.length - 1 ? 'Tinjau Jawaban' : 'Berikutnya'} ${ICONS.arrowRight}
                  </button>
                </div>
              </div>
            </div>
          `;
        }

        if (step === 'review') {
          const allAnswered = CERMIN_QUESTIONS.every(q => state.cermin.answers[q.id]);
          return `
            <div class="max-w-3xl mx-auto">
              <div class="text-center mb-7">
                <p class="text-[11px] uppercase tracking-[0.22em] text-gold-muted mb-2">Tinjauan Singkat</p>
                <h1 class="font-serif text-[36px] sm:text-[42px] text-forest leading-tight mb-2">Periksa Kembali Jawabanmu</h1>
                <p class="text-[14px] text-charcoal-soft">Kamu bebas mengubah pilihan mana pun sebelum membuka ringkasan refleksi.</p>
              </div>

              <div class="space-y-3 mb-7">
                ${CERMIN_QUESTIONS.map((q, idx) => {
                  const val = state.cermin.answers[q.id];
                  const opt = CERMIN_OPTIONS.find(o => o.value === Number(val));
                  return `
                    <button data-action="cermin-jump" data-idx="${idx}" class="w-full text-left rounded-2xl bg-ivory/95 hairline hover:border-gold p-4 sm:p-5 flex items-start justify-between gap-4 transition-colors">
                      <div class="min-w-0">
                        <span class="text-[10.5px] uppercase tracking-[0.16em] text-gold-muted block mb-1">${idx + 1}. ${escapeHtml(q.category)}</span>
                        <p class="text-[13.5px] text-charcoal leading-snug mb-1.5">${escapeHtml(q.prompt)}</p>
                        <span class="text-[12px] font-medium ${opt ? 'text-forest' : 'text-[#8F4B3E]'}">
                          ${opt ? escapeHtml(opt.label) : 'Belum dijawab'}
                        </span>
                      </div>
                      <span class="shrink-0 text-[11.5px] text-sage-dark px-2.5 py-1 rounded-full bg-cream">Ubah</span>
                    </button>
                  `;
                }).join('')}
              </div>

              <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button data-action="cermin-jump" data-idx="9" class="w-full sm:w-auto px-5 py-3 rounded-full bg-cream text-sage-dark hover:text-forest text-[12.5px] transition-colors">
                  Kembali ke Pertanyaan
                </button>
                <button data-action="cermin-finish" ${allAnswered ? '' : 'disabled'} class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-forest-soft text-ivory px-8 py-3.5 text-[12px] tracking-[0.12em] uppercase font-medium shadow-paper transition-all disabled:opacity-50">
                  Buka Hasil &amp; Peta Perjalanan Diri ${ICONS.arrowRight}
                </button>
              </div>
            </div>
          `;
        }

        // step === 'result'
        const rep = computeCerminReflection();
        return `
          <div class="max-w-3xl mx-auto space-y-6">
            <div class="rounded-[2rem] forest-backdrop text-ivory p-7 sm:p-11 shadow-sanctuary border border-gold/25 relative overflow-hidden">
              <div class="relative z-10 space-y-4">
                <p class="text-[11px] uppercase tracking-[0.22em] text-gold-light">Hasil Refleksi Cermin Diri</p>
                <h1 class="font-serif text-[34px] sm:text-[44px] leading-[1.1] text-ivory">
                  ${escapeHtml(rep.title)}
                </h1>
                <p class="text-[14.5px] text-ivory/82 leading-[1.82] font-light">
                  ${escapeHtml(rep.opening)}
                </p>
                <p class="text-[11.5px] text-gold-light/85 pt-1">
                  Catatan: Ini bukan hasil tes psikologi atau diagnosis, melainkan cermin reflektif dari jawabanmu.
                </p>
              </div>
            </div>

            <!-- SIGNATURE BRIDGE TO PETA PERJALANAN DIRI -->
            <div class="rounded-3xl bg-cream/90 hairline-gold p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-paper">
              <div class="space-y-1.5">
                <p class="text-[10.5px] uppercase tracking-[0.2em] text-gold-muted font-medium">Pengalaman Utama Terbuka</p>
                <h2 class="font-serif text-[27px] text-forest leading-tight">Lihat Peta Perjalanan Dirimu</h2>
                <p class="text-[13.5px] text-charcoal-soft leading-relaxed">
                  Kami telah merangkum jawabanmu ke dalam kompas 4 wilayah untuk membantumu melihat keadaan dari sudut pandang baru.
                </p>
              </div>
              <button data-nav="peta" class="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-forest hover:bg-forest-soft text-ivory px-6 py-3.5 text-[12px] tracking-[0.12em] uppercase font-medium shadow-paper transition-all">
                Buka Peta Diri ${ICONS.arrowRight}
              </button>
            </div>

            <!-- 4 Reflective Dimensions -->
            <section class="rounded-3xl bg-ivory/95 hairline p-6 sm:p-8 shadow-paper">
              <h2 class="font-serif text-[28px] text-forest mb-5">Empat Dimensi Refleksi</h2>
              <div class="space-y-5">
                ${rep.dims.map(d => `
                  <div class="space-y-2">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="font-medium text-[14px] text-forest">${escapeHtml(d.label)}</span>
                      <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-cream text-gold-muted">${escapeHtml(d.levelLabel)}</span>
                    </div>
                    <div class="h-2 rounded-full bg-cream overflow-hidden">
                      <div class="h-full rounded-full bg-gradient-to-r from-sage to-gold transition-all duration-700" style="width:${Math.max(12, d.pct)}%"></div>
                    </div>
                    <p class="text-[13px] text-charcoal-soft leading-relaxed">${escapeHtml(d.text)}</p>
                  </div>
                `).join('')}
              </div>
            </section>

            <!-- Observations, Questions & One Small Action -->
            <section class="grid md:grid-cols-2 gap-5">
              <div class="rounded-3xl bg-ivory/95 hairline p-6 sm:p-7 shadow-paper space-y-3">
                <p class="text-[10.5px] uppercase tracking-[0.2em] text-gold-muted">Tiga Pengamatan Lembut</p>
                <ul class="space-y-3 text-[13.5px] text-charcoal-soft leading-relaxed">
                  ${rep.observations.map((o, i) => `
                    <li class="flex gap-3">
                      <span class="font-serif italic text-[19px] text-gold-muted leading-none mt-0.5">${i + 1}.</span>
                      <span>${escapeHtml(o)}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>

              <div class="rounded-3xl bg-cream/75 hairline-gold p-6 sm:p-7 space-y-5">
                <div>
                  <p class="text-[10.5px] uppercase tracking-[0.2em] text-gold-muted mb-2.5">Dua Pertanyaan untuk Dibawa Pulang</p>
                  <div class="space-y-3">
                    ${rep.questions.map(q => `
                      <p class="font-serif italic text-[20px] text-forest leading-snug">“${escapeHtml(q)}”</p>
                    `).join('')}
                  </div>
                </div>
                <div class="pt-4 border-t border-gold/25">
                  <p class="text-[10.5px] uppercase tracking-[0.2em] text-gold-muted mb-1.5">Satu Langkah Kecil</p>
                  <p class="text-[13.5px] text-charcoal-soft leading-relaxed">${escapeHtml(rep.smallAction)}</p>
                </div>
              </div>
            </section>

            <section class="rounded-3xl bg-ivory/95 hairline p-6 sm:p-8 text-center space-y-4">
              <p class="font-editorial italic text-[15.5px] text-charcoal-soft leading-relaxed max-w-xl mx-auto">
                ${escapeHtml(rep.closing)}
              </p>
              <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button data-nav="komunitas" class="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-soft text-ivory px-6 py-3 text-[12px] tracking-[0.12em] uppercase font-medium transition-colors">
                  Lanjutkan Perjalanan Bersama Reksarasa ${ICONS.arrowRight}
                </button>
                <button data-action="cermin-copy-summary" class="inline-flex items-center gap-2 rounded-full bg-cream hairline hover:border-gold text-forest px-5 py-3 text-[12.5px] transition-colors">
                  ${ICONS.copy} Salin Ringkasan
                </button>
                <button data-action="cermin-restart" class="inline-flex items-center gap-2 rounded-full text-charcoal-muted hover:text-forest px-4 py-3 text-[12.5px] transition-colors">
                  Ulangi Refleksi
                </button>
              </div>
            </section>
          </div>
        `;
      }

      /* =====================================================================
       * 9. SIGNATURE EXPERIENCE: PETA PERJALANAN DIRI
       * Empat wilayah kompas refleksi: terjadi, hindari, butuhkan, pahami
       * ===================================================================== */
      function buildPetaNodes(isSample) {
        const answers = isSample
          ? { q1: 3, q2: 2, q3: 4, q4: 4, q5: 2, q6: 4, q7: 2, q8: 3, q9: 3, q10: 4 }
          : (state.cermin.answers || {});
        const rep = computeCerminReflection(answers);
        const lowKey = rep.lowest.key;

        const terjadiData = {
          diri: {
            echo: 'Ada kerinduan untuk kembali menjadi dirimu sendiri tanpa harus selalu kuat atau rapi di depan orang lain.',
            oldLens: '“Aku harus segera membereskan bagian diriku yang terasa kurang.”',
            newLens: '“Mungkin bagian itu hanya sedang lelah dan ingin diterima apa adanya terlebih dulu.”'
          },
          emosi: {
            echo: 'Energi batinmu tampaknya sering bekerja melebihi kapasitasnya sebelum kamu sempat mengambil napas.',
            oldLens: '“Aku harus tetap produktif meski dadaku terasa penuh.”',
            newLens: '“Kelelahanku adalah pesan jujur, bukan penghalang yang harus dimarahi.”'
          },
          makna: {
            echo: 'Ada tanda tanya tenang tentang arah yang sedang ditempuh dan hal yang sebenarnya ingin kamu rasakan.',
            oldLens: '“Aku tertinggal karena belum tahu tujuan besarku.”',
            newLens: '“Mencari makna memang bukan lomba lari; kebingungan pun bagian dari pemetaan.”'
          },
          lingkungan: {
            echo: 'Perhatianmu banyak tersedot untuk memenuhi standar dan kenyamanan orang-orang di sekitarmu.',
            oldLens: '“Kalau aku menolak, aku pasti mengecewakan mereka.”',
            newLens: '“Menjaga ketenangan diriku justru membuat kehadiranku lebih tulus.”'
          }
        };

        const t = terjadiData[lowKey] || terjadiData.diri;

        return [
          {
            id: 'terjadi',
            num: '01',
            shortLabel: 'Sedang Terjadi',
            cardinal: 'UTARA',
            x: 200,
            y: 66,
            title: 'Apa yang sedang terjadi dalam diriku?',
            theme: rep.lowest.label,
            echo: t.echo,
            oldLens: t.oldLens,
            newLens: t.newLens,
            questions: [
              'Jika keadaan hatimu hari ini diberi cuaca, cuaca apa yang paling mendekati?',
              'Bagian mana dari hari-harimu yang paling banyak menyita ruang di kepala?'
            ],
            bridgeLabel: 'Catat di Jurnal Rasa',
            bridgeNav: 'jurnal',
            bridgeDesc: 'Tuangkan perasaan saat ini apa adanya tanpa menyusun kata sempurna.'
          },
          {
            id: 'hindari',
            num: '02',
            shortLabel: 'Yang Kuhindari',
            cardinal: 'BARAT',
            x: 68,
            y: 200,
            title: 'Apa yang selama ini aku hindari?',
            theme: Number(answers.q4 || 3) >= 4 ? 'Perubahan yang Tertunda' : Number(answers.q6 || 3) >= 4 ? 'Penerimaan Masa Lalu' : 'Percakapan Jujur',
            echo: 'Kerap kali yang kita tunda bukanlah hal yang tidak penting, melainkan justru hal yang paling menyentuh rasa takut atau kerentanan kita.',
            oldLens: '“Aku menghindar karena memang belum waktunya atau aku lemah.”',
            newLens: '“Aku menghindar karena sedang melindungi sesuatu yang terasa berharga bagiku.”',
            questions: [
              'Hal apa yang selalu berhasil kamu alihkan setiap kali ingatannya muncul?',
              'Jika rasa takutnya berkurang separuh saja, kalimat jujur apa yang ingin kamu ucapkan?'
            ],
            bridgeLabel: 'Tulis Surat Tak Terkirim',
            bridgeNav: 'surat',
            bridgeDesc: 'Sampaikan kalimat yang belum sempat terucap kepada diri sendiri atau seseorang.'
          },
          {
            id: 'butuhkan',
            num: '03',
            shortLabel: 'Yang Kubutuhkan',
            cardinal: 'TIMUR',
            x: 332,
            y: 200,
            title: 'Apa yang sebenarnya aku butuhkan?',
            theme: rep.second.label,
            echo: 'Di balik rasa lelah, kesal, atau bingung, hampir selalu ada kebutuhan sederhana yang sedang meminta ruang—entah jeda, kejelasan, atau merasa didengarkan.',
            oldLens: '“Nanti saja kupikirkan diriku sendiri setelah semuanya selesai.”',
            newLens: '“Merawat kebutuhan kecilku hari ini justru memberiku tenaga untuk berjalan lagi.”',
            questions: [
              'Dari semua hal yang kukejar minggu ini, mana yang benar-benar menenangkan?',
              'Bentuk dukungan paling sederhana apa yang sebenarnya sedang kurindukan?'
            ],
            bridgeLabel: 'Baca Aksara Rasa',
            bridgeNav: 'aksara',
            bridgeDesc: 'Singgah sejenak pada bacaan reflektif pendek untuk menemani jedamu.'
          },
          {
            id: 'pahami',
            num: '04',
            shortLabel: 'Ingin Kupahami',
            cardinal: 'SELATAN',
            x: 200,
            y: 334,
            title: 'Apa yang ingin aku pahami selanjutnya?',
            theme: `Berpijak dari ${rep.highest.label}`,
            echo: 'Kamu sudah memiliki bekal baik di sisi ' + rep.highest.label.toLowerCase() + '. Dari pijakan itu, pertanyaan selanjutnya menjadi jauh lebih lembut untuk dijelajahi.',
            oldLens: '“Aku harus segera menemukan satu jawaban besar untuk seluruh hidupku.”',
            newLens: '“Cukup temukan satu pertanyaan yang membuatku ingin hidup lebih jujur bulan ini.”',
            questions: [
              'Pengalaman sulit mana yang kini ingin kupandang dengan rasa ingin tahu, bukan kemarahan?',
              'Siapa teman atau ruang aman yang ingin kudekati agar tak berjalan sendirian?'
            ],
            bridgeLabel: 'Temukan Ruang Cerita',
            bridgeNav: 'komunitas',
            bridgeDesc: 'Bertukar perspektif secara jujur dan tenang bersama komunitas Reksarasa.'
          }
        ];
      }

      function viewPeta() {
        const hasCompleted = Boolean(state.cermin.completedAt);
        const isSample = !hasCompleted && ui.petaPreviewSample;

        if (!hasCompleted && !isSample) {
          return `
            <div class="max-w-3xl mx-auto text-center">
              <div class="rounded-[2rem] forest-backdrop text-ivory p-8 sm:p-12 shadow-sanctuary border border-gold/25">
                <div class="w-40 h-40 mx-auto mb-6">
                  <svg viewBox="0 0 180 180" fill="none" class="w-full h-full" aria-hidden="true">
                    <circle cx="90" cy="90" r="80" stroke="#C79F52" stroke-opacity="0.34" stroke-width="1" stroke-dasharray="3 6"/>
                    <circle cx="90" cy="90" r="56" stroke="#F4EEE0" stroke-opacity="0.22" stroke-width="1"/>
                    <circle cx="90" cy="30" r="6" fill="#E9D39D"/>
                    <circle cx="30" cy="90" r="6" fill="#F4EEE0" fill-opacity="0.72"/>
                    <circle cx="150" cy="90" r="6" fill="#F4EEE0" fill-opacity="0.72"/>
                    <circle cx="90" cy="150" r="6" fill="#C79F52"/>
                    <circle cx="90" cy="90" r="18" fill="#08261D" stroke="#C79F52" stroke-width="1.5"/>
                    <path d="M90 79 C94 86 94 91 90 98 C86 91 86 86 90 79 Z" fill="#E9D39D"/>
                  </svg>
                </div>
                <p class="text-[11px] uppercase tracking-[0.22em] text-gold-light mb-2">Pengalaman Utama Reksarasa</p>
                <h1 class="font-serif text-[38px] sm:text-[46px] leading-[1.08] mb-4">Peta Perjalanan Diri</h1>
                <p class="text-[14.5px] text-ivory/82 leading-[1.82] max-w-xl mx-auto mb-7">
                  Untuk membuka petamu sendiri, luangkan sekitar empat menit menjawab 10 pertanyaan di <strong class="text-gold-light font-medium">Cermin Diri</strong>. Peta ini akan merangkai jawabanmu menjadi empat wilayah kompas batin yang bisa kamu telusuri dan catat.
                </p>
                <div class="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                  <button data-nav="cermin" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-gold-light text-[#071D16] font-semibold px-7 py-3.5 text-[12px] tracking-[0.14em] uppercase transition-colors">
                    Mulai Cermin Diri ${ICONS.arrowRight}
                  </button>
                  <button data-action="peta-toggle-sample" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-ivory/30 hover:border-gold-light text-ivory/90 px-6 py-3.5 text-[13px] transition-colors">
                    Intip Contoh Peta
                  </button>
                </div>
              </div>
            </div>
          `;
        }

        const nodes = buildPetaNodes(isSample);
        const activeId = nodes.some(n => n.id === state.peta.selectedNode) ? state.peta.selectedNode : 'terjadi';
        const activeNode = nodes.find(n => n.id === activeId);
        const savedNote = (!isSample && state.peta.notes[activeId]) ? state.peta.notes[activeId] : '';
        const draftVal = ui.petaDrafts[activeId] !== undefined ? ui.petaDrafts[activeId] : savedNote;
        const filledNotesCount = isSample ? 0 : nodes.filter(n => (state.peta.notes[n.id] || '').trim()).length;

        return `
          <div class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p class="text-[11px] uppercase tracking-[0.22em] text-gold-muted mb-1.5">Kompas Refleksi Nusantara</p>
                <h1 class="font-serif text-[38px] sm:text-[46px] text-forest leading-[1.08]">Peta Perjalanan Diri</h1>
                <p class="text-[14px] text-charcoal-soft mt-1.5 max-w-xl">
                  Pilih salah satu dari empat simpul kompas di bawah untuk melihat sudut pandang baru dan menulis catatan kecilmu.
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-2 shrink-0">
                <button data-action="peta-download-poster" class="inline-flex items-center gap-1.5 rounded-full bg-forest hover:bg-forest-soft text-ivory px-4 py-2.5 text-[12px] font-medium transition-colors">
                  ${ICONS.download} Poster PNG
                </button>
                <button data-action="peta-copy-summary" class="inline-flex items-center gap-1.5 rounded-full bg-cream hairline hover:border-gold text-forest px-4 py-2.5 text-[12px] transition-colors">
                  ${ICONS.copy} Salin Peta
                </button>
              </div>
            </div>

            ${isSample ? `
              <div class="rounded-2xl bg-cream/85 hairline-gold px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p class="text-[13px] text-charcoal-soft">
                  Kamu sedang melihat <strong class="text-forest font-medium">contoh peta</strong>. Selesaikan 10 pertanyaan Cermin Diri agar peta ini mencerminkan perjalananmu sendiri.
                </p>
                <button data-nav="cermin" class="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-forest text-ivory px-4 py-2 text-[11.5px] uppercase tracking-[0.1em] font-medium">
                  Buat Petaku ${ICONS.arrowRight}
                </button>
              </div>
            ` : `
              <div class="flex flex-wrap items-center justify-between gap-2 text-[12px] text-charcoal-muted px-1">
                <span>${filledNotesCount} dari 4 wilayah telah diberi catatan pribadi (tersimpan lokal).</span>
                <button data-nav="cermin" class="text-sage-dark hover:text-forest underline underline-offset-4">Lihat laporan Cermin Diri</button>
              </div>
            `}

            <div class="grid lg:grid-cols-12 gap-6 items-start">
              <!-- INTERACTIVE COMPASS MAP SVG -->
              <div class="lg:col-span-6 rounded-[2rem] forest-backdrop text-ivory p-5 sm:p-7 shadow-sanctuary border border-gold/25">
                <svg viewBox="0 0 400 400" class="w-full h-auto block select-none" role="region" aria-label="Peta Kompas Empat Wilayah Perjalanan Diri">
                  <defs>
                    <radialGradient id="petaGlowCenter" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stop-color="#E9D39D" stop-opacity="0.22"/>
                      <stop offset="100%" stop-color="#08261D" stop-opacity="0"/>
                    </radialGradient>
                  </defs>
                  <circle cx="200" cy="200" r="176" fill="url(#petaGlowCenter)"/>
                  <circle cx="200" cy="200" r="168" stroke="#C79F52" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="3 6"/>
                  <circle cx="200" cy="200" r="134" stroke="#F4EEE0" stroke-opacity="0.18" stroke-width="1" class="peta-flow"/>
                  <circle cx="200" cy="200" r="76" stroke="#C79F52" stroke-opacity="0.22" stroke-width="1"/>

                  <!-- Cardinal connectors -->
                  <line x1="200" y1="66" x2="200" y2="334" stroke="#F4EEE0" stroke-opacity="0.16" stroke-width="1"/>
                  <line x1="68" y1="200" x2="332" y2="200" stroke="#F4EEE0" stroke-opacity="0.16" stroke-width="1"/>

                  <!-- Center Seed / Flame -->
                  <circle cx="200" cy="200" r="28" fill="#072219" stroke="#C79F52" stroke-opacity="0.65" stroke-width="1.3"/>
                  <path d="M200 183 C207 195 208 204 200 215 C192 204 193 195 200 183 Z" fill="#E9D39D" fill-opacity="0.9"/>
                  <text x="200" y="244" text-anchor="middle" fill="#E9D39D" fill-opacity="0.8" font-family="'Plus Jakarta Sans', sans-serif" font-size="9" letter-spacing="2.2">TITIK JEDA</text>

                  <!-- 4 Interactive Nodes -->
                  ${nodes.map(n => {
                    const selected = n.id === activeId;
                    const hasNote = !isSample && Boolean((state.peta.notes[n.id] || '').trim());
                    const labelY = n.id === 'terjadi' ? n.y - 36 : n.id === 'pahami' ? n.y + 42 : n.y + 42;
                    return `
                      <g
                        class="peta-node"
                        role="button"
                        tabindex="0"
                        data-action="peta-select-node"
                        data-node="${n.id}"
                        aria-label="${escapeHtml(n.title)}">
                        ${selected ? `<circle cx="${n.x}" cy="${n.y}" r="36" fill="none" stroke="#E9D39D" stroke-opacity="0.55" stroke-width="1.2" class="peta-pulse"/>` : ''}
                        <circle
                          cx="${n.x}"
                          cy="${n.y}"
                          r="${selected ? '26' : '22'}"
                          class="node-core"
                          fill="${selected ? '#E9D39D' : '#0E372A'}"
                          stroke="${selected ? '#FFF2C8' : '#C79F52'}"
                          stroke-width="${selected ? '2.2' : '1.4'}"/>
                        <text
                          x="${n.x}"
                          y="${n.y + 5}"
                          text-anchor="middle"
                          fill="${selected ? '#071D16' : '#F4EEE0'}"
                          font-family="'Cormorant Garamond', Georgia, serif"
                          font-size="16"
                          font-weight="600">${n.num}</text>
                        ${hasNote ? `<circle cx="${n.x + 17}" cy="${n.y - 17}" r="5.5" fill="#C79F52" stroke="#08261D" stroke-width="1.5"/>` : ''}
                        <text
                          x="${n.x}"
                          y="${labelY}"
                          text-anchor="middle"
                          fill="${selected ? '#FFF2C8' : '#EAE2CE'}"
                          font-family="'Plus Jakarta Sans', sans-serif"
                          font-size="10.5"
                          font-weight="${selected ? '600' : '400'}">${escapeHtml(n.shortLabel)}</text>
                      </g>
                    `;
                  }).join('')}
                </svg>

                <!-- Quick chip selector synced with compass -->
                <div class="grid grid-cols-2 gap-2 mt-4">
                  ${nodes.map(n => {
                    const selected = n.id === activeId;
                    return `
                      <button data-action="peta-select-node" data-node="${n.id}" class="text-left px-3 py-2 rounded-xl border text-[11.5px] transition-colors ${
                        selected
                          ? 'bg-gold text-[#071D16] border-gold font-semibold'
                          : 'bg-ivory/5 border-ivory/15 text-ivory/80 hover:border-gold/50'
                      }">
                        ${n.num} · ${escapeHtml(n.shortLabel)}
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- ACTIVE TERRITORY DETAIL CARD -->
              <div class="lg:col-span-6 rounded-[2rem] bg-ivory/95 hairline p-6 sm:p-8 shadow-paper space-y-5">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="text-[10.5px] uppercase tracking-[0.2em] text-gold-muted font-medium">Wilayah ${activeNode.num} &middot; ${activeNode.cardinal}</span>
                    <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-cream text-sage-dark">${escapeHtml(activeNode.theme)}</span>
                  </div>
                  <h2 class="font-serif text-[30px] sm:text-[34px] text-forest leading-[1.15]">
                    ${escapeHtml(activeNode.title)}
                  </h2>
                </div>

                <p class="text-[14px] text-charcoal-soft leading-relaxed">
                  ${escapeHtml(activeNode.echo)}
                </p>

                <!-- Perspective Reframe -->
                <div class="grid sm:grid-cols-2 gap-3">
                  <div class="rounded-2xl bg-cream-light/85 hairline p-4 space-y-1.5">
                    <p class="text-[10px] uppercase tracking-[0.18em] text-charcoal-muted">Sudut pandang lama</p>
                    <p class="font-editorial italic text-[13.5px] text-charcoal-soft leading-relaxed">${escapeHtml(activeNode.oldLens)}</p>
                  </div>
                  <div class="rounded-2xl bg-cream/90 hairline-gold p-4 space-y-1.5">
                    <p class="text-[10px] uppercase tracking-[0.18em] text-gold-muted font-medium">Sudut pandang baru</p>
                    <p class="font-editorial italic text-[13.5px] text-forest leading-relaxed">${escapeHtml(activeNode.newLens)}</p>
                  </div>
                </div>

                <!-- Guiding Questions -->
                <div class="space-y-2">
                  <p class="text-[10.5px] uppercase tracking-[0.18em] text-gold-muted">Pertanyaan Pemandu</p>
                  <ul class="space-y-2">
                    ${activeNode.questions.map(q => `
                      <li class="font-serif italic text-[19px] text-forest leading-snug">“${escapeHtml(q)}”</li>
                    `).join('')}
                  </ul>
                </div>

                <!-- Private Note per Territory -->
                <form id="petaNoteForm" data-node="${activeNode.id}" class="pt-4 border-t border-sage-dark/10 space-y-3">
                  <label for="petaNoteInput" class="block text-[12px] text-charcoal-muted">
                    ${isSample ? 'Catatan pribadi terbuka setelah menyelesaikan Cermin Diri:' : 'Catatan pribadimu di wilayah ini (menyalakan segel emas di kompas):'}
                  </label>
                  <textarea
                    id="petaNoteInput"
                    data-action-input="peta-draft"
                    data-node="${activeNode.id}"
                    rows="3"
                    ${isSample ? 'disabled' : ''}
                    placeholder="${isSample ? 'Selesaikan Cermin Diri untuk mulai mengisi catatanmu sendiri...' : 'Apa yang paling terasa dekat denganmu di wilayah ini?'}"
                    class="w-full rounded-2xl bg-cream-light/65 hairline px-4 py-3 text-[13.5px] text-charcoal placeholder:text-charcoal-muted/70 focus:border-gold resize-y disabled:opacity-60">${escapeHtml(draftVal)}</textarea>
                  ${!isSample ? `
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="text-[11px] text-charcoal-muted">Tersimpan pribadi di perangkatmu</span>
                      <button type="submit" class="inline-flex items-center gap-1.5 rounded-full bg-forest hover:bg-forest-soft text-ivory px-5 py-2 text-[12px] font-medium transition-colors">
                        ${ICONS.check} Simpan Catatan Wilayah
                      </button>
                    </div>
                  ` : ''}
                </form>

                <!-- Bridge to relevant module -->
                <div class="rounded-2xl bg-cream/65 hairline px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p class="text-[12.5px] text-charcoal-soft">${escapeHtml(activeNode.bridgeDesc)}</p>
                  <button data-nav="${activeNode.bridgeNav}" class="shrink-0 inline-flex items-center gap-1.5 text-[12px] font-medium text-forest hover:text-gold-muted transition-colors">
                    ${escapeHtml(activeNode.bridgeLabel)} ${ICONS.arrowRight}
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      /* =====================================================================
       * 10. MODUL 3: SATU PERTANYAAN HARI INI
       * ===================================================================== */
      function viewDaily() {
        const todayQ = getTodayDailyQuestion();
        const savedEntry = state.daily.entries[todayQ.id] || null;
        const answeredEntries = DAILY_QUESTIONS
          .filter(q => state.daily.entries[q.id])
          .map(q => ({ q, entry: state.daily.entries[q.id] }))
          .sort((a, b) => new Date(b.entry.updatedAt) - new Date(a.entry.updatedAt));

        return `
          <div class="max-w-3xl mx-auto space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p class="text-[11px] uppercase tracking-[0.22em] text-gold-muted mb-1.5">Refleksi Harian &middot; 32 Pertanyaan</p>
                <h1 class="font-serif text-[38px] sm:text-[46px] text-forest leading-[1.08]">Satu Pertanyaan Hari Ini</h1>
              </div>
              <div class="inline-flex rounded-full bg-cream p-1 self-start sm:self-auto">
                <button data-action="daily-tab" data-tab="today" class="px-4 py-2 rounded-full text-[12px] transition-colors ${ui.dailyTab === 'today' ? 'bg-forest text-ivory font-medium' : 'text-sage-dark hover:text-forest'}">Hari Ini</button>
                <button data-action="daily-tab" data-tab="archive" class="px-4 py-2 rounded-full text-[12px] transition-colors ${ui.dailyTab === 'archive' ? 'bg-forest text-ivory font-medium' : 'text-sage-dark hover:text-forest'}">Arsip (${answeredEntries.length}/32)</button>
              </div>
            </div>

            ${ui.dailyTab === 'today' ? `
              <div class="rounded-[2rem] forest-backdrop text-ivory p-7 sm:p-11 shadow-sanctuary border border-gold/25 space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-gold-light">
                  <span>${escapeHtml(todayQ.category)}</span>
                  <span>${escapeHtml(formatDateID())}</span>
                </div>
                <h2 class="font-serif text-[32px] sm:text-[40px] leading-[1.16] text-ivory">
                  “${escapeHtml(todayQ.question)}”
                </h2>
                <p class="font-editorial italic text-[14.5px] text-ivory/78 leading-relaxed">
                  ${escapeHtml(todayQ.whisper)}
                </p>
                <div class="pt-2 flex flex-wrap items-center gap-3">
                  <button data-action="open-share-card" data-qid="${todayQ.id}" class="inline-flex items-center gap-2 rounded-full bg-gold hover:bg-gold-light text-[#071D16] font-semibold px-5 py-2.5 text-[12px] transition-colors">
                    ${ICONS.download} Kartu Visual PNG
                  </button>
                  <button data-action="copy-daily-question" data-qid="${todayQ.id}" class="inline-flex items-center gap-2 rounded-full border border-ivory/30 hover:border-gold-light text-ivory/90 px-4 py-2.5 text-[12px] transition-colors">
                    ${ICONS.copy} Salin Pertanyaan
                  </button>
                </div>
              </div>

              <form id="dailyForm" data-qid="${todayQ.id}" class="rounded-[2rem] bg-ivory/95 hairline p-6 sm:p-8 shadow-paper space-y-4">
                <label for="dailyResponseInput" class="block font-serif text-[25px] text-forest">
                  Ruang Jawaban Pribadimu
                </label>
                <p class="text-[13px] text-charcoal-muted">
                  Tersimpan pribadi di perangkatmu. Tidak ada yang membaca atau menilai tulisan ini.
                </p>
                <textarea
                  id="dailyResponseInput"
                  rows="5"
                  placeholder="Tuliskan pikiran pertamamu, sependek apa pun..."
                  class="w-full rounded-2xl bg-cream-light/65 hairline px-5 py-4 font-editorial text-[15px] leading-relaxed text-charcoal placeholder:text-charcoal-muted/70 focus:border-gold resize-y">${escapeHtml(savedEntry ? savedEntry.text : '')}</textarea>
                <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span class="text-[11.5px] text-charcoal-muted">
                    ${savedEntry ? `Terakhir diperbarui: ${escapeHtml(formatShortDateID(savedEntry.updatedAt))}` : 'Belum ada jawaban tersimpan hari ini.'}
                  </span>
                  <button type="submit" class="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-soft text-ivory px-6 py-2.5 text-[12px] tracking-[0.08em] uppercase font-medium transition-colors">
                    ${ICONS.check} Simpan Refleksi
                  </button>
                </div>
              </form>
            ` : `
              <div class="space-y-6">
                ${answeredEntries.length ? `
                  <div class="space-y-3">
                    <h2 class="font-serif text-[26px] text-forest">Refleksi yang Pernah Kamu Tulis</h2>
                    ${answeredEntries.map(({ q, entry }) => `
                      <article class="rounded-3xl bg-cream/75 hairline-gold p-5 sm:p-6 space-y-2.5">
                        <div class="flex items-center justify-between gap-2 text-[11px] text-gold-muted uppercase tracking-[0.16em]">
                          <span>${escapeHtml(q.category)}</span>
                          <span>${escapeHtml(formatShortDateID(entry.updatedAt))}</span>
                        </div>
                        <h3 class="font-serif text-[23px] text-forest leading-snug">“${escapeHtml(q.question)}”</h3>
                        <p class="font-editorial text-[14.5px] text-charcoal-soft whitespace-pre-line leading-relaxed">${escapeHtml(entry.text)}</p>
                        <button data-action="open-share-card" data-qid="${q.id}" class="inline-flex items-center gap-1.5 text-[12px] text-sage-dark hover:text-forest pt-1">
                          ${ICONS.share} Simpan Kartu Pertanyaan
                        </button>
                      </article>
                    `).join('')}
                  </div>
                ` : `
                  <div class="rounded-3xl bg-ivory/90 hairline p-8 text-center">
                    <p class="font-serif italic text-[22px] text-forest mb-1">Belum ada jawaban tersimpan.</p>
                    <p class="text-[13px] text-charcoal-muted">Mulailah dari satu pertanyaan hari ini ketika kamu merasa siap.</p>
                  </div>
                `}

                <div class="space-y-3">
                  <h2 class="font-serif text-[26px] text-forest">Pustaka 32 Pertanyaan Harian</h2>
                  <div class="grid sm:grid-cols-2 gap-3">
                    ${DAILY_QUESTIONS.map((q, i) => `
                      <div class="rounded-2xl bg-ivory/95 hairline p-4 flex flex-col justify-between gap-3">
                        <div>
                          <span class="text-[10.5px] uppercase tracking-[0.16em] text-gold-muted">${i + 1} · ${escapeHtml(q.category)}</span>
                          <p class="font-serif text-[20px] text-forest leading-snug mt-1">“${escapeHtml(q.question)}”</p>
                        </div>
                        <div class="flex items-center justify-between text-[11.5px]">
                          <span class="${state.daily.entries[q.id] ? 'text-forest font-medium' : 'text-charcoal-muted'}">
                            ${state.daily.entries[q.id] ? 'Sudah dijawab' : 'Belum dijawab'}
                          </span>
                          <button data-action="open-share-card" data-qid="${q.id}" class="text-sage-dark hover:text-forest inline-flex items-center gap-1">
                            ${ICONS.share} Kartu
                          </button>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>
            `}
          </div>
        `;
      }

      /* =====================================================================
       * 11. MODUL 4: JURNAL RASA (PRIVAT & CRUD LENGKAP)
       * ===================================================================== */
      function getFilteredJournals() {
        const q = (ui.journalSearch || '').trim().toLowerCase();
        return state.journals.filter(entry => {
          const matchEmotion = ui.journalFilterEmotion === 'Semua' || entry.emotion === ui.journalFilterEmotion;
          const matchText = !q ||
            (entry.title || '').toLowerCase().includes(q) ||
            (entry.body || '').toLowerCase().includes(q) ||
            (entry.emotion || '').toLowerCase().includes(q);
          return matchEmotion && matchText;
        });
      }

      function renderJournalArchiveList() {
        const filtered = getFilteredJournals();
        if (!filtered.length) {
          return `
            <div class="rounded-3xl bg-ivory/90 hairline p-10 text-center space-y-2">
              <p class="font-serif italic text-[24px] text-forest">Belum ada catatan yang cocok.</p>
              <p class="text-[13px] text-charcoal-muted">Coba ubah kata kunci pencarian atau mulai menulis catatan baru.</p>
            </div>
          `;
        }
        return filtered.map(entry => {
          const em = EMOTIONS.find(e => e.id === entry.emotion) || EMOTIONS[0];
          return `
            <article class="rounded-3xl bg-ivory/95 hairline p-6 shadow-paper space-y-3">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div class="flex flex-wrap items-center gap-2 mb-1.5">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cream text-[11px] text-forest">
                      <span class="w-2 h-2 rounded-full" style="background:${em.color}"></span>
                      ${escapeHtml(entry.emotion)}
                    </span>
                    <span class="text-[11.5px] text-charcoal-muted">${escapeHtml(formatDateID(entry.createdAt))}</span>
                    ${entry.isSample ? '<span class="text-[10.5px] px-2 py-0.5 rounded-full border border-gold/40 text-gold-muted">Contoh</span>' : ''}
                  </div>
                  <h3 class="font-serif text-[26px] text-forest leading-tight">${escapeHtml(entry.title || 'Catatan tanpa judul')}</h3>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button data-action="journal-edit" data-id="${escapeHtml(entry.id)}" class="p-2 rounded-full bg-cream/80 hover:bg-cream text-sage-dark hover:text-forest transition-colors" aria-label="Edit catatan">${ICONS.edit}</button>
                  <button data-action="journal-delete" data-id="${escapeHtml(entry.id)}" class="p-2 rounded-full bg-cream/80 hover:bg-[#8F4B3E]/15 text-sage-dark hover:text-[#8F4B3E] transition-colors" aria-label="Hapus catatan">${ICONS.trash}</button>
                </div>
              </div>
              <p class="font-editorial text-[14.5px] text-charcoal-soft leading-[1.82] whitespace-pre-line">${escapeHtml(entry.body)}</p>
            </article>
          `;
        }).join('');
      }

      function viewJurnal() {
        const editingEntry = ui.journalEditingId
          ? state.journals.find(j => j.id === ui.journalEditingId)
          : null;
        const validPreselect = EMOTIONS.some(em => em.id === ui.journalPreselectEmotion)
          ? ui.journalPreselectEmotion
          : 'Tenang';
        const activeEmotion = editingEntry ? editingEntry.emotion : validPreselect;

        return `
          <div class="max-w-3xl mx-auto space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p class="text-[11px] uppercase tracking-[0.22em] text-gold-muted mb-1.5">Ruang Menulis Pribadi</p>
                <h1 class="font-serif text-[38px] sm:text-[46px] text-forest leading-[1.08]">Jurnal Rasa</h1>
              </div>
              <div class="inline-flex rounded-full bg-cream p-1 self-start sm:self-auto">
                <button data-action="journal-tab" data-tab="write" class="px-4 py-2 rounded-full text-[12px] transition-colors ${ui.journalTab === 'write' ? 'bg-forest text-ivory font-medium' : 'text-sage-dark hover:text-forest'}">${editingEntry ? 'Edit Catatan' : 'Tulis Baru'}</button>
                <button data-action="journal-tab" data-tab="archive" class="px-4 py-2 rounded-full text-[12px] transition-colors ${ui.journalTab === 'archive' ? 'bg-forest text-ivory font-medium' : 'text-sage-dark hover:text-forest'}">Riwayat (${state.journals.length})</button>
              </div>
            </div>

            ${ui.journalSavedInvite ? `
              <div class="rounded-3xl bg-cream/85 hairline-gold p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-rise">
                <div class="space-y-1">
                  <p class="font-serif italic text-[21px] text-forest leading-snug">“Terima kasih sudah memberi ruang bagi rasamu hari ini.”</p>
                  <p class="text-[13px] text-charcoal-soft">Jika suatu saat ingin merasakan percakapan yang hangat tanpa penghakiman, Ruang Reksarasa terbuka untukmu.</p>
                </div>
                <button data-nav="komunitas" class="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-forest text-ivory px-5 py-2.5 text-[12px] font-medium">
                  Temukan Ruangmu ${ICONS.arrowRight}
                </button>
              </div>
            ` : ''}

            ${ui.journalTab === 'write' ? `
              <form id="journalForm" class="rounded-[2rem] bg-ivory/95 hairline p-6 sm:p-9 shadow-paper space-y-6">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-sage-dark/10">
                  <span class="text-[12.5px] text-sage-dark font-medium">${escapeHtml(formatDateID(editingEntry ? editingEntry.createdAt : undefined))}</span>
                  <span class="text-[11px] px-2.5 py-1 rounded-full bg-cream text-charcoal-muted">Tersimpan privat di perangkat ini</span>
                </div>

                <div>
                  <label class="block text-[12px] uppercase tracking-[0.16em] text-gold-muted mb-3">Bagaimana rasamu sekarang?</label>
                  <div class="flex flex-wrap gap-2" id="emotionChipsWrap">
                    ${EMOTIONS.map(e => {
                      const selected = activeEmotion === e.id;
                      return `
                        <button
                          type="button"
                          data-action="select-emotion"
                          data-emotion="${escapeHtml(e.id)}"
                          class="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-[12.5px] transition-all ${
                            selected
                              ? 'bg-forest text-ivory border-forest'
                              : 'bg-cream-light/70 border-sage-dark/15 text-charcoal hover:border-gold'
                          }">
                          <span class="w-2 h-2 rounded-full shrink-0" style="background:${e.color}"></span>
                          ${escapeHtml(e.id)}
                        </button>
                      `;
                    }).join('')}
                  </div>
                  <input type="hidden" id="journalEmotionInput" value="${escapeHtml(activeEmotion)}" />
                </div>

                <div>
                  <label for="journalTitleInput" class="block text-[12px] uppercase tracking-[0.16em] text-gold-muted mb-2">Judul (opsional)</label>
                  <input
                    id="journalTitleInput"
                    type="text"
                    value="${escapeHtml(editingEntry ? editingEntry.title : '')}"
                    placeholder="Beri nama sederhana untuk hari ini..."
                    class="w-full rounded-2xl bg-cream-light/65 hairline px-4 py-3 font-serif text-[23px] text-forest placeholder:text-charcoal-muted/60 focus:border-gold" />
                </div>

                <div>
                  <label for="journalBodyInput" class="block font-editorial italic text-[14px] text-charcoal-soft mb-2">
                    “Tidak perlu menyusun kata-kata dengan sempurna. Tuliskan saja apa yang sedang kamu rasakan.”
                  </label>
                  <textarea
                    id="journalBodyInput"
                    rows="8"
                    required
                    placeholder="Mulai dari apa yang paling terasa hari ini..."
                    class="w-full rounded-2xl bg-cream-light/65 hairline px-5 py-4 font-editorial text-[15.5px] leading-[1.85] text-charcoal placeholder:text-charcoal-muted/65 focus:border-gold resize-y">${escapeHtml(editingEntry ? editingEntry.body : '')}</textarea>
                </div>

                <div class="flex flex-wrap items-center justify-end gap-3 pt-1">
                  ${editingEntry ? `
                    <button type="button" data-action="journal-cancel-edit" class="px-5 py-2.5 rounded-full bg-cream text-sage-dark hover:text-forest text-[12.5px]">Batal Edit</button>
                  ` : ''}
                  <button type="submit" class="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-soft text-ivory px-7 py-3 text-[12px] tracking-[0.12em] uppercase font-medium transition-colors shadow-paper">
                    ${ICONS.check} ${editingEntry ? 'Simpan Perubahan' : 'Simpan ke Jurnal'}
                  </button>
                </div>
              </form>
            ` : `
              <div class="space-y-4">
                <div class="flex flex-col sm:flex-row gap-3">
                  <div class="relative flex-1">
                    <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-muted">${ICONS.search}</span>
                    <input
                      id="journalSearchInput"
                      type="search"
                      value="${escapeHtml(ui.journalSearch)}"
                      placeholder="Cari judul atau isi catatan..."
                      class="w-full rounded-full bg-ivory/95 hairline pl-10 pr-4 py-2.5 text-[13.5px] text-charcoal placeholder:text-charcoal-muted/70 focus:border-gold" />
                  </div>
                  <select id="journalFilterEmotion" class="rounded-full bg-ivory/95 hairline px-4 py-2.5 text-[13px] text-charcoal focus:border-gold">
                    <option value="Semua" ${ui.journalFilterEmotion === 'Semua' ? 'selected' : ''}>Semua perasaan</option>
                    ${EMOTIONS.map(e => `<option value="${escapeHtml(e.id)}" ${ui.journalFilterEmotion === e.id ? 'selected' : ''}>${escapeHtml(e.id)}</option>`).join('')}
                  </select>
                </div>
                <div id="journalListContainer" class="space-y-4">
                  ${renderJournalArchiveList()}
                </div>
              </div>
            `}
          </div>
        `;
      }

      /* =====================================================================
       * 12. MODUL 5: SURAT YANG TAK TERKIRIM
       * ===================================================================== */
      function viewSurat() {
        const editingLetter = ui.suratEditingId
          ? state.letters.find(l => l.id === ui.suratEditingId)
          : null;
        const activeRecipient = editingLetter ? editingLetter.recipient : ui.suratRecipient;
        const recObj = LETTER_RECIPIENTS.find(r => r.id === activeRecipient) || LETTER_RECIPIENTS[0];

        return `
          <div class="max-w-3xl mx-auto space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p class="text-[11px] uppercase tracking-[0.22em] text-gold-muted mb-1.5">Menulis yang Tertahan</p>
                <h1 class="font-serif text-[38px] sm:text-[46px] text-forest leading-[1.08]">Surat yang Tak Terkirim</h1>
              </div>
              <div class="inline-flex rounded-full bg-cream p-1 self-start sm:self-auto">
                <button data-action="surat-tab" data-tab="write" class="px-4 py-2 rounded-full text-[12px] transition-colors ${ui.suratTab === 'write' ? 'bg-forest text-ivory font-medium' : 'text-sage-dark hover:text-forest'}">${editingLetter ? 'Edit Surat' : 'Tulis Surat'}</button>
                <button data-action="surat-tab" data-tab="archive" class="px-4 py-2 rounded-full text-[12px] transition-colors ${ui.suratTab === 'archive' ? 'bg-forest text-ivory font-medium' : 'text-sage-dark hover:text-forest'}">Arsip (${state.letters.length})</button>
              </div>
            </div>

            ${ui.suratTab === 'write' ? `
              <div class="rounded-2xl bg-cream/75 hairline px-5 py-4 font-editorial italic text-[14px] text-charcoal-soft leading-relaxed">
                “Ada kata-kata yang tidak pernah sempat kita sampaikan. Mungkin hari ini adalah waktu yang tepat untuk menuliskannya, meskipun tidak harus mengirimkannya.”
              </div>

              <form id="suratForm" class="rounded-[2rem] bg-ivory/95 hairline p-6 sm:p-9 shadow-paper space-y-5">
                <div>
                  <label class="block text-[11.5px] uppercase tracking-[0.18em] text-gold-muted mb-2.5">Kepada siapa surat ini ditujukan?</label>
                  <div class="flex flex-wrap gap-2">
                    ${LETTER_RECIPIENTS.map(r => {
                      const active = r.id === activeRecipient;
                      return `
                        <button type="button" data-action="surat-recipient" data-recipient="${escapeHtml(r.id)}" class="px-3.5 py-2 rounded-full border text-[12.5px] transition-all ${
                          active
                            ? 'bg-forest text-ivory border-forest'
                            : 'bg-cream-light/70 border-sage-dark/15 text-charcoal hover:border-gold'
                        }">${escapeHtml(r.id)}</button>
                      `;
                    }).join('')}
                  </div>
                  <p class="mt-3 text-[13px] text-sage-dark italic font-editorial">${escapeHtml(recObj.prompt)}</p>
                </div>

                <div>
                  <label for="suratTitleInput" class="block text-[11.5px] uppercase tracking-[0.18em] text-gold-muted mb-2">Judul Surat (opsional)</label>
                  <input
                    id="suratTitleInput"
                    type="text"
                    value="${escapeHtml(editingLetter ? editingLetter.title : '')}"
                    placeholder="Misalnya: Hal yang tidak sempat aku ceritakan..."
                    class="w-full rounded-2xl bg-cream-light/65 hairline px-4 py-3 font-serif text-[23px] text-forest placeholder:text-charcoal-muted/60 focus:border-gold" />
                </div>

                <div>
                  <div class="rounded-2xl hairline-gold overflow-hidden">
                    <textarea
                      id="suratBodyInput"
                      rows="10"
                      required
                      placeholder="${escapeHtml(activeRecipient)},&#10;&#10;Tuliskan kata-katamu di sini dengan tenang..."
                      class="w-full letter-paper px-6 py-4 font-editorial text-[15.5px] text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none resize-y">${escapeHtml(editingLetter ? editingLetter.body : '')}</textarea>
                  </div>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div class="flex flex-wrap gap-2">
                    <button type="button" data-action="surat-copy-draft" class="inline-flex items-center gap-1.5 rounded-full bg-cream text-sage-dark hover:text-forest px-4 py-2 text-[12px] transition-colors">
                      ${ICONS.copy} Salin
                    </button>
                    <button type="button" data-action="surat-download-draft" class="inline-flex items-center gap-1.5 rounded-full bg-cream text-sage-dark hover:text-forest px-4 py-2 text-[12px] transition-colors">
                      ${ICONS.download} Unduh .txt
                    </button>
                  </div>
                  <div class="flex items-center gap-2">
                    ${editingLetter ? `<button type="button" data-action="surat-cancel-edit" class="px-4 py-2.5 rounded-full bg-cream text-sage-dark text-[12px]">Batal</button>` : ''}
                    <button type="submit" class="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-soft text-ivory px-6 py-3 text-[12px] tracking-[0.12em] uppercase font-medium transition-colors shadow-paper">
                      ${ICONS.check} Simpan Surat
                    </button>
                  </div>
                </div>
              </form>
            ` : `
              <div class="space-y-4">
                ${state.letters.length ? state.letters.map(l => `
                  <article class="rounded-3xl bg-ivory/95 hairline p-6 shadow-paper space-y-3">
                    <div class="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div class="flex flex-wrap items-center gap-2 mb-1.5">
                          <span class="px-2.5 py-0.5 rounded-full bg-cream text-[11px] text-gold-muted font-medium">${escapeHtml(l.recipient)}</span>
                          <span class="text-[11.5px] text-charcoal-muted">${escapeHtml(formatDateID(l.createdAt))}</span>
                          ${l.isSample ? '<span class="text-[10.5px] px-2 py-0.5 rounded-full border border-gold/40 text-gold-muted">Contoh</span>' : ''}
                        </div>
                        <h3 class="font-serif text-[26px] text-forest leading-tight">${escapeHtml(l.title || 'Surat tanpa judul')}</h3>
                      </div>
                      <div class="flex items-center gap-1.5 shrink-0">
                        <button data-action="surat-copy-id" data-id="${escapeHtml(l.id)}" class="p-2 rounded-full bg-cream/80 hover:bg-cream text-sage-dark hover:text-forest" aria-label="Salin surat">${ICONS.copy}</button>
                        <button data-action="surat-download-id" data-id="${escapeHtml(l.id)}" class="p-2 rounded-full bg-cream/80 hover:bg-cream text-sage-dark hover:text-forest" aria-label="Unduh surat">${ICONS.download}</button>
                        <button data-action="surat-edit" data-id="${escapeHtml(l.id)}" class="p-2 rounded-full bg-cream/80 hover:bg-cream text-sage-dark hover:text-forest" aria-label="Edit surat">${ICONS.edit}</button>
                        <button data-action="surat-delete" data-id="${escapeHtml(l.id)}" class="p-2 rounded-full bg-cream/80 hover:bg-[#8F4B3E]/15 text-sage-dark hover:text-[#8F4B3E]" aria-label="Hapus surat">${ICONS.trash}</button>
                      </div>
                    </div>
                    <div class="rounded-2xl bg-cream-light/60 p-5 font-editorial text-[14.5px] leading-[1.85] text-charcoal-soft whitespace-pre-line">${escapeHtml(l.body)}</div>
                  </article>
                `).join('') : `
                  <div class="rounded-3xl bg-ivory/90 hairline p-10 text-center space-y-2">
                    <p class="font-serif italic text-[24px] text-forest">Belum ada surat yang tersimpan.</p>
                    <p class="text-[13px] text-charcoal-muted">Kapan pun kamu ingin menulis yang tertahan, ruang ini selalu menunggu.</p>
                  </div>
                `}
              </div>
            `}
          </div>
        `;
      }

      /* =====================================================================
       * 13. MODUL 6: AKSARA RASA (PUSTAKA 16 ESAI & PEMBACA EDITORIAL)
       * ===================================================================== */
      function getFilteredAksara() {
        const q = (ui.aksaraSearch || '').trim().toLowerCase();
        return AKSARA_ARTICLES.filter(a => {
          const matchCat = ui.aksaraCategory === 'Semua' || a.category === ui.aksaraCategory;
          const matchBookmark = !ui.aksaraOnlyBookmarks || state.bookmarks.includes(a.id);
          const matchSearch = !q ||
            a.title.toLowerCase().includes(q) ||
            a.category.toLowerCase().includes(q) ||
            a.body.join(' ').toLowerCase().includes(q);
          return matchCat && matchBookmark && matchSearch;
        });
      }

      function renderAksaraList() {
        const list = getFilteredAksara();
        if (!list.length) {
          return `
            <div class="rounded-3xl bg-ivory/90 hairline p-10 text-center space-y-2 col-span-full">
              <p class="font-serif italic text-[24px] text-forest">Tidak ada bacaan yang cocok.</p>
              <p class="text-[13px] text-charcoal-muted">Coba pilih kategori lain atau hapus kata kunci pencarian.</p>
            </div>
          `;
        }
        return list.map(a => {
          const saved = state.bookmarks.includes(a.id);
          return `
            <article class="rounded-3xl bg-ivory/95 hairline p-6 shadow-paper flex flex-col justify-between module-card-hover">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="text-[10.5px] uppercase tracking-[0.18em] text-gold-muted font-medium">${escapeHtml(a.category)}</span>
                  <button data-action="aksara-bookmark" data-id="${escapeHtml(a.id)}" class="p-1.5 rounded-full hover:bg-cream text-gold-muted transition-colors" aria-label="Simpan bacaan">
                    ${saved ? ICONS.bookmarkFilled : ICONS.bookmark}
                  </button>
                </div>
                <button data-action="aksara-read" data-id="${escapeHtml(a.id)}" class="text-left block w-full group">
                  <h3 class="font-serif text-[26px] text-forest leading-[1.18] mb-2.5 group-hover:text-gold-muted transition-colors">${escapeHtml(a.title)}</h3>
                  <p class="font-editorial text-[13.5px] text-charcoal-soft leading-relaxed line-clamp-3">${escapeHtml(a.body[0])}</p>
                </button>
              </div>
              <div class="mt-5 pt-4 border-t border-sage-dark/10 flex items-center justify-between text-[12px]">
                <span class="text-charcoal-muted">${escapeHtml(a.readTime)}</span>
                <button data-action="aksara-read" data-id="${escapeHtml(a.id)}" class="inline-flex items-center gap-1.5 font-medium text-forest hover:text-gold-muted transition-colors">
                  Baca utuh ${ICONS.arrowRight}
                </button>
              </div>
            </article>
          `;
        }).join('');
      }

      function viewAksara() {
        return `
          <div class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p class="text-[11px] uppercase tracking-[0.22em] text-gold-muted mb-1.5">Pustaka Refleksi &middot; ${AKSARA_ARTICLES.length} Tulisan</p>
                <h1 class="font-serif text-[38px] sm:text-[46px] text-forest leading-[1.08]">Aksara Rasa</h1>
                <p class="text-[14px] text-charcoal-soft mt-1.5 max-w-xl">
                  Bacaan pendek yang tidak ingin menggurui—sekadar menemani sore yang pelan atau pikiran yang sedang ramai.
                </p>
              </div>
              <button data-action="aksara-toggle-saved" class="self-start sm:self-auto inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[12px] border transition-colors ${
                ui.aksaraOnlyBookmarks
                  ? 'bg-forest text-ivory border-forest'
                  : 'bg-ivory/90 border-sage-dark/15 text-sage-dark hover:border-gold'
              }">
                ${ui.aksaraOnlyBookmarks ? ICONS.bookmarkFilled : ICONS.bookmark}
                Tersimpan (${state.bookmarks.length})
              </button>
            </div>

            <div class="space-y-3">
              <div class="relative max-w-md">
                <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-muted">${ICONS.search}</span>
                <input
                  id="aksaraSearchInput"
                  type="search"
                  value="${escapeHtml(ui.aksaraSearch)}"
                  placeholder="Cari judul atau tema renungan..."
                  class="w-full rounded-full bg-ivory/95 hairline pl-10 pr-4 py-2.5 text-[13.5px] text-charcoal placeholder:text-charcoal-muted/70 focus:border-gold" />
              </div>

              <div class="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                ${AKSARA_CATEGORIES.map(cat => {
                  const active = ui.aksaraCategory === cat;
                  return `
                    <button data-action="aksara-category" data-category="${escapeHtml(cat)}" class="shrink-0 px-4 py-2 rounded-full border text-[12px] transition-colors ${
                      active
                        ? 'bg-forest text-ivory border-forest font-medium'
                        : 'bg-ivory/90 border-sage-dark/15 text-sage-dark hover:border-gold'
                    }">${escapeHtml(cat)}</button>
                  `;
                }).join('')}
              </div>
            </div>

            <div id="aksaraListContainer" class="grid sm:grid-cols-2 gap-4 sm:gap-5">
              ${renderAksaraList()}
            </div>
          </div>
        `;
      }

      function openAksaraReader(articleId) {
        const idx = AKSARA_ARTICLES.findIndex(a => a.id === articleId);
        if (idx === -1) return;
        const a = AKSARA_ARTICLES[idx];
        const prev = AKSARA_ARTICLES[idx - 1];
        const next = AKSARA_ARTICLES[idx + 1];
        const saved = state.bookmarks.includes(a.id);
        const sz = ['sm', 'md', 'lg'].includes(state.readerSize) ? state.readerSize : 'md';
        const bodySizeClass = sz === 'sm' ? 'text-[14.5px] leading-[1.82]' : sz === 'lg' ? 'text-[18px] leading-[1.92]' : 'text-[16px] leading-[1.88]';

        const modalRoot = document.getElementById('modalRoot');
        if (!modalRoot) return;
        modalRoot.innerHTML = `
          <div class="fixed inset-0 bg-forest-deep/75 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-6 animate-fade-rise overflow-y-auto" data-action="close-modal-bg">
            <div class="bg-ivory w-full max-w-2xl rounded-t-[2rem] sm:rounded-[2rem] shadow-sanctuary max-h-[92vh] overflow-y-auto border border-gold/25">
              <div class="sticky top-0 z-10 bg-ivory/95 backdrop-blur-md border-b border-sage-dark/[0.12] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
                <span class="text-[10.5px] uppercase tracking-[0.18em] text-gold-muted truncate min-w-0">${escapeHtml(a.category)} &middot; ${escapeHtml(a.readTime)}</span>
                <div class="flex items-center gap-0.5 sm:gap-1 shrink-0 ml-auto">
                  <div class="inline-flex items-center rounded-full bg-cream/80 p-0.5 mr-1">
                    ${['sm', 'md', 'lg'].map(s => `
                      <button data-action="reader-font-size" data-size="${s}" data-id="${escapeHtml(a.id)}" class="px-2 py-1 rounded-full text-[11px] transition-colors ${sz === s ? 'bg-forest text-ivory font-semibold' : 'text-sage-dark hover:text-forest'}" aria-label="${s === 'sm' ? 'Perkecil huruf' : s === 'lg' ? 'Perbesar huruf' : 'Ukuran huruf normal'}">${s === 'sm' ? 'A-' : s === 'lg' ? 'A+' : 'A'}</button>
                    `).join('')}
                  </div>
                  <button id="readerThemeToggle" data-action="toggle-theme" class="p-2 rounded-full hover:bg-cream text-gold-muted transition-colors" aria-label="Ganti mode siang atau malam">
                    ${state.theme === 'dark' ? ICONS.sun : ICONS.moon}
                  </button>
                  <button data-action="aksara-bookmark-modal" data-id="${escapeHtml(a.id)}" class="p-2 rounded-full hover:bg-cream text-gold-muted transition-colors" aria-label="Simpan bacaan">
                    ${saved ? ICONS.bookmarkFilled : ICONS.bookmark}
                  </button>
                  <button data-action="aksara-share" data-id="${escapeHtml(a.id)}" class="p-2 rounded-full hover:bg-cream text-sage-dark transition-colors" aria-label="Salin dan bagikan">
                    ${ICONS.share}
                  </button>
                  <button data-action="close-modal" class="p-2 rounded-full hover:bg-cream text-sage-dark transition-colors" aria-label="Tutup">
                    ${ICONS.close}
                  </button>
                </div>
              </div>

              <div class="px-6 sm:px-11 py-8 sm:py-10">
                <h2 class="font-serif text-[34px] sm:text-[42px] text-forest leading-[1.12] mb-6">${escapeHtml(a.title)}</h2>
                <div id="readerArticleBody" class="space-y-5 font-editorial ${bodySizeClass} text-charcoal transition-all">
                  ${a.body.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
                </div>

                ${ornamentDividerSvg()}

                <div class="rounded-3xl bg-cream/80 hairline-gold p-6 text-center space-y-3">
                  <p class="text-[10.5px] uppercase tracking-[0.2em] text-gold-muted">Pertanyaan untuk Direnungkan</p>
                  <p class="font-serif italic text-[23px] text-forest leading-snug">“${escapeHtml(a.question)}”</p>
                  <button data-action="aksara-to-journal" data-id="${escapeHtml(a.id)}" class="mt-1 inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-soft text-ivory px-5 py-2.5 text-[12px] font-medium transition-colors">
                    Tulis Renunganku di Jurnal Rasa ${ICONS.arrowRight}
                  </button>
                </div>

                <div class="mt-8 pt-6 border-t border-sage-dark/10 flex items-center justify-between gap-4 text-[12.5px]">
                  ${prev ? `<button data-action="aksara-read" data-id="${escapeHtml(prev.id)}" class="inline-flex items-center gap-1.5 text-sage-dark hover:text-forest text-left max-w-[46%] truncate">${ICONS.arrowLeft} ${escapeHtml(prev.title)}</button>` : '<span></span>'}
                  ${next ? `<button data-action="aksara-read" data-id="${escapeHtml(next.id)}" class="inline-flex items-center gap-1.5 text-sage-dark hover:text-forest text-right max-w-[46%] truncate">${escapeHtml(next.title)} ${ICONS.arrowRight}</button>` : '<span></span>'}
                </div>
              </div>
            </div>
          </div>
        `;
      }

      /* =====================================================================
       * 14. MODUL 7: RUANG CERITA / KOMUNITAS REKSARASA
       * ===================================================================== */
      function viewKomunitas() {
        const waReady = isWhatsappConfigured();
        const values = [
          'Tidak menghakimi.',
          'Tidak memaksakan pendapat.',
          'Menghargai perjalanan setiap individu.',
          'Mendengarkan sebelum memberi nasihat.',
          'Bertumbuh melalui percakapan dan refleksi.'
        ];
        const activities = [
          { name: 'Ruang Rasa', desc: 'Diskusi hangat dan refleksi berkala tentang pertanyaan-pertanyaan yang sering kita simpan sendiri.' },
          { name: 'Surat untuk Diri', desc: 'Program menulis reflektif terpandu untuk merawat kejujuran terhadap perasaan dan perjalanan hidup.' },
          { name: 'Lingkar Cerita', desc: 'Sesi berbagi pengalaman hidup dalam suasana intim, setara, dan saling mendengarkan.' },
          { name: 'Temu Rasa', desc: 'Pertemuan komunitas secara luring maupun daring untuk merawat kehangatan antar-sahabat Reksarasa.' }
        ];

        return `
          <div class="space-y-8">
            <section class="rounded-[2rem] forest-backdrop text-ivory p-8 sm:p-12 lg:p-14 shadow-sanctuary border border-gold/25 relative overflow-hidden">
              <div class="max-w-2xl space-y-5 relative z-10">
                <p class="text-[11px] uppercase tracking-[0.22em] text-gold-light">Ruang Cerita &middot; Komunitas Reksarasa</p>
                <h1 class="font-serif text-[38px] sm:text-[50px] leading-[1.08] text-ivory">
                  Kamu Tidak Harus Menjalani Semuanya Sendirian.
                </h1>
                <p class="text-[15px] text-ivory/82 leading-[1.82] font-light">
                  Ada banyak hal dalam hidup yang sulit dijelaskan kepada orang lain. Ada pertanyaan yang belum menemukan jawabannya. Ada pengalaman yang mungkin hanya bisa dipahami oleh mereka yang pernah merasakannya.
                </p>
                <p class="text-[15px] text-ivory/82 leading-[1.82] font-light">
                  Di <strong class="text-gold-light font-medium">RUANG REKSARASA</strong>, kita tidak berkumpul untuk menjadi manusia yang paling tahu. Kita hadir untuk saling mendengarkan, berbagi cerita, bertukar perspektif, dan bertumbuh bersama.
                </p>
                <div class="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-3">
                  ${waReady ? `
                    <a href="${escapeHtml(WHATSAPP_COMMUNITY_URL)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-gold-light text-[#071D16] font-semibold px-7 py-3.5 text-[12px] tracking-[0.14em] uppercase transition-colors shadow-goldSoft">
                      Bergabung dengan Ruang Reksarasa ${ICONS.arrowRight}
                    </a>
                  ` : `
                    <button data-action="community-join" class="inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-gold-light text-[#071D16] font-semibold px-7 py-3.5 text-[12px] tracking-[0.14em] uppercase transition-colors shadow-goldSoft">
                      Bergabung dengan Ruang Reksarasa ${ICONS.arrowRight}
                    </button>
                  `}
                  <button data-action="open-philosophy" class="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/30 hover:border-gold-light text-ivory/90 px-6 py-3.5 text-[13px] transition-colors">
                    Kenali Filosofi Reksarasa
                  </button>
                </div>
              </div>
            </section>

            <section class="grid lg:grid-cols-12 gap-6">
              <div class="lg:col-span-5 rounded-3xl bg-cream/80 hairline-gold p-7 space-y-4">
                <p class="text-[10.5px] uppercase tracking-[0.2em] text-gold-muted font-medium">Nilai yang Kami Jaga</p>
                <h2 class="font-serif text-[30px] text-forest leading-tight">Adab Duduk Bersama</h2>
                <ul class="space-y-3 pt-1">
                  ${values.map((v, i) => `
                    <li class="flex items-start gap-3 text-[14px] text-charcoal-soft leading-relaxed">
                      <span class="font-serif italic text-[19px] text-gold-muted leading-none mt-0.5">0${i + 1}</span>
                      <span>${escapeHtml(v)}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>

              <div class="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                ${activities.map((act, i) => `
                  <div class="rounded-3xl bg-ivory/95 hairline p-6 shadow-paper flex flex-col justify-between">
                    <div>
                      <span class="font-serif italic text-[18px] text-gold-muted block mb-2">0${i + 1}</span>
                      <h3 class="font-serif text-[25px] text-forest mb-2">${escapeHtml(act.name)}</h3>
                      <p class="text-[13.5px] text-charcoal-soft leading-relaxed">${escapeHtml(act.desc)}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </section>

            <section class="space-y-4">
              <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <h2 class="font-serif text-[30px] text-forest">Gema dari Lingkar Cerita</h2>
                <p class="text-[12.5px] text-charcoal-muted">Suara sederhana dari teman-teman seperjalanan.</p>
              </div>
              <div class="grid md:grid-cols-3 gap-4">
                ${COMMUNITY_ECHOES.map(e => `
                  <figure class="rounded-3xl bg-ivory/95 hairline p-6 shadow-paper flex flex-col justify-between gap-4">
                    <blockquote class="font-editorial italic text-[14px] text-charcoal-soft leading-relaxed">${escapeHtml(e.quote)}</blockquote>
                    <figcaption class="text-[11px] uppercase tracking-[0.16em] text-gold-muted">&mdash; ${escapeHtml(e.by)}</figcaption>
                  </figure>
                `).join('')}
              </div>
            </section>
          </div>
        `;
      }

      /* =====================================================================
       * 15. CANVAS GENERATOR: KARTU HARIAN & POSTER PETA PERJALANAN DIRI
       * ===================================================================== */
      function drawCanvasLotusMark(ctx, cx, cy, scale = 1) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(scale, scale);

        ctx.strokeStyle = '#E9D39D';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, 4, 24, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();

        ctx.fillStyle = '#E9D39D';
        ctx.beginPath();
        ctx.arc(0, -28, 3.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#D8AA4B';
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.bezierCurveTo(10, 0, 12, 10, 0, 18);
        ctx.bezierCurveTo(-12, 10, -10, 0, 0, -14);
        ctx.fill();

        ctx.fillStyle = '#072219';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(4, 6, 4, 11, 0, 15);
        ctx.bezierCurveTo(-4, 11, -4, 6, 0, 0);
        ctx.fill();

        ctx.fillStyle = '#F0E2BE';
        ctx.beginPath();
        ctx.moveTo(-2, 26);
        ctx.bezierCurveTo(-14, 18, -28, 12, -36, -4);
        ctx.bezierCurveTo(-24, 10, -10, 14, -2, 26);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(2, 26);
        ctx.bezierCurveTo(14, 18, 28, 12, 36, -4);
        ctx.bezierCurveTo(24, 10, 10, 14, 2, 26);
        ctx.fill();

        ctx.restore();
      }

      function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
        const words = String(text || '').split(/\s+/);
        let line = '';
        let curY = y;
        for (let i = 0; i < words.length; i++) {
          const testLine = line + (line ? ' ' : '') + words[i];
          if (ctx.measureText(testLine).width > maxWidth && i > 0) {
            ctx.fillText(line, x, curY);
            line = words[i];
            curY += lineHeight;
          } else {
            line = testLine;
          }
        }
        if (line) {
          ctx.fillText(line, x, curY);
          curY += lineHeight;
        }
        return curY;
      }

      function drawDailyShareCard(canvas, qObj) {
        const ctx = canvas.getContext('2d');
        if (!ctx || !qObj) return;
        const W = canvas.width;
        const H = canvas.height;

        const grad = ctx.createRadialGradient(W * 0.65, H * 0.18, 40, W * 0.5, H * 0.5, 960);
        grad.addColorStop(0, '#164B39');
        grad.addColorStop(0.54, '#092A20');
        grad.addColorStop(1, '#041812');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Ornamental concentric rings
        ctx.strokeStyle = 'rgba(201, 157, 74, 0.25)';
        ctx.lineWidth = 2;
        ctx.strokeRect(56, 56, W - 112, H - 112);
        ctx.strokeStyle = 'rgba(201, 157, 74, 0.14)';
        ctx.beginPath();
        ctx.arc(W / 2, H / 2 - 40, 380, 0, Math.PI * 2);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#E9D39D';
        ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(`SATU PERTANYAAN HARI INI  ·  ${qObj.category.toUpperCase()}`, W / 2, 190);

        ctx.fillStyle = '#F4EEE0';
        ctx.font = 'italic 500 66px "Cormorant Garamond", Georgia, serif';
        const afterQ = wrapCanvasText(ctx, `“${qObj.question}”`, W / 2, 460, W - 210, 86);

        ctx.fillStyle = 'rgba(234, 226, 206, 0.78)';
        ctx.font = 'italic 30px "Lora", Georgia, serif';
        wrapCanvasText(ctx, qObj.whisper, W / 2, afterQ + 64, W - 240, 46);

        drawCanvasLotusMark(ctx, W / 2, H - 252, 0.92);

        ctx.fillStyle = '#F4EEE0';
        ctx.font = '600 36px "Cormorant Garamond", Georgia, serif';
        ctx.fillText('RUANG REKSARASA', W / 2, H - 172);

        ctx.fillStyle = '#E9D39D';
        ctx.font = '400 15px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('MERAWAT RASA  ·  MEMPERLUAS KESADARAN  ·  MEMAKNAI KEHIDUPAN', W / 2, H - 134);
      }

      function openShareCardModal(qid) {
        const qObj = DAILY_QUESTIONS.find(q => q.id === qid) || getTodayDailyQuestion();
        const modalRoot = document.getElementById('modalRoot');
        if (!modalRoot) return;
        modalRoot.innerHTML = `
          <div class="fixed inset-0 bg-forest-deep/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-rise overflow-y-auto" data-action="close-modal-bg">
            <div class="bg-ivory w-full max-w-lg rounded-[2rem] shadow-sanctuary overflow-hidden border border-gold/25">
              <div class="px-6 py-4 border-b border-sage-dark/10 flex items-center justify-between">
                <h3 class="font-serif text-[25px] text-forest">Kartu Refleksi Harian</h3>
                <button data-action="close-modal" class="p-2 rounded-full hover:bg-cream text-sage-dark" aria-label="Tutup">${ICONS.close}</button>
              </div>
              <div class="p-6 flex flex-col items-center gap-5">
                <div class="w-full max-w-[300px] aspect-[4/5] rounded-2xl overflow-hidden shadow-sanctuary border border-gold/30">
                  <canvas id="dailyShareCanvas" width="1080" height="1350" class="w-full h-full block"></canvas>
                </div>
                <div class="flex flex-wrap items-center justify-center gap-3">
                  <button id="downloadDailyPngBtn" class="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-soft text-ivory px-6 py-3 text-[12px] uppercase tracking-[0.1em] font-medium transition-colors">
                    ${ICONS.download} Unduh PNG
                  </button>
                  <button data-action="copy-daily-question" data-qid="${escapeHtml(qObj.id)}" class="inline-flex items-center gap-2 rounded-full bg-cream hairline hover:border-gold text-forest px-5 py-3 text-[12.5px] transition-colors">
                    ${ICONS.copy} Salin Teks
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
        const canvas = document.getElementById('dailyShareCanvas');
        if (canvas) {
          if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => drawDailyShareCard(canvas, qObj)).catch(() => drawDailyShareCard(canvas, qObj));
          } else {
            drawDailyShareCard(canvas, qObj);
          }
        }
        const dlBtn = document.getElementById('downloadDailyPngBtn');
        if (dlBtn && canvas) {
          dlBtn.addEventListener('click', () => {
            try {
              const link = document.createElement('a');
              link.download = `reksarasa-pertanyaan-${qObj.id}.png`;
              link.href = canvas.toDataURL('image/png');
              link.click();
              showToast('Kartu refleksi berhasil diunduh.');
            } catch (e) {
              showToast('Gagal menyimpan gambar di perangkat ini.');
            }
          });
        }
      }

      function downloadPetaPoster() {
        const isSample = !state.cermin.completedAt;
        const nodes = buildPetaNodes(isSample);
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1350;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const render = () => {
          const W = canvas.width;
          const H = canvas.height;
          const grad = ctx.createRadialGradient(W * 0.5, H * 0.34, 40, W * 0.5, H * 0.5, 920);
          grad.addColorStop(0, '#164B39');
          grad.addColorStop(0.56, '#092A20');
          grad.addColorStop(1, '#041812');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, W, H);

          ctx.strokeStyle = 'rgba(201, 157, 74, 0.28)';
          ctx.lineWidth = 2;
          ctx.strokeRect(52, 52, W - 104, H - 104);

          ctx.textAlign = 'center';
          ctx.fillStyle = '#E9D39D';
          ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('KOMPAS REFLEKSI NUSANTARA', W / 2, 134);

          ctx.fillStyle = '#F4EEE0';
          ctx.font = '500 64px "Cormorant Garamond", Georgia, serif';
          ctx.fillText('Peta Perjalanan Diri', W / 2, 206);

          // Draw minimal compass ring
          const cx = W / 2;
          const cy = 445;
          ctx.strokeStyle = 'rgba(201, 157, 74, 0.32)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, 148, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = 'rgba(244, 238, 224, 0.16)';
          ctx.beginPath();
          ctx.moveTo(cx, cy - 148); ctx.lineTo(cx, cy + 148);
          ctx.moveTo(cx - 148, cy); ctx.lineTo(cx + 148, cy);
          ctx.stroke();
          [[0, -148], [-148, 0], [148, 0], [0, 148]].forEach(([dx, dy], i) => {
            ctx.fillStyle = i === 0 ? '#E9D39D' : '#0E372A';
            ctx.strokeStyle = '#C79F52';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(cx + dx, cy + dy, 22, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = i === 0 ? '#071D16' : '#F4EEE0';
            ctx.font = '600 18px "Cormorant Garamond", Georgia, serif';
            ctx.fillText(`0${i + 1}`, cx + dx, cy + dy + 6);
          });
          drawCanvasLotusMark(ctx, cx, cy, 0.72);

          // List 4 territories
          ctx.textAlign = 'left';
          let y = 668;
          nodes.forEach(n => {
            ctx.fillStyle = '#E9D39D';
            ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(`${n.num} · ${n.title.toUpperCase()}`, 110, y);
            y += 32;
            ctx.fillStyle = 'rgba(244, 238, 224, 0.88)';
            ctx.font = 'italic 26px "Lora", Georgia, serif';
            y = wrapCanvasText(ctx, n.newLens, 110, y, W - 220, 34);
            y += 28;
          });

          ctx.textAlign = 'center';
          ctx.fillStyle = '#F4EEE0';
          ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
          ctx.fillText('RUANG REKSARASA', W / 2, H - 122);
          ctx.fillStyle = '#E9D39D';
          ctx.font = '400 14px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('MERAWAT RASA  ·  MEMPERLUAS KESADARAN  ·  MEMAKNAI KEHIDUPAN', W / 2, H - 90);

          try {
            const link = document.createElement('a');
            link.download = 'reksarasa-peta-perjalanan-diri.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
            showToast('Poster Peta Perjalanan Diri berhasil diunduh.');
          } catch (e) {
            showToast('Gagal menyimpan poster di perangkat ini.');
          }
        };

        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(render).catch(render);
        } else {
          render();
        }
      }

      /* =====================================================================
       * 16. MODAL: FILOSOFI, PRIVASI & DATA, SAPA NAMA, WHATSAPP INFO
       * ===================================================================== */
      function openPhilosophyModal() {
        const modalRoot = document.getElementById('modalRoot');
        if (!modalRoot) return;
        modalRoot.innerHTML = `
          <div class="fixed inset-0 bg-forest-deep/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-rise overflow-y-auto" data-action="close-modal-bg">
            <div class="bg-ivory w-full max-w-2xl rounded-[2rem] shadow-sanctuary overflow-hidden max-h-[90vh] overflow-y-auto border border-gold/25">
              <div class="forest-backdrop text-ivory px-7 py-8 relative flex items-center gap-5">
                <button data-action="close-modal" class="absolute top-5 right-5 p-2 rounded-full hover:bg-ivory/10 text-ivory/80" aria-label="Tutup">${ICONS.close}</button>
                <div class="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-full shadow-goldSoft">${emblemSvg('w-full h-full')}</div>
                <div class="pr-8">
                  <p class="text-[10.5px] uppercase tracking-[0.22em] text-gold-light mb-1">Filosofi Kami</p>
                  <h2 class="font-serif text-[34px] sm:text-[38px] leading-tight">RUANG REKSARASA</h2>
                  <p class="text-[11px] uppercase tracking-[0.14em] text-gold-light/90 mt-1">Merawat Rasa &middot; Memperluas Kesadaran &middot; Memaknai Kehidupan</p>
                </div>
              </div>
              <div class="p-7 sm:p-9 space-y-5 text-[14px] text-charcoal-soft leading-[1.82]">
                <blockquote class="font-serif italic text-[24px] text-forest leading-snug border-l-2 border-gold pl-4">
                  “Manusia tidak selalu membutuhkan jawaban baru. Terkadang ia hanya membutuhkan ruang untuk mendengar dirinya sendiri.”
                </blockquote>
                <div class="grid sm:grid-cols-2 gap-4">
                  <div class="rounded-2xl bg-cream/75 p-4">
                    <h3 class="font-serif text-[23px] text-forest mb-1">Reksa</h3>
                    <p class="text-[13px]">Menjaga, merawat, dan memelihara dengan penuh kesadaran serta kehangatan.</p>
                  </div>
                  <div class="rounded-2xl bg-cream/75 p-4">
                    <h3 class="font-serif text-[23px] text-forest mb-1">Rasa</h3>
                    <p class="text-[13px]">Perasaan, kesadaran, kepekaan, makna, dan kebijaksanaan batin yang tenang.</p>
                  </div>
                </div>
                <ul class="space-y-2 pt-1">
                  <li>&bull; Menemani, bukan menggurui.</li>
                  <li>&bull; Mengajukan pertanyaan daripada memaksakan jawaban.</li>
                  <li>&bull; Mengajak refleksi tanpa penghakiman.</li>
                  <li>&bull; Menghormati keunikan perjalanan setiap manusia.</li>
                </ul>
              </div>
            </div>
          </div>
        `;
      }

      function openPrivacyModal() {
        const petaNotesCount = Object.values(state.peta.notes || {}).filter(v => String(v || '').trim()).length;
        const dailyCount = Object.keys(state.daily.entries || {}).length;
        const modalRoot = document.getElementById('modalRoot');
        if (!modalRoot) return;
        modalRoot.innerHTML = `
          <div class="fixed inset-0 bg-forest-deep/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-rise overflow-y-auto" data-action="close-modal-bg">
            <div class="bg-ivory w-full max-w-lg rounded-[2rem] shadow-sanctuary overflow-hidden border border-gold/25">
              <div class="px-6 py-4 border-b border-sage-dark/10 flex items-center justify-between">
                <h3 class="font-serif text-[26px] text-forest">Privasi &amp; Data Lokal</h3>
                <button data-action="close-modal" class="p-2 rounded-full hover:bg-cream text-sage-dark" aria-label="Tutup">${ICONS.close}</button>
              </div>
              <div class="p-6 space-y-5 text-[13.5px] text-charcoal-soft leading-relaxed">
                <p>
                  Dalam versi ini, <strong class="text-forest font-medium">tidak ada pengiriman data ke server</strong>. Seluruh jawaban Cermin Diri, catatan Peta Diri, Jurnal Rasa, Surat yang Tak Terkirim, dan refleksi harianmu hanya tersimpan di perangkat ini.
                </p>
                <div class="grid grid-cols-2 gap-3 text-center">
                  <div class="rounded-2xl bg-cream/75 p-3">
                    <div class="font-serif text-[24px] text-forest leading-none mb-1">${state.journals.length}</div>
                    <div class="text-[11px] text-charcoal-muted">Jurnal Rasa</div>
                  </div>
                  <div class="rounded-2xl bg-cream/75 p-3">
                    <div class="font-serif text-[24px] text-forest leading-none mb-1">${state.letters.length}</div>
                    <div class="text-[11px] text-charcoal-muted">Surat Tersimpan</div>
                  </div>
                  <div class="rounded-2xl bg-cream/75 p-3">
                    <div class="font-serif text-[24px] text-forest leading-none mb-1">${dailyCount}</div>
                    <div class="text-[11px] text-charcoal-muted">Refleksi Harian</div>
                  </div>
                  <div class="rounded-2xl bg-cream/75 p-3">
                    <div class="font-serif text-[24px] text-forest leading-none mb-1">${petaNotesCount}/4</div>
                    <div class="text-[11px] text-charcoal-muted">Catatan Peta Diri</div>
                  </div>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button data-action="export-local-data" class="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-soft text-ivory px-5 py-2.5 text-[12px] font-medium transition-colors">
                    ${ICONS.download} Ekspor Cadangan (.json)
                  </button>
                  <button data-action="wipe-local-data" class="inline-flex items-center gap-1.5 rounded-full text-[#8F4B3E] hover:bg-[#8F4B3E]/10 px-4 py-2.5 text-[12px] transition-colors">
                    ${ICONS.trash} Hapus Semua Data
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      function openNamePromptModal() {
        const modalRoot = document.getElementById('modalRoot');
        if (!modalRoot) return;
        modalRoot.innerHTML = `
          <div class="fixed inset-0 bg-forest-deep/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-rise" data-action="close-modal-bg">
            <form id="namePromptForm" class="bg-ivory w-full max-w-md rounded-3xl shadow-sanctuary p-6 sm:p-7 border border-gold/25 space-y-4">
              <h3 class="font-serif text-[28px] text-forest leading-tight">Bagaimana kami boleh menyapamu?</h3>
              <p class="text-[13px] text-charcoal-soft leading-relaxed">Nama panggilan ini hanya disimpan di perangkatmu untuk membuat sapaan di Beranda terasa lebih hangat.</p>
              <input id="visitorNameInput" type="text" maxlength="32" value="${escapeHtml(state.visitorName)}" placeholder="Misalnya: Raka, Nadia, atau biarkan kosong" class="w-full rounded-2xl bg-cream-light/70 hairline px-4 py-3 text-[14px] text-charcoal focus:border-gold" />
              <div class="flex items-center justify-end gap-2 pt-2">
                <button type="button" data-action="close-modal" class="px-4 py-2.5 rounded-full bg-cream text-sage-dark text-[12.5px]">Batal</button>
                <button type="submit" class="px-5 py-2.5 rounded-full bg-forest hover:bg-forest-soft text-ivory text-[12.5px] font-medium">Simpan Sapaan</button>
              </div>
            </form>
          </div>
        `;
      }

      function openWhatsappPlaceholderModal() {
        const modalRoot = document.getElementById('modalRoot');
        if (!modalRoot) return;
        modalRoot.innerHTML = `
          <div class="fixed inset-0 bg-forest-deep/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-rise" data-action="close-modal-bg">
            <div class="bg-ivory w-full max-w-md rounded-3xl shadow-sanctuary p-6 sm:p-7 border border-gold/25 space-y-4">
              <h3 class="font-serif text-[28px] text-forest leading-tight">Tautan Komunitas Belum Dihubungkan</h3>
              <p class="text-[13.5px] text-charcoal-soft leading-relaxed">
                Untuk mengaktifkan tombol undangan WhatsApp komunitas resmi, ganti nilai konstanta <code class="px-1.5 py-0.5 rounded bg-cream text-forest text-[12px]">WHATSAPP_COMMUNITY_URL</code> di bagian atas skrip dengan tautan grup Anda.
              </p>
              <div class="rounded-2xl bg-cream/75 px-4 py-3 text-[12px] text-forest font-mono break-all">
                ${escapeHtml(WHATSAPP_COMMUNITY_URL)}
              </div>
              <div class="flex items-center justify-end gap-2 pt-1">
                <button data-action="close-modal" class="px-5 py-2.5 rounded-full bg-forest text-ivory text-[12.5px] font-medium">Mengerti</button>
              </div>
            </div>
          </div>
        `;
      }

      /* =====================================================================
       * 17. EVENT DELEGATION & INTERAKSI PENGGUNA
       * ===================================================================== */
      function bindEvents() {
        document.addEventListener('click', (e) => {
          const navBtn = e.target.closest('[data-nav]');
          if (navBtn) {
            e.preventDefault();
            closeModal();
            navigate(navBtn.getAttribute('data-nav'));
            return;
          }

          const actBtn = e.target.closest('[data-action]');
          if (!actBtn) return;

          const action = actBtn.getAttribute('data-action');
          if (action === 'close-modal-bg' && e.target !== actBtn) return;

          switch (action) {
            case 'toggle-theme':
              toggleTheme();
              break;
            case 'close-modal':
            case 'close-modal-bg':
              closeModal();
              break;
            case 'open-philosophy':
              openPhilosophyModal();
              break;
            case 'open-privacy':
              openPrivacyModal();
              break;
            case 'open-name-prompt':
              openNamePromptModal();
              break;
            case 'dismiss-welcome':
              state.welcomeDismissed = true;
              saveState();
              renderMain();
              break;
            case 'toggle-breath':
              toggleBreathExercise();
              break;
            case 'home-mood-pick': {
              const picked = actBtn.getAttribute('data-mood');
              stopBreathExercise();
              ui.homeMood = ui.homeMood === picked ? '' : picked;
              renderMain();
              break;
            }
            case 'home-mood-to-journal': {
              const mood = actBtn.getAttribute('data-mood');
              ui.journalEditingId = null;
              ui.journalTab = 'write';
              ui.journalSavedInvite = false;
              ui.journalPreselectEmotion = EMOTIONS.some(em => em.id === mood) ? mood : 'Tenang';
              navigate('jurnal');
              break;
            }
            case 'scroll-explore': {
              const el = document.getElementById('exploreSection');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              break;
            }
            case 'next-quote':
              state.quoteIdx = ((Number(state.quoteIdx) || 0) + 1) % PHILOSOPHICAL_QUOTES.length;
              saveState();
              renderMain();
              break;
            case 'cermin-start': {
              const firstUnanswered = CERMIN_QUESTIONS.findIndex(q => !state.cermin.answers[q.id]);
              ui.cerminStep = firstUnanswered === -1 ? 0 : firstUnanswered;
              renderMain();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              break;
            }
            case 'cermin-show-result':
              ui.cerminStep = 'result';
              renderMain();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              break;
            case 'cermin-answer': {
              const qid = actBtn.getAttribute('data-qid');
              const val = Number(actBtn.getAttribute('data-val'));
              state.cermin.answers[qid] = val;
              saveState();
              renderMain();
              break;
            }
            case 'cermin-prev':
              if (typeof ui.cerminStep === 'number') {
                ui.cerminStep = ui.cerminStep === 0 ? 'intro' : ui.cerminStep - 1;
                renderMain();
              }
              break;
            case 'cermin-next':
              if (typeof ui.cerminStep === 'number') {
                const q = CERMIN_QUESTIONS[ui.cerminStep];
                if (!state.cermin.answers[q.id]) {
                  showToast('Pilih salah satu jawaban yang paling mendekati dulu.');
                  return;
                }
                ui.cerminStep = ui.cerminStep >= CERMIN_QUESTIONS.length - 1 ? 'review' : ui.cerminStep + 1;
                renderMain();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
              break;
            case 'cermin-jump':
              ui.cerminStep = Number(actBtn.getAttribute('data-idx')) || 0;
              renderMain();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              break;
            case 'cermin-finish':
              state.cermin.completedAt = new Date().toISOString();
              ui.petaPreviewSample = false;
              saveState();
              renderNavigation();
              ui.cerminStep = 'result';
              navigate('peta');
              showToast('Peta Perjalanan Dirimu telah terbuka.');
              break;
            case 'cermin-restart':
              openConfirmModal({
                title: 'Ulangi Cermin Diri?',
                message: 'Jawaban Cermin Diri saat ini akan dikosongkan agar kamu bisa memulai refleksi baru. Jurnal dan suratmu tetap aman.',
                confirmLabel: 'Ya, ulangi',
                onConfirm: () => {
                  state.cermin = { answers: {}, notes: {}, completedAt: null };
                  ui.cerminStep = 0;
                  saveState();
                  renderNavigation();
                  renderMain();
                }
              });
              break;
            case 'cermin-copy-summary': {
              const rep = computeCerminReflection();
              const summary = [
                'RINGKASAN REFLEKSI — REKSARASA (RUANG JEDA)',
                rep.title,
                '',
                ...rep.dims.map(d => `- ${d.label}: ${d.levelLabel}`),
                '',
                'Pertanyaan refleksi:',
                ...rep.questions.map(q => `• ${q}`),
                '',
                `Langkah kecil: ${rep.smallAction}`,
                '',
                '(Catatan pribadi tidak disertakan.)'
              ].join('\n');
              copyText(summary, 'Ringkasan refleksi disalin (tanpa catatan pribadi).');
              break;
            }
            case 'peta-toggle-sample':
              ui.petaPreviewSample = !ui.petaPreviewSample;
              renderMain();
              break;
            case 'peta-open-sample-direct':
              ui.petaPreviewSample = true;
              navigate('peta');
              break;
            case 'peta-select-node': {
              const nodeId = actBtn.getAttribute('data-node');
              if (nodeId) {
                state.peta.selectedNode = nodeId;
                saveState();
                renderMain();
              }
              break;
            }
            case 'peta-download-poster':
              downloadPetaPoster();
              break;
            case 'peta-copy-summary': {
              const nodes = buildPetaNodes(!state.cermin.completedAt);
              const text = [
                'PETA PERJALANAN DIRI — RUANG REKSARASA',
                '',
                ...nodes.map(n => `${n.num}. ${n.title}\nSudut pandang baru: ${n.newLens}`),
                '',
                '“Tidak semua pertanyaan harus segera dijawab.”'
              ].join('\n');
              copyText(text, 'Ringkasan peta disalin (tanpa catatan pribadi).');
              break;
            }
            case 'daily-tab':
              ui.dailyTab = actBtn.getAttribute('data-tab') || 'today';
              renderMain();
              break;
            case 'open-share-card':
              openShareCardModal(actBtn.getAttribute('data-qid'));
              break;
            case 'copy-daily-question': {
              const qid = actBtn.getAttribute('data-qid');
              const qObj = DAILY_QUESTIONS.find(q => q.id === qid) || getTodayDailyQuestion();
              copyText(`“${qObj.question}”\n\n— Satu Pertanyaan Hari Ini, Ruang Reksarasa`, 'Pertanyaan harian berhasil disalin.');
              break;
            }
            case 'journal-tab':
              ui.journalTab = actBtn.getAttribute('data-tab') || 'write';
              ui.journalSavedInvite = false;
              renderMain();
              break;
            case 'select-emotion': {
              const em = actBtn.getAttribute('data-emotion');
              const hidden = document.getElementById('journalEmotionInput');
              if (hidden) hidden.value = em;
              document.querySelectorAll('[data-action="select-emotion"]').forEach(btn => {
                const isActive = btn.getAttribute('data-emotion') === em;
                btn.classList.toggle('bg-forest', isActive);
                btn.classList.toggle('text-ivory', isActive);
                btn.classList.toggle('border-forest', isActive);
                btn.classList.toggle('bg-cream-light/70', !isActive);
                btn.classList.toggle('border-sage-dark/15', !isActive);
                btn.classList.toggle('text-charcoal', !isActive);
              });
              break;
            }
            case 'journal-edit':
              ui.journalEditingId = actBtn.getAttribute('data-id');
              ui.journalTab = 'write';
              ui.journalSavedInvite = false;
              renderMain();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              break;
            case 'journal-cancel-edit':
              ui.journalEditingId = null;
              ui.journalPreselectEmotion = null;
              renderMain();
              break;
            case 'journal-delete': {
              const id = actBtn.getAttribute('data-id');
              openConfirmModal({
                title: 'Hapus catatan ini?',
                message: 'Catatan yang dihapus tidak dapat dipulihkan kembali dari perangkat ini.',
                confirmLabel: 'Hapus',
                danger: true,
                onConfirm: () => {
                  state.journals = state.journals.filter(j => j.id !== id);
                  if (ui.journalEditingId === id) ui.journalEditingId = null;
                  saveState();
                  renderNavigation();
                  renderMain();
                  showToast('Catatan telah dihapus.');
                }
              });
              break;
            }
            case 'surat-tab':
              ui.suratTab = actBtn.getAttribute('data-tab') || 'write';
              renderMain();
              break;
            case 'surat-recipient':
              ui.suratRecipient = actBtn.getAttribute('data-recipient') || LETTER_RECIPIENTS[0].id;
              if (ui.suratEditingId) {
                const found = state.letters.find(l => l.id === ui.suratEditingId);
                if (found) found.recipient = ui.suratRecipient;
              }
              renderMain();
              break;
            case 'surat-copy-draft': {
              const body = (document.getElementById('suratBodyInput') || {}).value || '';
              const title = (document.getElementById('suratTitleInput') || {}).value || '';
              if (!body.trim()) { showToast('Tulis isi surat dulu sebelum menyalin.'); return; }
              copyText(`${ui.suratRecipient}\n${title ? title + '\n' : ''}\n${body}`, 'Draf surat berhasil disalin.');
              break;
            }
            case 'surat-download-draft': {
              const body = (document.getElementById('suratBodyInput') || {}).value || '';
              const title = (document.getElementById('suratTitleInput') || {}).value || 'surat-reksarasa';
              if (!body.trim()) { showToast('Tulis isi surat dulu sebelum mengunduh.'); return; }
              downloadTextFile(`${title.toLowerCase().replace(/[^a-z0-9]+/gi, '-')}.txt`, `${ui.suratRecipient}\n${title}\n${formatDateID()}\n\n${body}`);
              break;
            }
            case 'surat-copy-id': {
              const l = state.letters.find(x => x.id === actBtn.getAttribute('data-id'));
              if (l) copyText(`${l.recipient}\n${l.title}\n\n${l.body}`, 'Surat berhasil disalin.');
              break;
            }
            case 'surat-download-id': {
              const l = state.letters.find(x => x.id === actBtn.getAttribute('data-id'));
              if (l) downloadTextFile(`${(l.title || 'surat').toLowerCase().replace(/[^a-z0-9]+/gi, '-')}.txt`, `${l.recipient}\n${l.title}\n${formatDateID(l.createdAt)}\n\n${l.body}`);
              break;
            }
            case 'surat-edit':
              ui.suratEditingId = actBtn.getAttribute('data-id');
              ui.suratTab = 'write';
              renderMain();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              break;
            case 'surat-cancel-edit':
              ui.suratEditingId = null;
              renderMain();
              break;
            case 'surat-delete': {
              const id = actBtn.getAttribute('data-id');
              openConfirmModal({
                title: 'Hapus surat ini?',
                message: 'Surat yang dihapus akan hilang permanen dari penyimpanan lokal perangkat ini.',
                confirmLabel: 'Hapus',
                danger: true,
                onConfirm: () => {
                  state.letters = state.letters.filter(l => l.id !== id);
                  if (ui.suratEditingId === id) ui.suratEditingId = null;
                  saveState();
                  renderNavigation();
                  renderMain();
                  showToast('Surat telah dihapus.');
                }
              });
              break;
            }
            case 'aksara-category':
              ui.aksaraCategory = actBtn.getAttribute('data-category') || 'Semua';
              renderMain();
              break;
            case 'aksara-toggle-saved':
              ui.aksaraOnlyBookmarks = !ui.aksaraOnlyBookmarks;
              renderMain();
              break;
            case 'aksara-bookmark':
            case 'aksara-bookmark-modal': {
              const id = actBtn.getAttribute('data-id');
              const exists = state.bookmarks.includes(id);
              state.bookmarks = exists ? state.bookmarks.filter(b => b !== id) : [...state.bookmarks, id];
              saveState();
              showToast(exists ? 'Dihapus dari bacaan tersimpan.' : 'Disimpan ke daftar bacaan.');
              if (action === 'aksara-bookmark-modal') openAksaraReader(id);
              renderMain();
              break;
            }
            case 'aksara-read':
              openAksaraReader(actBtn.getAttribute('data-id'));
              break;
            case 'aksara-share': {
              const a = AKSARA_ARTICLES.find(x => x.id === actBtn.getAttribute('data-id'));
              if (a) copyText(`${a.title}\n\n${a.body.join('\n\n')}\n\nPertanyaan: ${a.question}\n— Aksara Rasa, Ruang Reksarasa`, 'Tulisan berhasil disalin.');
              break;
            }
            case 'aksara-to-journal': {
              const a = AKSARA_ARTICLES.find(x => x.id === actBtn.getAttribute('data-id'));
              closeModal();
              ui.journalEditingId = null;
              ui.journalTab = 'write';
              ui.journalSavedInvite = false;
              navigate('jurnal');
              if (a) {
                const titleEl = document.getElementById('journalTitleInput');
                const bodyEl = document.getElementById('journalBodyInput');
                if (titleEl) titleEl.value = `Setelah membaca: ${a.title}`;
                if (bodyEl) bodyEl.placeholder = a.question;
              }
              break;
            }
            case 'reader-font-size': {
              const reqSize = actBtn.getAttribute('data-size') || 'md';
              const safeSize = ['sm', 'md', 'lg'].includes(reqSize) ? reqSize : 'md';
              state.readerSize = safeSize;
              saveState();
              const bodyEl = document.getElementById('readerArticleBody');
              if (bodyEl) {
                bodyEl.classList.remove('text-[14.5px]', 'leading-[1.82]', 'text-[16px]', 'leading-[1.88]', 'text-[18px]', 'leading-[1.92]');
                if (safeSize === 'sm') bodyEl.classList.add('text-[14.5px]', 'leading-[1.82]');
                else if (safeSize === 'lg') bodyEl.classList.add('text-[18px]', 'leading-[1.92]');
                else bodyEl.classList.add('text-[16px]', 'leading-[1.88]');
                document.querySelectorAll('[data-action="reader-font-size"]').forEach(btn => {
                  const isActive = btn.getAttribute('data-size') === safeSize;
                  btn.classList.toggle('bg-forest', isActive);
                  btn.classList.toggle('text-ivory', isActive);
                  btn.classList.toggle('font-semibold', isActive);
                  btn.classList.toggle('text-sage-dark', !isActive);
                  btn.classList.toggle('hover:text-forest', !isActive);
                });
              } else {
                openAksaraReader(actBtn.getAttribute('data-id'));
              }
              break;
            }
            case 'community-join':
              openWhatsappPlaceholderModal();
              break;
            case 'export-local-data':
              downloadTextFile(`reksarasa-cadangan-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(state, null, 2));
              break;
            case 'wipe-local-data':
              openConfirmModal({
                title: 'Hapus semua data lokal?',
                message: 'Seluruh jawaban Cermin Diri, catatan Peta Diri, Jurnal Rasa, Surat, dan refleksi harian di perangkat ini akan dihapus.',
                confirmLabel: 'Hapus Semua',
                danger: true,
                onConfirm: () => {
                  try { localStorage.removeItem(STORAGE_KEY); } catch (err) {}
                  state = buildInitialState();
                  ui.petaDrafts = {};
                  ui.petaPreviewSample = false;
                  ui.cerminStep = 'intro';
                  applyTheme();
                  renderNavigation();
                  renderMain();
                  showToast('Semua data lokal telah dikembalikan ke awal.');
                }
              });
              break;
            default:
              break;
          }
        });

        // Input live updates (tanpa kehilangan fokus kursor)
        document.addEventListener('input', (e) => {
          const t = e.target;
          if (!t) return;
          if (t.id === 'aksaraSearchInput') {
            ui.aksaraSearch = t.value;
            const c = document.getElementById('aksaraListContainer');
            if (c) c.innerHTML = renderAksaraList();
          } else if (t.id === 'journalSearchInput') {
            ui.journalSearch = t.value;
            const c = document.getElementById('journalListContainer');
            if (c) c.innerHTML = renderJournalArchiveList();
          } else if (t.getAttribute('data-action-input') === 'cermin-note') {
            const qid = t.getAttribute('data-qid');
            if (qid) {
              state.cermin.notes[qid] = t.value;
              saveState();
            }
          } else if (t.getAttribute('data-action-input') === 'peta-draft') {
            const nodeId = t.getAttribute('data-node');
            if (nodeId) ui.petaDrafts[nodeId] = t.value;
          }
        });

        document.addEventListener('change', (e) => {
          if (e.target && e.target.id === 'journalFilterEmotion') {
            ui.journalFilterEmotion = e.target.value;
            const c = document.getElementById('journalListContainer');
            if (c) c.innerHTML = renderJournalArchiveList();
          }
        });

        document.addEventListener('submit', (e) => {
          const form = e.target;
          if (!form) return;

          if (form.id === 'namePromptForm') {
            e.preventDefault();
            const input = document.getElementById('visitorNameInput');
            state.visitorName = input ? input.value.trim().slice(0, 32) : '';
            state.welcomeDismissed = true;
            saveState();
            closeModal();
            renderMain();
            showToast(state.visitorName ? `Senang menyambutmu, ${state.visitorName}.` : 'Sapaan diperbarui.');
          } else if (form.id === 'dailyForm') {
            e.preventDefault();
            const qid = form.getAttribute('data-qid');
            const input = document.getElementById('dailyResponseInput');
            const text = input ? input.value.trim() : '';
            if (!text) { showToast('Tulis setidaknya satu kalimat refleksi terlebih dulu.'); return; }
            state.daily.entries[qid] = { text, updatedAt: new Date().toISOString() };
            saveState();
            renderMain();
            showToast('Refleksi hari ini tersimpan pribadi.');
          } else if (form.id === 'petaNoteForm') {
            e.preventDefault();
            const nodeId = form.getAttribute('data-node');
            const input = document.getElementById('petaNoteInput');
            if (!nodeId || !input) return;
            state.peta.notes[nodeId] = input.value.trim();
            delete ui.petaDrafts[nodeId];
            saveState();
            renderMain();
            showToast('Catatan wilayah tersimpan di peta.');
          } else if (form.id === 'journalForm') {
            e.preventDefault();
            const emotionEl = document.getElementById('journalEmotionInput');
            const titleEl = document.getElementById('journalTitleInput');
            const bodyEl = document.getElementById('journalBodyInput');
            const emotion = emotionEl ? emotionEl.value : 'Tenang';
            const title = titleEl ? titleEl.value.trim() : '';
            const body = bodyEl ? bodyEl.value.trim() : '';
            if (!body) { showToast('Tuliskan isi perasaanmu dulu.'); return; }

            if (ui.journalEditingId) {
              const idx = state.journals.findIndex(j => j.id === ui.journalEditingId);
              if (idx !== -1) {
                state.journals[idx] = {
                  ...state.journals[idx],
                  isSample: false,
                  title: title || 'Catatan tanpa judul',
                  emotion,
                  body,
                  updatedAt: new Date().toISOString()
                };
              }
              ui.journalEditingId = null;
              ui.journalTab = 'archive';
              ui.journalSavedInvite = false;
              ui.journalPreselectEmotion = null;
              showToast('Perubahan catatan disimpan.');
            } else {
              state.journals.unshift({
                id: uid('jrn'),
                isSample: false,
                title: title || 'Catatan tanpa judul',
                emotion,
                body,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
              });
              ui.journalSavedInvite = true;
              ui.journalPreselectEmotion = null;
              showToast('Catatan tersimpan secara pribadi di perangkatmu.');
            }
            saveState();
            renderNavigation();
            renderMain();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else if (form.id === 'suratForm') {
            e.preventDefault();
            const titleEl = document.getElementById('suratTitleInput');
            const bodyEl = document.getElementById('suratBodyInput');
            const title = titleEl ? titleEl.value.trim() : '';
            const body = bodyEl ? bodyEl.value.trim() : '';
            if (!body) { showToast('Tuliskan isi suratmu terlebih dulu.'); return; }

            if (ui.suratEditingId) {
              const idx = state.letters.findIndex(l => l.id === ui.suratEditingId);
              if (idx !== -1) {
                state.letters[idx] = {
                  ...state.letters[idx],
                  isSample: false,
                  recipient: ui.suratRecipient,
                  title: title || 'Surat tanpa judul',
                  body,
                  updatedAt: new Date().toISOString()
                };
              }
              ui.suratEditingId = null;
              ui.suratTab = 'archive';
              showToast('Perubahan surat tersimpan.');
            } else {
              state.letters.unshift({
                id: uid('ltr'),
                isSample: false,
                recipient: ui.suratRecipient,
                title: title || 'Surat tanpa judul',
                body,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
              });
              ui.suratTab = 'archive';
              showToast('Surat tersimpan pribadi di perangkatmu.');
            }
            saveState();
            renderNavigation();
            renderMain();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });

        // Dukungan keyboard (Escape menutup modal, Enter/Space pada simpul kompas Peta Diri)
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            closeModal();
            return;
          }
          if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.classList && e.target.classList.contains('peta-node')) {
            e.preventDefault();
            const nodeId = e.target.getAttribute('data-node');
            if (nodeId) {
              state.peta.selectedNode = nodeId;
              saveState();
              renderMain();
            }
          }
        });
      }

      /* Efek parallax halus hanya pada pointer mouse */
      function bindCrestParallax() {
        const resetTransform = () => {
          const inner = document.getElementById('heroCrestInner');
          if (inner) inner.style.transform = '';
        };
        document.addEventListener('pointermove', (e) => {
          if (ui.route !== 'home' || (e.pointerType && e.pointerType !== 'mouse')) return;
          const btn = document.getElementById('heroCrestBtn');
          const inner = document.getElementById('heroCrestInner');
          if (!btn || !inner) return;
          const rect = btn.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
          const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
          const clampedX = Math.max(-1, Math.min(1, dx));
          const clampedY = Math.max(-1, Math.min(1, dy));
          if (Math.hypot(dx, dy) < 2.2) {
            inner.style.transform = `perspective(900px) rotateY(${clampedX * 6}deg) rotateX(${-clampedY * 6}deg) scale(1.015)`;
          } else {
            inner.style.transform = '';
          }
        }, { passive: true });
        document.documentElement.addEventListener('pointerleave', resetTransform, { passive: true });
        window.addEventListener('blur', resetTransform);
      }

      /* =====================================================================
       * 18. INISIALISASI APLIKASI
       * ===================================================================== */
      function initApp() {
        applyTheme();
        const sideLogo = document.getElementById('sidebarEmblem');
        const mobLogo = document.getElementById('mobileEmblem');
        if (sideLogo) sideLogo.innerHTML = emblemSvg('w-full h-full');
        if (mobLogo) mobLogo.innerHTML = emblemSvg('w-full h-full');

        bindEvents();
        bindCrestParallax();
        renderNavigation();
        renderMain();
        renderFooter();
      }

      if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', initApp);
      } else {
        initApp();
      }
    })();

/* PWA install experience */
(function () {
  'use strict';
  let deferredPrompt = null;
  let installButton = null;
  function ensureButton() {
    if (installButton || !document.body) return;
    installButton = document.createElement('button');
    installButton.type = 'button';
    installButton.id = 'rrInstallAppButton';
    installButton.textContent = 'Pasang aplikasi';
    installButton.setAttribute('aria-label', 'Pasang Ruang Reksarasa sebagai aplikasi');
    installButton.style.cssText = 'position:fixed;right:16px;bottom:calc(88px + env(safe-area-inset-bottom));z-index:45;border:1px solid rgba(199,159,82,.5);border-radius:999px;padding:11px 16px;background:#0c3025;color:#f7f4ec;font:600 12px/1.2 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.18);cursor:pointer;display:none';
    document.body.appendChild(installButton);
    installButton.addEventListener('click', async function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      try { await deferredPrompt.userChoice; } catch (_) {}
      deferredPrompt = null;
      installButton.hidden = true;
      installButton.style.display = 'none';
    });
  }
  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    deferredPrompt = event;
    ensureButton();
    installButton.hidden = false;
    installButton.style.display = 'block';
  });
  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    if (installButton) installButton.remove();
    installButton = null;
  });
})();

/* Register the service worker after page load. */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./service-worker.js').catch(function (error) {
      console.error('REKSARASA PWA gagal diaktifkan:', error);
    });
  }, { once: true });
}
