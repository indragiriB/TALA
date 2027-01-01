import type { Case } from '@/types/models';

/**
 * Kasus Empati & Anti-Perundungan: "Grup Tanpa Rani".
 *
 * Seluruh tokoh, sekolah, dan peristiwa dalam cerita ini sepenuhnya fiktif.
 * Mengajak siswa memahami dampak perundungan digital, pengucilan, dan
 * keberanian seorang teman untuk peduli serta mencari bantuan orang dewasa
 * yang dipercaya.
 *
 * Peta percabangan:
 *   S1 -> S2A (ikut tertawakan/diam di grup ramai) -> S3 / E1
 *   S1 -> S2B (diam saja karena takut dikucilkan)  -> S3 / E2
 *   S1 -> S2C (hubungi Rani & berani menegur)      -> S3 / E3
 *   S3 -> E3 (dampingi Rani & lapor guru BK) / E2 (hanya minta maaf lewat chat)
 */
export const grupTanpaRaniCase: Case = {
  id: 'grup-tanpa-rani',
  title: 'Grup Tanpa Rani',
  description:
    'Teman-temanmu membuat grup chat terpisah untuk mengejek dan mengucilkan Rani. Saat kamu ikut dimasukkan, apa sikapmu?',
  category: 'Anti-Perundungan',
  learningTip:
    'Diam saat melihat perundungan bisa terasa aman, tetapi dukungan kecil atau laporan ke guru BK dapat sangat berarti bagi temanmu.',
  coverImage: null,
  status: 'published',
  createdBy: 'sistem',
  createdAt: '2026-12-29T00:00:00.000Z',
  updatedAt: '2026-12-29T00:00:00.000Z',
  startSceneId: 'S1',
  scenes: [
    {
      id: 'S1',
      title: 'Grup Baru di Luar Kelas',
      content:
        'Pulang sekolah, ponselmu bergetar terus. Dira dan beberapa teman sekelas ternyata membuat grup chat baru tanpa Rani. Di dalamnya mereka membagikan foto candaan Rani yang diedit dan menertawakan caranya berbicara saat presentasi tadi pagi. Beberapa teman mengajakmu ikut mengirim komentar agar tidak dianggap kaku. Kamu tahu Rani sudah beberapa minggu tampak murung di sekolah.',
      speakerName: 'Dira',
      speakerPrompt: 'Ayo ikut komentar juga dong, jangan kaku begitu. Mau ikut atau diam saja?',
      groupMessages: [
        {
          sender: 'Dira',
          text: 'Akhirnya bikin grup baru tanpa Rani. Lihat deh foto editannya waktu presentasi tadi, lucu banget kan.',
        },
        {
          sender: 'Bimo',
          text: 'Parah sih, tapi jangan sampai ketahuan wali kelas ya. Eh kamu kok cuma read doang, ikutan komen dong.',
        },
        {
          sender: 'Citra',
          text: 'Aku sebenarnya agak tidak enak sama Rani, tapi takut nanti giliran aku yang dikucilkan.',
        },
      ],
      choices: [
        {
          id: 'rani-s1-ikut',
          text: 'Ikut mengirim komentar bercanda',
          description: 'Kamu ikut menimpali agar tetap dianggap kompak oleh teman-teman di grup.',
          nextSceneId: 'S2A',
          consequence: 'Dira dan Bimo tertawa, lalu ledekan terhadap Rani makin ramai malam itu.',
        },
        {
          id: 'rani-s1-diam',
          text: 'Membaca saja lalu membisukan grup',
          description: 'Kamu tidak ikut mengejek, tetapi juga memilih tidak membela Rani.',
          nextSceneId: 'S2B',
          consequence: 'Grup terus berjalan tanpa teguran dan Rani makin sering ditinggalkan.',
        },
        {
          id: 'rani-s1-tegur',
          text: 'Ingatkan teman dan sapa Rani pribadi',
          description: 'Kamu menolak ikut mengejek dan mengirim pesan dukungan langsung kepada Rani.',
          nextSceneId: 'S2C',
          consequence: 'Suasana grup mendadak sepi, sementara Rani membalas pesanmu dengan lega.',
        },
      ],
    },
    {
      id: 'S2A',
      title: 'Bangku Kosong di Baris Kedua',
      content:
        'Keesokan paginya, bangku Rani di baris kedua kosong tanpa kabar. Menjelang istirahat, Citra bercerita bahwa tangkapan layar percakapan grup semalam ternyata sampai juga ke ponsel Rani. Kamu langsung teringat komentar yang sempat kamu kirim ikut tertawa bersamanya. Suasana kelas berubah canggung, dan Dira kembali berbisik agar semua orang berpura-pura tidak tahu apa-apa.',
      speakerName: 'Citra',
      speakerPrompt: 'Rani tidak masuk hari ini karena lihat screenshot grup. Sekarang kita harus bagaimana?',
      groupMessages: [
        {
          sender: 'Citra',
          text: 'Rani izin tidak masuk hari ini. Katanya dia sudah lihat tangkapan layar ejekan semalam.',
        },
        {
          sender: 'Dira',
          text: 'Sudah lah, jangan dibahas lagi. Kalau ditanya guru bilang saja itu cuma bercanda biasa.',
        },
      ],
      choices: [
        {
          id: 'rani-s2a-nutupi',
          text: 'Sepakat menutupi kejadian itu',
          description: 'Kamu memilih diam mengikuti saran Dira karena takut dimarahi guru.',
          nextSceneId: 'E1',
          consequence: 'Masalah tidak pernah dibahas dan Rani makin takut kembali ke sekolah.',
        },
        {
          id: 'rani-s2a-perbaiki',
          text: 'Akui kesalahan dan ajak melapor ke guru BK',
          description: 'Kamu berhenti menutupi ejekan dan berani menceritakan fakta yang terjadi.',
          nextSceneId: 'S3',
          consequence: 'Citra ikut mendukung langkahmu dan suasana mulai terbuka untuk diselesaikan.',
        },
      ],
    },
    {
      id: 'S2B',
      title: 'Diam yang Terasa Panjang',
      content:
        'Dua hari berlalu sejak kamu membisukan grup itu, dan Rani akhirnya tidak masuk sekolah sama sekali. Di grup kelas resmi, Bu Lestari menanyakan apakah ada teman yang tahu mengapa Rani tiba-tiba murung dan menjauh dari teman-temannya. Kamu tahu betul akar masalahnya ada di grup terpisah buatan Dira, meski kamu sendiri tidak pernah mengetik satu kata ejekan pun.',
      speakerName: 'Bu Lestari',
      speakerPrompt: 'Rani sudah dua hari tidak masuk tanpa alasan jelas. Ada yang tahu keadaan dia di sekolah?',
      groupMessages: [
        {
          sender: 'Bu Lestari',
          text: 'Anak-anak, ada yang tahu kenapa Rani dua hari ini terlihat sedih dan tidak masuk kelas?',
        },
        {
          sender: 'Bimo',
          text: 'Jangan bilang soal grup sebelah ya, nanti kita semua kena panggil.',
        },
      ],
      choices: [
        {
          id: 'rani-s2b-tetap-diam',
          text: 'Tetap diam karena bukan aku pelakunya',
          description: 'Kamu merasa cukup aman karena tidak pernah ikut menulis ejekan di grup itu.',
          nextSceneId: 'E2',
          consequence: 'Bu Lestari belum mendapat informasi penting dan Rani masih merasa sendirian.',
        },
        {
          id: 'rani-s2b-bicara',
          text: 'Hubungi Bu Lestari secara pribadi',
          description: 'Kamu berani bercerita jujur agar Rani segera mendapat bantuan yang tepat.',
          nextSceneId: 'S3',
          consequence: 'Bu Lestari berterima kasih atas keberanianmu dan berjanji menjaga kerahasiaanmu.',
        },
      ],
    },
    {
      id: 'S2C',
      title: 'Satu Pesan yang Menguatkan',
      content:
        'Saat kamu menegur di grup, Dira sempat kesal dan mengatakan kamu terlalu serius menanggapi candaan. Namun beberapa menit kemudian, Rani membalas pesan pribadimu sambil bercerita bahwa ia sudah lama merasa sendirian dan lelah setiap kali datang ke sekolah. Ia berterima kasih karena akhirnya ada satu teman yang peduli, tetapi memintamu tidak langsung memarahi teman-teman lain di depan umum.',
      speakerName: 'Rani',
      speakerPrompt: 'Makasih ya sudah mau dengar aku. Aku capek diejek terus, menurutmu sebaiknya aku bagaimana?',
      groupMessages: [
        {
          sender: 'Rani',
          text: 'Terima kasih sudah tanya kabarku. Jujur aku takut masuk kelas lagi karena sering disindir.',
        },
        {
          sender: 'Rani',
          text: 'Kalau aku cerita ke guru BK sekarang, kira-kira mereka malah makin membenciku tidak ya?',
        },
      ],
      choices: [
        {
          id: 'rani-s2c-tunggu',
          text: 'Minta Rani sabar dulu tanpa melapor',
          description: 'Kamu khawatir melapor justru membuat teman-teman lain makin menjauhi Rani.',
          nextSceneId: 'E3',
          consequence: 'Rani merasa sedikit lebih tenang karena ditemani, meski masalah belum selesai tuntas.',
        },
        {
          id: 'rani-s2c-temani-bk',
          text: 'Tawarkan menemani Rani menemui guru BK',
          description: 'Kamu meyakinkan Rani bahwa ia tidak harus menghadapi perundungan sendirian.',
          nextSceneId: 'S3',
          consequence: 'Rani setuju melapor bersama selama kamu tetap berada di sisinya.',
        },
      ],
    },
    {
      id: 'S3',
      title: 'Di Ruang Konseling',
      content:
        'Kamu dan Citra duduk bersama Bu Lestari di ruang konseling yang tenang. Kalian menunjukkan kronologi pengucilan di grup tanpa menyebarkan foto ejekan ke lebih banyak orang. Bu Lestari menjelaskan bahwa langkah terbaik adalah melindungi Rani, memanggil para pihak untuk berdialog dengan aman, dan memastikan kelas kembali nyaman. Sekarang tinggal menentukan bagaimana kamu menutup persoalan ini bersama teman-temanmu.',
      speakerName: 'Bu Lestari',
      speakerPrompt: 'Kalian sudah mengambil langkah tepat dengan melapor. Selanjutnya bagaimana caramu mendukung Rani di kelas?',
      groupMessages: [
        {
          sender: 'Bu Lestari',
          text: 'Terima kasih sudah berani bicara. Perundungan tidak boleh dianggap candaan biasa.',
        },
        {
          sender: 'Citra',
          text: 'Kalau Dira dan Bimo marah sama kita setelah dipanggil, kita tetap temani Rani kan?',
        },
      ],
      choices: [
        {
          id: 'rani-s3-dampingi',
          text: 'Temani Rani dan ajak kelas berbenah',
          description: 'Kamu konsisten mendukung Rani serta membantu membangun suasana kelas yang saling menghargai.',
          nextSceneId: 'E3',
          consequence: 'Teman-teman mulai belajar bahwa empati jauh lebih penting daripada ikut mengejek.',
        },
        {
          id: 'rani-s3-minta-maaf-chat',
          text: 'Cukup kirim maaf singkat lewat chat',
          description: 'Kamu menyerahkan sisanya ke sekolah dan jarang menyapa Rani secara langsung.',
          nextSceneId: 'E2',
          consequence: 'Kasus ditangani sekolah, tetapi Rani masih membutuhkan kehangatan teman di kelas.',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'E1',
      title: 'Rani Pindah Tanpa Pamit',
      content:
        'Karena semua teman sepakat menutupi kejadian di grup, ejekan yang dialami Rani tidak pernah benar-benar ditangani. Dua minggu kemudian, Rani memutuskan pindah sekolah dengan perasaan sangat terluka dan kecewa. Bangkunya kosong lebih lama, dan barulah seluruh kelas menyadari betapa berat dampak kata-kata serta candaan yang merendahkan orang lain. Dira dan Bimo pun menyesal mendalam, tetapi kepercayaan yang sudah hilang tidak mudah kembali seperti semula.',
      reflectionQuestion:
        'Jika candaan di grup mulai menyakiti seseorang, kapan seharusnya kita berhenti dan berani menghentikannya?',
      feedback: {
        tone: 'caution',
        summary:
          'Menutupi ejekan atau ikut tertawa di grup membuat korban merasa sendirian hingga memilih pergi.',
        nextStep:
          'Nanti kalau ada grup yang mengejek teman, kamu harus berani menolak ikut berkomentar, menyapa korban secara pribadi, lalu melapor ke guru BK tanpa menyebar ulang fotonya.',
      },
    },
    {
      id: 'E2',
      title: 'Selesai di Atas Kertas',
      content:
        'Guru BK akhirnya mengetahui persoalan ini dan meminta grup terpisah itu segera dibubarkan. Tidak ada lagi ejekan terbuka yang dikirim, tetapi suasana kelas tetap terasa dingin dan canggung. Rani kembali bersekolah namun masih sering duduk sendiri di sudut ruangan saat jam istirahat. Kamu sadar bahwa menghentikan ejekan saja belum cukup; seorang teman yang terluka juga butuh dukungan nyata agar merasa diterima kembali.',
      reflectionQuestion:
        'Mengapa diam atau sekadar membubarkan grup saja terkadang belum cukup untuk memulihkan rasa aman temanmu?',
      feedback: {
        tone: 'reflective',
        summary:
          'Masalahnya berhenti di permukaan, tetapi Rani masih merasa terasing karena belum ada dukungan teman di kelas.',
        nextStep:
          'Nanti kamu tidak cukup hanya diam atau membubarkan grup: ajak temanmu mengobrol, temani saat istirahat, dan bantu bangun suasana kelas yang ramah lagi.',
      },
    },
    {
      id: 'E3',
      title: 'Berani Peduli Bersama',
      content:
        'Keberanianmu mendukung Rani dan melapor secara bijak membuka jalan bagi dialog yang aman bersama guru BK dan orang tua. Dira dan Bimo diminta memahami dampak perbuatan mereka dan meminta maaf dengan tulus kepada Rani. Perlahan Rani kembali tersenyum ceria dan berani berbicara di depan kelas lagi. Akhirnya, seluruh teman sekelas belajar bahwa teman sejati tidak tinggal diam ketika seseorang disudutkan sendirian.',
      reflectionQuestion:
        'Langkah kecil apa yang bisa kamu lakukan jika suatu hari melihat temanmu dikucilkan di grup chat?',
      feedback: {
        tone: 'positive',
        summary:
          'Pilihanmu tepat! Kamu menolak perundungan, mendampingi Rani, dan mencari bantuan guru BK dengan aman.',
        nextStep:
          'Pertahankan keberanian ini di kehidupan nyata: simpan bukti secukupnya, dukung teman yang tersudut, dan libatkan orang dewasa yang dipercaya.',
      },
    },
  ],
};
