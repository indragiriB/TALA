import type { Case } from '@/types/models';

/**
 * Kasus Fabel: "Lomba Hutan: Kura-kura & Kelinci".
 * Mengajak siswa SD dan SMP memeriksa fakta di balik gosip grup sebelum menilai.
 *
 * Peta percabangan:
 *   S1 -> S2A (langsung beri piala) -> S3 / E1
 *   S1 -> S2B (cek keadaan kelinci) -> S3 / E2
 *   S1 -> S2C (tanya penonton)      -> S3 / E1
 *   S3 -> E3 (lomba ulang adil + apresiasi) / E2 (hasil tetap + klarifikasi)
 */
export const kuraKuraDanKelinciCase: Case = {
  id: 'lomba-hutan-kura-kura-kelinci',
  title: 'Lomba Hutan: Kura-kura & Kelinci',
  description:
    'Kura-kura menang lomba lari karena Kelinci tertidur. Grup hutan menuduh Kelinci malas, padahal ada kejadian lain. Apa sikapmu?',
  category: 'Fabel & Cek Fakta',
  learningTip:
    'Jangan langsung menyimpulkan seseorang malas atau sombong sebelum tahu apa yang sebenarnya terjadi di balik layar.',
  coverImage: null,
  status: 'published',
  createdBy: 'sistem',
  createdAt: '2026-12-28T00:00:00.000Z',
  updatedAt: '2026-12-28T00:00:00.000Z',
  startSceneId: 'S1',
  scenes: [
    {
      id: 'S1',
      title: 'Kelinci Tertidur di Tengah Lomba',
      content:
        'Lomba lari tahunan hutan baru saja selesai digelar. Kura-kura berhasil menyentuh garis finis lebih dulu karena Kelinci tertidur lelap di bawah pohon. Di grup chat penonton, banyak hewan langsung menertawakan dan mengejek Kelinci sebagai pelari yang sombong.',
      speakerName: 'Rusa (Panitia)',
      speakerPrompt:
        'Grup penonton ramai sekali mengejek Kelinci karena ketiduran di tengah lomba. Sebagai sesama panitia, kita langsung umumkan pemenang sekarang atau cek dulu keadaannya di sana?',
      groupMessages: [
        {
          sender: 'Bebek',
          text: 'Hahaha! Katanya pelari tercepat, eh malah ketiduran di tengah jalan. Sombong sih!',
        },
        {
          sender: 'Rusa (Panitia)',
          text: 'Grup makin ramai nih ngejek Kelinci. Kita langsung umumkan pemenang sekarang atau cek dulu kenapa dia tertidur?',
        },
      ],
      choices: [
        {
          id: 'lomba-s1-umumkan',
          text: 'Langsung umumkan Kura-kura pemenangnya',
          description: 'Menurutmu aturan lomba sudah jelas, siapa cepat sampai finis dia menang.',
          nextSceneId: 'S2A',
          consequence: 'Kura-kura diumumkan sebagai juara dan ejekan ke Kelinci makin ramai.',
        },
        {
          id: 'lomba-s1-cek-kelinci',
          text: 'Temui Kelinci dan cek keadaannya dulu',
          description: 'Kamu ingin tahu alasan Kelinci tertidur sebelum membuat pengumuman.',
          nextSceneId: 'S2B',
          consequence: 'Kamu dan Rusa berjalan menemui Kelinci di bawah pohon.',
        },
        {
          id: 'lomba-s1-tanya-penonton',
          text: 'Tanya saksi di jalur lomba',
          description: 'Kamu bertanya di grup apakah ada yang melihat Kelinci sebelum ia tertidur.',
          nextSceneId: 'S2C',
          consequence: 'Beberapa hewan di pinggir jalur mulai bercerita.',
        },
      ],
    },
    {
      id: 'S2A',
      title: 'Piala di Tengah Gosip',
      content:
        'Pengumuman pemenang sudah dibagikan ke seluruh grup hutan dengan cepat. Namun Kura-kura justru mengirim pesan pribadi kepadamu dengan perasaan ragu. Ia baru mendengar kabar bahwa Kelinci sempat menolong anak landak yang terjatuh sebelum lomba dimulai. Kabar itu membuat suasana kemenangan terasa tidak nyaman baginya.',
      speakerName: 'Kura-kura',
      speakerPrompt:
        'Aku senang bisa menang, tapi kalau benar Kelinci kelelahan karena menolong orang lain, aku jadi tidak enak melihat ejekan teman-teman padanya. Bagaimana menurutmu sekarang?',
      groupMessages: [
        {
          sender: 'Kura-kura',
          text: 'Teman-teman, aku dengar Kelinci tadi pagi lari bolak-balik menolong anak landak yang tersesat sebelum lomba.',
        },
        {
          sender: 'Rusa (Panitia)',
          text: 'Waduh, kalau itu benar berarti kita salah sangka. Sekarang kita harus ngapain?',
        },
      ],
      choices: [
        {
          id: 'lomba-s2a-tutup',
          text: 'Abaikan saja karena lomba sudah selesai',
          description: 'Kamu memilih tidak membahas kabar itu agar acara cepat ditutup.',
          nextSceneId: 'E1',
          consequence: 'Acara ditutup, tetapi gosip buruk tentang Kelinci terus beredar.',
        },
        {
          id: 'lomba-s2a-periksa',
          text: 'Periksa kebenaran cerita itu sekarang',
          description: 'Kamu mengajak panitia memastikan cerita tentang anak landak tersebut.',
          nextSceneId: 'S3',
          consequence: 'Panitia sepakat mencari tahu fakta sebenarnya.',
        },
      ],
    },
    {
      id: 'S2B',
      title: 'Fakta di Bawah Pohon',
      content:
        'Saat kamu menemui Kelinci di bawah pohon, kakinya tampak lecet dan napasnya masih terengah-engah kelelahan. Ibu Landak datang membawa buah dan berterima kasih karena Kelinci membantunya mencari anaknya yang tersesat di bukit sebelum lomba dimulai.',
      speakerName: 'Ibu Landak',
      speakerPrompt:
        'Kelinci tidak sombong, Nak. Tadi pagi dia berlari naik turun bukit menolong anakku sampai kelelahan sekali. Tolong bantu jelaskan hal ini ke warga hutan, ya.',
      groupMessages: [
        {
          sender: 'Ibu Landak',
          text: 'Terima kasih banyak Kelinci, tadi pagi kamu sudah lari jauh bantu mencari anakku.',
        },
        {
          sender: 'Kelinci',
          text: 'Sama-sama Bu, aku tidak apa-apa kok. Selamat juga buat Kura-kura yang sudah berusaha sampai finis!',
        },
      ],
      choices: [
        {
          id: 'lomba-s2b-klarifikasi',
          text: 'Bagikan fakta ini ke grup hutan',
          description: 'Kamu menjelaskan alasan sebenarnya di grup agar ejekan berhenti.',
          nextSceneId: 'S3',
          consequence: 'Warga hutan mulai sadar mereka terlalu cepat menuduh.',
        },
        {
          id: 'lomba-s2b-diam',
          text: 'Biarkan saja karena Kelinci tidak keberatan',
          description: 'Kamu memilih tidak mengirim penjelasan ke grup hutan.',
          nextSceneId: 'E2',
          consequence: 'Sebagian warga masih mengira Kelinci kalah karena malas.',
        },
      ],
    },
    {
      id: 'S2C',
      title: 'Cerita Saksi di Jalur',
      content:
        'Di grup hutan, Tupai dan Burung Pipit membalas bahwa mereka melihat sendiri Kelinci berlari kencang ke arah bukit sebelum perlombaan dimulai untuk membantu Ibu Landak. Banyak anggota grup yang sebelumnya ikut mengejek kini langsung terdiam. Suasana grup pun berubah menjadi penuh penyesalan.',
      speakerName: 'Bebek',
      speakerPrompt:
        'Wah, aku nggak tahu kalau Kelinci habis menolong Ibu Landak di bukit. Jadi malu sendiri sudah mengejek duluan di grup. Terus hasil lombanya gimana?',
      groupMessages: [
        {
          sender: 'Burung Pipit',
          text: 'Tunggu, aku lihat sendiri tadi pagi Kelinci lari ke bukit bantu Ibu Landak cari anaknya.',
        },
        {
          sender: 'Bebek',
          text: 'Seriusan? Aku jadi merasa bersalah sudah ikut ngetawain di grup. Hasil lombanya gimana nih panitia?',
        },
      ],
      choices: [
        {
          id: 'lomba-s2c-diskusi',
          text: 'Ajak Kura-kura dan Kelinci bicara bersama',
          description: 'Kamu ingin kedua peserta merasa dihargai secara adil.',
          nextSceneId: 'S3',
          consequence: 'Kura-kura dan Kelinci setuju berdiskusi dengan panitia.',
        },
        {
          id: 'lomba-s2c-tutup',
          text: 'Tutup grup dan tetap sahkan hasil awal',
          description: 'Kamu tidak mau mengubah apa pun dan menghentikan diskusi.',
          nextSceneId: 'E1',
          consequence: 'Grup ditutup mendadak tanpa penjelasan resmi.',
        },
      ],
    },
    {
      id: 'S3',
      title: 'Penghargaan untuk Dua Kebaikan',
      content:
        'Fakta kejadian sudah sangat jelas: Kura-kura tetap berhak menang karena berhasil mencapai garis finis dengan tekun, sementara Kelinci tertidur karena kelelahan menolong warga sebelum lomba. Panitia kini menunggu keputusan akhir yang paling adil darimu. Warga hutan pun berharap acara penutupan berjalan dengan baik.',
      speakerName: 'Kura-kura',
      speakerPrompt:
        'Aku senang sekali bisa menuntaskan lomba lari ini, tapi aku juga bangga sama kebaikan Kelinci. Menurutmu pengumuman akhirnya paling baik dibuat seperti apa?',
      groupMessages: [
        {
          sender: 'Kura-kura',
          text: 'Aku tetap ingin teman-teman tahu kebaikan Kelinci pagi ini.',
        },
        {
          sender: 'Rusa (Panitia)',
          text: 'Setuju! Enaknya hasil lomba tetap sah sambil beri penghargaan khusus, atau diadakan lomba persahabatan ulang?',
        },
      ],
      choices: [
        {
          id: 'lomba-s3-dua-penghargaan',
          text: 'Sah-kan juara Kura-kura & beri penghargaan tolong-menolong untuk Kelinci',
          description: 'Keduanya dihargai atas ketekunan dan kepedulian masing-masing.',
          nextSceneId: 'E3',
          consequence: 'Warga hutan bertepuk tangan dan meminta maaf karena salah sangka.',
        },
        {
          id: 'lomba-s3-lomba-saja',
          text: 'Umumkan juara saja dan tulis klarifikasi singkat',
          description: 'Panitia hanya meluruskan gosip tanpa penghargaan tambahan.',
          nextSceneId: 'E2',
          consequence: 'Gosip mereda dan acara selesai dengan tenang.',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'E1',
      title: 'Menang di Papan, Ramai di Belakang',
      content:
        'Kura-kura resmi membawa pulang piala, tetapi ia merasa tidak nyaman karena gosip buruk tentang Kelinci terus menyebar di grup. Kelinci yang sebenarnya kelelahan menolong warga akhirnya memilih menjauh dari kegiatan hutan karena kecewa tidak ada yang mau mendengar ceritanya. Kura-kura pun menyadari bahwa kemenangan di papan tidak berarti apa-apa jika orang baik di sekitarnya justru disalahkan tanpa bukti yang jelas dan kuat.',
      reflectionQuestion:
        'Mengapa ikut menertawakan seseorang di grup sebelum tahu fakta sebenarnya bisa menyakiti orang lain?',
      feedback: {
        tone: 'caution',
        summary:
          'Ikut menyimpulkan sebelum memeriksa fakta membuat Kelinci disalahkan meski sebenarnya ia baru saja menolong warga.',
        nextStep:
          'Nanti jangan langsung menghakimi atau ikut menertawakan teman di grup sebelum tahu cerita utuhnya.',
      },
    },
    {
      id: 'E2',
      title: 'Lomba Selesai, Kesalahpahaman Mereda',
      content:
        'Klarifikasi singkat membuat ejekan di grup berhenti. Kura-kura diakui sebagai juara lomba tahun ini karena ketekunannya berjalan tanpa menyerah. Meskipun masih ada beberapa warga yang belum membaca pesan klarifikasi, suasana hutan perlahan kembali damai. Kelinci juga mulai merasa lebih tenang dan lega karena beberapa temannya sudah mengetahui alasan sebenarnya ia tertidur, meskipun belum semua warga meminta maaf secara langsung kepadanya di grup.',
      reflectionQuestion:
        'Apa yang sebaiknya kita lakukan ketika menyadari kita pernah ikut menyebarkan gosip yang keliru?',
      feedback: {
        tone: 'reflective',
        summary:
          'Klarifikasi membantu meredakan gosip, meski beberapa warga belum sempat mendengar permintaan maaf secara terbuka.',
        nextStep:
          'Nanti jika pernah ikut salah sangka, sampaikan klarifikasi dengan jelas dan apresiasi kebaikan orang lain secara terbuka.',
      },
    },
    {
      id: 'E3',
      title: 'Juara Ketekunan & Pahlawan Hutan',
      content:
        'Pengumuman panitia disambut meriah di grup hutan. Kura-kura menerima piala juara lari atas ketekunannya, sementara Kelinci mendapat lencana kehormatan karena menolong anak landak. Para penonton yang sempat mengejek pun belajar untuk selalu memeriksa fakta sebelum menilai orang lain. Sejak hari itu, warga hutan berjanji tidak akan langsung percaya pada gosip dan selalu mencari tahu kebenaran cerita sebelum ikut menghakimi siapa pun.',
      reflectionQuestion:
        'Pelajaran apa yang bisa kamu ambil tentang memeriksa bukti sebelum menilai teman di dunia nyata?',
      feedback: {
        tone: 'positive',
        summary:
          'Tepat sekali! Kamu cek fakta langsung sebelum mengumumkan hasil dan menghargai kebaikan kedua tokoh.',
        nextStep:
          'Pertahankan kebiasaan ini: tanya dan cek fakta dulu sebelum menilai perilaku teman.',
      },
    },
  ],
};
