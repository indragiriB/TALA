import type { Case } from '@/types/models';

/**
 * Kasus PRD: "Dilema Jawaban Tugas".
 * Seluruh tokoh, tempat, dan peristiwa dalam cerita ini fiktif.
 *
 * Peta percabangan:
 *   S1 -> S2A (kirim jawaban)        -> S3 / E1
 *   S1 -> S2B (tolak tanpa bantuan)  -> S3 / E2
 *   S1 -> S2C (tawarkan menjelaskan) -> E3 / E1
 *   S3 -> E3 (tetap membimbing) / E1 (serahkan jawaban akhir)
 */
export const dilemaJawabanTugasCase: Case = {
  id: 'dilema-jawaban-tugas',
  title: 'Dilema Jawaban Tugas',
  description:
    'Sahabatmu meminta jawaban tugas menjelang tenggat karena belum mengerjakannya. Apa yang kamu lakukan?',
  category: 'Etika & Tanggung Jawab',
  coverImage: null,
  status: 'published',
  createdBy: 'sistem',
  createdAt: '2026-12-27T00:00:00.000Z',
  updatedAt: '2026-12-27T00:00:00.000Z',
  startSceneId: 'S1',
  scenes: [
    {
      id: 'S1',
      title: 'Pesan Menjelang Tenggat',
      content:
        'Malam sebelum tenggat, ponselmu berbunyi. Sahabatmu, Nadia, mengirim pesan panik. Ia belum mengerjakan tugas matematika yang harus dikumpulkan besok pagi dan meminta foto jawabanmu. Nadia bilang hanya kamu yang bisa menolongnya malam ini. Kamu sudah begadang menyelesaikan tugas itu sendiri dan tahu menyalin jawaban bukan hal yang benar. Namun menolak permintaan sahabat terasa berat. Kamu memandangi pesan itu, jari di atas keyboard, dan harus menentukan jawabanmu.',
      speakerName: 'Nadia (Sahabatmu)',
      speakerPrompt: 'Tolongin aku dong malam ini aja, kirim foto jawabanmu ya?',
      groupMessages: [
        {
          sender: 'Nadia',
          text: 'Eh guys, tugas matematika dikumpulin besok pagi ya? Aku belum ngerjain sama sekali 😭',
        },
        {
          sender: 'Bagas',
          text: 'Iya besok pagi jam 7! Tuh yang udah kelar paling cuma kamu doang deh.',
        },
        {
          sender: 'Nadia',
          text: 'Please banget kirim foto jawabanmu malam ini aja, cuma kamu yang bisa nolong aku!',
        },
      ],
      choices: [
        {
          id: 's1-kirim-jawaban',
          text: 'Kirim seluruh jawabanmu',
          description:
            'Kamu mengirim foto semua jawaban agar Nadia bisa menyalinnya malam ini.',
          nextSceneId: 'S2A',
          consequence: 'Nadia langsung membalas ucapan terima kasih dan emoji lega.',
        },
        {
          id: 's1-tolak-mentah',
          text: 'Tolak tanpa memberi bantuan apa pun',
          description: 'Kamu menolak dengan tegas dan tidak menawarkan bantuan lain.',
          nextSceneId: 'S2B',
          consequence: 'Nadia membaca pesanmu, lalu tidak membalas untuk beberapa saat.',
        },
        {
          id: 's1-tawarkan-menjelaskan',
          text: 'Tawarkan menjelaskan cara mengerjakan',
          description:
            'Kamu menolak memberi jawaban, tetapi menawarkan diri menjelaskan langkah pengerjaannya.',
          nextSceneId: 'S2C',
          consequence:
            'Nadia ragu, lalu bertanya apakah kamu benar-benar mau menemaninya belajar malam ini.',
        },
      ],
    },
    {
      id: 'S2A',
      title: 'Ikut Menyalin',
      content:
        'Nadia menyalin jawabanmu dengan cepat lalu mengirim foto tugasnya yang sudah selesai. Kamu merasa lega karena ia tidak lagi panik. Namun keesokan paginya, dua teman lain ikut meminta jawaban dengan alasan Nadia bilang kamu baik hati. Di kelas, Nadia terlihat cemas saat guru matematika menyebut akan ada ujian lisan untuk memastikan pemahaman. Kamu tahu jawaban yang ia salin bukan hasil belajarnya sendiri. Kamu mulai mempertanyakan apakah bantuanmu benar-benar menolongnya.',
      choices: [
        {
          id: 's2a-ajak-belajar',
          text: 'Ajak Nadia belajar bersama sebelum ujian lisan',
          description:
            'Kamu mengakui kesalahanmu dan menawarkan diri membantu Nadia memahami materi.',
          nextSceneId: 'S3',
          consequence: 'Nadia menerima tawaranmu dengan malu-malu.',
        },
        {
          id: 's2a-biarkan',
          text: 'Biarkan saja, tugas sudah terkumpul',
          description: 'Kamu memilih tidak membahasnya lagi karena tugas sudah dikumpulkan.',
          nextSceneId: 'E1',
          consequence: 'Nadia mengandalkan salinan itu sampai ujian lisan tiba.',
        },
      ],
    },
    {
      id: 'S2B',
      title: 'Ditolak Mentah-mentah',
      content:
        "Kamu menolak permintaan Nadia tanpa banyak menjelaskan. Beberapa saat kemudian, ia membalas singkat: 'Ya sudah, maaf sudah mengganggu.' Kamu tahu Nadia sedang tertekan, tetapi kamu juga kesal karena ia baru mengerjakan tugas menjelang tenggat. Keesokan paginya, Nadia datang dengan mata sembab dan tugas yang belum selesai. Guru bertanya kepada seluruh kelas siapa yang belum mengumpulkan. Nadia menunduk, lalu melirik ke arahmu. Kamu masih punya waktu beberapa menit sebelum bel masuk.",
      choices: [
        {
          id: 's2b-susul-nadia',
          text: 'Susul Nadia dan tawarkan bantuan',
          description:
            'Kamu meminta maaf atas nada bicaramu lalu menawarkan diri membantunya belajar setelah sekolah.',
          nextSceneId: 'S3',
          consequence: 'Nadia terdiam sebentar, lalu mengangguk pelan.',
        },
        {
          id: 's2b-biarkan-akibat',
          text: 'Biarkan Nadia menghadapi akibatnya sendiri',
          description: 'Kamu merasa keputusan itu memang risiko Nadia sendiri.',
          nextSceneId: 'E2',
          consequence: 'Nadia menyerahkan tugas kosong kepada guru tanpa menoleh lagi kepadamu.',
        },
      ],
    },
    {
      id: 'S2C',
      title: 'Kamu Menjelaskan',
      content:
        "Kamu menolak memberi foto jawaban, tetapi menawarkan menjelaskan lewat panggilan video. Nadia setuju dengan berat hati. Kalian membahas langkah demi langkah, dan perlahan ia mulai paham. Namun waktu sudah lewat tengah malam. Tinggal satu soal terakhir yang cukup sulit, dan Nadia menguap berkali-kali. Ia mengirim pesan: 'Aku lelah sekali. Boleh minta jawaban akhirnya saja? Besok aku janji belajar lagi.' Kamu melihat tugasmu sendiri belum sepenuhnya rapi.",
      choices: [
        {
          id: 's2c-tetap-pandu',
          text: 'Tetap pandu sampai Nadia bisa menyelesaikannya sendiri',
          description:
            'Kamu menolak memberi jawaban jadi dan terus membimbing langkah demi langkah.',
          nextSceneId: 'E3',
          consequence: 'Nadia menghela napas panjang, lalu mencoba lagi.',
        },
        {
          id: 's2c-kirim-jawaban',
          text: 'Kasihan, kirim saja jawaban akhirnya',
          description: 'Kamu merasa kasihan melihat Nadia yang kelelahan.',
          nextSceneId: 'E1',
          consequence: 'Nadia menyalin jawaban terakhir itu dan langsung mengirim tugasnya.',
        },
      ],
    },
    {
      id: 'S3',
      title: 'Tengah Malam di Meja Belajar',
      content:
        "Malam itu kalian belajar bersama lewat panggilan video. Nadia sudah bisa mengerjakan beberapa soal, tetapi satu soal terakhir membuatnya menyerah. Ia mengirim pesan: 'Aku benar-benar lelah. Boleh minta jawabanmu saja? Besok aku janji belajar lagi.' Di layar, kamu melihat meja belajarnya penuh coretan dan matanya mulai merah. Kamu juga lelah, dan kamu tahu besok Nadia harus bisa mengerjakannya sendiri. Kamu harus memilih cara mengakhiri malam ini.",
      choices: [
        {
          id: 's3-tetap-bimbing',
          text: 'Tetap bimbing, biarkan Nadia menyelesaikan sendiri',
          description:
            'Kamu memberi petunjuk, bukan jawaban jadi, sampai Nadia berhasil menutup tugasnya.',
          nextSceneId: 'E3',
          consequence: 'Nadia mengerutkan dahi, menulis, menghapus, lalu tersenyum kecil.',
        },
        {
          id: 's3-kirim-jawaban',
          text: 'Serahkan jawaban akhir agar cepat selesai',
          description:
            'Kamu mengirim jawabanmu untuk soal terakhir supaya kalian bisa segera tidur.',
          nextSceneId: 'E1',
          consequence: 'Nadia menyalin jawaban itu lalu mengirim tugasnya tepat sebelum tenggat.',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'E1',
      title: 'Nilai yang Bukan Miliknya',
      content:
        'Tugas Nadia terkumpul dengan jawaban yang sebagian besar bukan hasil kerjanya sendiri. Beberapa hari kemudian, nilai tugasnya bagus. Namun saat ujian lisan, ia kesulitan menjawab pertanyaan guru tentang langkah pengerjaan yang seharusnya ia pahami. Di depan kelas, Nadia terdiam sambil menunduk. Sepulang sekolah, ia berkata pelan bahwa ia jadi bergantung pada jawabanmu dan tidak belajar apa-apa. Nilai di kertasnya bagus, tetapi kepercayaan dirinya pada kemampuan sendiri justru berkurang.',
      reflectionQuestion:
        'Jika kamu berada di posisi Nadia, bantuan seperti apa yang benar-benar kamu butuhkan?',
      feedback: {
        tone: 'caution',
        summary:
          'Memberikan jawaban mentah memang menyelamatkan nilai tugas malam itu, tetapi membuat Nadia tidak memahami materinya saat ujian.',
        nextStep:
          'Nanti kalau sahabatmu kesulitan tugas, kamu harus menolak memberi contekan dan tawarkan menjelaskan langkah pengerjaannya.',
      },
    },
    {
      id: 'E2',
      title: 'Pertemanan yang Retak',
      content:
        'Nadia mengumpulkan tugasnya terlambat dan harus mengikuti remedial. Ia memang tidak menyalin jawabanmu, tetapi juga tidak mendapat bantuan saat kesulitan. Beberapa hari kemudian, ia mulai jarang mengobrol denganmu dan memilih duduk bersama kelompok lain. Kamu merasa keputusanmu sudah benar secara aturan. Namun kamu juga sadar bahwa caramu menolak membuat Nadia merasa tidak dianggap sebagai teman. Aturan bisa ditegakkan dengan tegas, tetapi hubungan pertemanan bisa retak karena cara menyampaikannya.',
      reflectionQuestion:
        'Bagaimana menolak permintaan teman tanpa membuatnya merasa dijauhi?',
      feedback: {
        tone: 'reflective',
        summary:
          'Kamu sudah menjaga kejujuran aturan, tetapi penolakan tanpa empati membuat persahabatan kalian menjauh.',
        nextStep:
          'Nanti saat menolak permintaan yang salah, sampaikan dengan lembut dan tawarkan bantuan belajar bersama agar ia tetap merasa didukung.',
      },
    },
    {
      id: 'E3',
      title: 'Belajar Bersama',
      content:
        'Dengan wajah lelah, Nadia terus mencoba menyelesaikan soal terakhir sambil kamu memberi petunjuk. Ketika jawabannya akhirnya benar, ia bersorak pelan di seberang layar. Nilai tugasnya memang tidak sempurna, tetapi itu hasil usahanya sendiri. Sejak malam itu, Nadia jadi lebih sering bertanya dan mengerjakan tugas lebih awal. Ia berkata bahwa kamu menolongnya tanpa membuatnya merasa bodoh. Kamu belajar bahwa membantu sahabat tidak selalu berarti memberi jawaban, tetapi menemani sampai ia mampu menemukannya sendiri.',
      reflectionQuestion:
        'Bantuan seperti apa yang membuat seseorang menjadi lebih mandiri, bukan semakin bergantung?',
      feedback: {
        tone: 'positive',
        summary:
          'Keren! Kamu menjaga kejujuran akademik sekaligus menjadi sahabat yang sabar membimbing.',
        nextStep:
          'Pertahankan cara ini: tolong teman dengan mengajari prosesnya sampai ia bisa mandiri, bukan memberi hasil instan.',
      },
    },
  ],
};
