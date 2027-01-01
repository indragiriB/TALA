import type { Case } from '@/types/models';

/**
 * Kasus PRD: "Informasi Tanpa Sumber".
 * Seluruh tokoh, tempat, dan peristiwa dalam cerita ini fiktif.
 *
 * Peta percabangan:
 *   S1 -> S2A (teruskan) -> S3 / E1
 *   S1 -> S2B (cari pengumuman resmi) -> S3 / E2
 *   S1 -> S2C (tanya pengirim) -> S3 / E1
 *   S3 -> E3 (bagikan pengumuman resmi) / E2 (diam saja)
 */
export const informasiTanpaSumberCase: Case = {
  id: 'informasi-tanpa-sumber',
  title: 'Informasi Tanpa Sumber',
  description:
    'Di grup kelas beredar tangkapan layar bahwa sekolah libur besok, tanpa sumber resmi. Apa yang kamu lakukan?',
  category: 'Literasi Digital',
  coverImage: null,
  status: 'published',
  createdBy: 'sistem',
  createdAt: '2026-12-27T00:00:00.000Z',
  updatedAt: '2026-12-27T00:00:00.000Z',
  startSceneId: 'S1',
  scenes: [
    {
      id: 'S1',
      title: 'Tangkapan Layar di Grup Kelas',
      content:
        'Malam sebelum hari sekolah, grup kelas ramai. Raka mengirim tangkapan layar berisi pengumuman bahwa sekolah libur besok karena rapat guru. Gambar itu tidak mencantumkan nama situs, akun resmi, atau tanda tangan siapa pun. Beberapa teman langsung bersorak dan berencana tidur larut. Ada juga yang ragu dan menunggumu ikut berkomentar. Ponselmu terus bergetar. Kamu belum tahu apakah informasi itu benar, tetapi semua orang seolah sudah menganggapnya pasti.',
      speakerName: 'Raka (Teman Sekelas)',
      speakerPrompt: 'Eh, besok beneran libur kan? Kamu mau ikut info ini atau cek dulu?',
      groupMessages: [
        {
          sender: 'Raka',
          text: 'Woy! Besok sekolah libur gara-gara rapat guru nih, lihat screenshot pengumumannya!',
        },
        {
          sender: 'Salsa',
          text: 'Asikkk! Aku mau begadang main game ah malam ini. Eh tapi kok nggak ada logo sekolahnya ya?',
        },
        {
          sender: 'Raka',
          text: 'Ya elah tinggal percaya aja. Kalau kamu gimana, mau diterusin ke grup sebelah atau cek dulu?',
        },
      ],
      choices: [
        {
          id: 's1-teruskan',
          text: 'Teruskan informasi ke teman lain',
          description:
            'Kamu ikut membagikan tangkapan layar itu agar teman-teman tidak berangkat sia-sia.',
          nextSceneId: 'S2A',
          consequence:
            'Pesan itu menyebar ke grup lain dan makin banyak yang menganggapnya benar.',
        },
        {
          id: 's1-cari-pengumuman',
          text: 'Cari pengumuman resmi',
          description:
            'Kamu ingin memeriksa situs atau kanal resmi sekolah sebelum percaya.',
          nextSceneId: 'S2B',
          consequence: 'Kamu membuka kanal resmi sekolah untuk mencari pengumuman terbaru.',
        },
        {
          id: 's1-tanya-pengirim',
          text: 'Tanya pengirim informasi',
          description: 'Kamu bertanya langsung kepada Raka dari mana tangkapan layar itu berasal.',
          nextSceneId: 'S2C',
          consequence: 'Raka membalas, lalu kamu memutuskan memeriksa lebih jauh.',
        },
      ],
    },
    {
      id: 'S2A',
      title: 'Makin Banyak yang Percaya',
      content:
        'Baru lima menit kamu meneruskan pesan itu, grup kelas lain mulai membicarakannya. Ada yang mengucapkan terima kasih, ada pula yang berencana mengajak teman-temannya bolos. Kamu merasa tidak enak hati, tetapi pesan sudah terlanjur tersebar. Raka lalu mengirim pesan pribadi: tangkapan layar itu sebenarnya ia temukan dari grup lain, dan ia tidak tahu apakah isinya benar. Kini kamu memegang informasi yang belum jelas asalnya, sementara banyak orang menunggu kabar darimu.',
      choices: [
        {
          id: 's2a-klarifikasi',
          text: 'Klarifikasi dan periksa sumbernya',
          description:
            'Kamu mengirim pesan bahwa informasi itu belum pasti, lalu mengajak teman-teman memeriksa bersama.',
          nextSceneId: 'S3',
          consequence:
            'Beberapa teman setuju, dan kamu mulai menelusuri sumber tangkapan layar itu.',
        },
        {
          id: 's2a-biarkan',
          text: 'Biarkan saja, nanti juga ketahuan',
          description: 'Kamu memilih tidak mengoreksi dan membiarkan informasi itu terus menyebar.',
          nextSceneId: 'E1',
          consequence: 'Pesan itu terus diteruskan tanpa ada yang memeriksa.',
        },
      ],
    },
    {
      id: 'S2B',
      title: 'Cek Kanal Resmi',
      content:
        'Kamu membuka situs dan akun media sosial resmi sekolah. Di sana belum ada pengumuman tentang libur besok. Namun kamu menemukan pengumuman lama dari tahun lalu tentang libur karena rapat guru. Tangkapan layar yang dikirim Raka mirip dengan pengumuman itu, hanya tanggal dan namanya telah dihapus. Kamu masih penasaran apakah ada pengumuman terbaru yang belum sempat kamu lihat. Sementara itu, grup kelas makin ramai dan beberapa teman mulai menanyakan pendapatmu.',
      choices: [
        {
          id: 's2b-konfirmasi-wali-kelas',
          text: 'Konfirmasi ke wali kelas',
          description:
            'Kamu mengirim pesan kepada Bu Sinta, wali kelasmu, untuk memastikan jadwal besok.',
          nextSceneId: 'S3',
          consequence: 'Bu Sinta membalas bahwa ia akan memeriksa jadwal resmi sebentar lagi.',
        },
        {
          id: 's2b-cukup-tahu',
          text: 'Cukup tahu sendiri bahwa itu hoaks',
          description:
            'Kamu yakin informasi itu tidak benar dan memilih tidak memberi tahu teman-teman.',
          nextSceneId: 'E2',
          consequence: 'Kamu menutup ponsel, sementara grup kelas tetap ramai membahas libur.',
        },
      ],
    },
    {
      id: 'S2C',
      title: 'Tanya Pengirim',
      content:
        'Raka membalas pesanmu. Katanya, tangkapan layar itu ia terima dari sepupunya di sekolah lain, dan ia hanya ingin berbagi kabar. Ia tidak tahu siapa pembuat gambar aslinya. Saat kamu tanya apakah sudah dicek di situs sekolah, Raka menjawab belum. Ia justru terdengar kesal karena dianggap menyebar kabar bohong. Di grup kelas, teman-teman sudah mulai membicarakan rencana besok. Kamu punya info bahwa sumbernya tidak jelas, tetapi belum tahu isi pengumuman resmi.',
      choices: [
        {
          id: 's2c-ajak-periksa',
          text: 'Ajak Raka memeriksa sumber resmi bersama',
          description: 'Kamu mengajak Raka membuka kanal resmi sekolah bersama-sama.',
          nextSceneId: 'S3',
          consequence: 'Raka setuju, dan kalian mulai memeriksa kanal resmi sekolah.',
        },
        {
          id: 's2c-percaya-raka',
          text: 'Percaya saja karena Raka teman sekelas',
          description: 'Kamu menganggap Raka pasti benar karena ia teman sekelasmu.',
          nextSceneId: 'E1',
          consequence: 'Kamu tidak memeriksa lagi dan ikut menganggap sekolah libur besok.',
        },
      ],
    },
    {
      id: 'S3',
      title: 'Kabar Resmi',
      content:
        'Kanal resmi sekolah akhirnya diperbarui. Pengumuman itu menyatakan sekolah tetap masuk seperti biasa besok, dan mengingatkan siswa agar tidak mudah percaya pada tangkapan layar tanpa sumber. Bu Sinta juga membalas pesanmu: gambar yang beredar adalah pengumuman lama yang diedit. Kini kamu tahu informasi sebenarnya. Di grup kelas, masih ada teman yang berencana tidak berangkat karena mengira sekolah libur. Kamu melihat ponsel di tanganmu dan tahu informasi yang benar ini bisa membantu mereka.',
      speakerName: 'Bu Sinta (Wali Kelas)',
      speakerPrompt: 'Pengumuman resmi sudah keluar: besok tetap masuk. Kamu mau sampaikan ke grup kelas?',
      groupMessages: [
        {
          sender: 'Bu Sinta (Wali Kelas)',
          text: 'Anak-anak, gambar yang beredar itu pengumuman tahun lalu yang diedit. Besok sekolah tetap masuk seperti biasa.',
        },
        {
          sender: 'Salsa',
          text: 'Lho di grup sebelah masih banyak yang ngira libur tuh! Kamu mau kasih link resminya ke grup?',
        },
      ],
      choices: [
        {
          id: 's3-bagikan-tautan',
          text: 'Bagikan tautan pengumuman resmi ke grup kelas',
          description:
            'Kamu mengirim tautan pengumuman resmi beserta penjelasan singkat tentang gambar lama itu.',
          nextSceneId: 'E3',
          consequence: 'Teman-teman bisa membaca sendiri pengumuman aslinya.',
        },
        {
          id: 's3-diam',
          text: 'Diam saja karena sudah tahu',
          description: 'Kamu merasa sudah cukup tahu dan tidak perlu memberi tahu siapa pun.',
          nextSceneId: 'E2',
          consequence: 'Kamu menyimpan informasi itu sendiri, sementara grup kelas tetap ramai.',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'E1',
      title: 'Terlanjur Percaya',
      content:
        'Pagi berikutnya, bel berbunyi seperti biasa. Sekolah tetap masuk. Beberapa siswa yang percaya pada tangkapan layar itu tidak berangkat dan harus menjelaskan alasan mereka kepada wali kelas. Di grup kelas, suasana ramai oleh saling menyalahkan. Tangkapan layar lama itu akhirnya diketahui berasal dari pengumuman tahun lalu yang diedit. Kamu melihat pelajaran tentang menyebarkan informasi tanpa sumber, dan sekarang harus memikirkan cara memperbaikinya.',
      reflectionQuestion:
        'Apa yang sebaiknya kamu lakukan sebelum meneruskan sebuah informasi kepada orang lain?',
      feedback: {
        tone: 'caution',
        summary:
          'Langsung meneruskan tangkapan layar tanpa cek sumber membuat teman-teman salah jadwal dan grup jadi saling menyalahkan.',
        nextStep:
          'Nanti sebelum klik Forward/Share, cek dulu tanggal, logo resmi, dan tanya ke wali kelas atau situs resmi sekolah.',
      },
    },
    {
      id: 'E2',
      title: 'Tahu Sendiri',
      content:
        'Kamu memang tidak ikut menyebarkan kabar palsu, tetapi juga tidak memberi tahu teman-teman. Pagi berikutnya, beberapa teman tetap tidak berangkat karena mengira sekolah libur. Mereka baru tahu kebenarannya setelah wali kelas menelepon satu per satu. Di grup kelas, kamu diam saja saat teman-teman membicarakan tangkapan layar lama itu. Informasi yang benar tidak berguna jika disimpan sendiri. Kamu belajar bahwa memeriksa informasi adalah langkah pertama, dan membagikannya dengan jelas adalah langkah berikutnya.',
      reflectionQuestion: 'Kapan informasi yang sudah kamu ketahui perlu dibagikan kepada orang lain?',
      feedback: {
        tone: 'reflective',
        summary:
          'Kamu sudah pintar tidak ikut menyebar hoaks, tetapi menyimpan fakta benar sendirian membuat teman lain tetap dirugikan.',
        nextStep:
          'Nanti kalau sudah menemukan fakta resmi, segera bagikan tautan atau klarifikasi singkat ke grup supaya teman lain ikut terselamatkan.',
      },
    },
    {
      id: 'E3',
      title: 'Terverifikasi',
      content:
        'Tautan pengumuman resmi itu langsung dibaca banyak teman. Beberapa orang mengucapkan terima kasih karena hampir saja tidak berangkat. Raka mengakui kesalahannya dan meminta maaf di grup kelas. Wali kelas mengingatkan semua siswa untuk selalu mencari sumber sebelum membagikan kabar. Suasana grup kelas kembali tenang. Besok pagi, semua temanmu masuk seperti biasa. Kamu belajar bahwa memeriksa satu informasi tidak hanya menyelamatkan jadwalmu sendiri, tetapi juga membantu orang lain tetap waspada.',
      reflectionQuestion:
        'Bagaimana kebiasaan memeriksa sumber bisa mengubah cara kamu mempercayai informasi di media sosial?',
      feedback: {
        tone: 'positive',
        summary:
          'Mantap! Kamu memverifikasi sumber resmi dan meluruskan kabar keliru dengan jelas di grup kelas.',
        nextStep:
          'Jadikan langkah "cek sumber lalu bagikan bukti resmi" sebagai kebiasaan tiap kali menerima kabar viral di media sosial.',
      },
    },
  ],
};
