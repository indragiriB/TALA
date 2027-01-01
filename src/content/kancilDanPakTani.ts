import type { Case } from '@/types/models';

/**
 * Kasus Fabel: "Kancil & Kebun Timun Pak Tani".
 * Mengemas fabel terkenal ke dalam format group chat dengan dilema sosial
 * untuk siswa SD dan SMP (tidak hitam-putih).
 *
 * Peta percabangan:
 *   S1 -> S2A (pasang jebakan)  -> S3 / E1
 *   S1 -> S2B (ajak bicara)     -> S3 / E2
 *   S1 -> S2C (beri sebagian)   -> S3 / E3
 *   S3 -> E3 (kerja sama jaga kebun) / E2 (bantuan sementara)
 */
export const kancilDanPakTaniCase: Case = {
  id: 'kancil-dan-kebun-timun',
  title: 'Kancil & Kebun Timun Pak Tani',
  description:
    'Kemarau panjang membuat hutan kering. Kancil tertangkap mengambil timun Pak Tani. Apa keputusanmu di grup warga hutan?',
  category: 'Fabel & Empati',
  learningTip:
    'Sebelum menghukum seseorang, cari tahu dulu alasan di balik tindakannya dan pikirkan solusi yang adil bagi semua.',
  coverImage: null,
  status: 'published',
  createdBy: 'sistem',
  createdAt: '2026-12-28T00:00:00.000Z',
  updatedAt: '2026-12-28T00:00:00.000Z',
  startSceneId: 'S1',
  scenes: [
    {
      id: 'S1',
      title: 'Timun yang Hilang',
      content:
        'Kemarau panjang membuat mata air di hutan mengering dan makanan hewan semakin sulit dicari. Pagi ini grup warga desa dan hutan ramai karena kebun timun Pak Tani kembali berkurang. Beberapa hewan melihat Kancil membawa dua buah timun.',
      speakerName: 'Pak Tani',
      speakerPrompt:
        'Timun saya hilang lagi pagi ini dan katanya Kancil yang ambil dari kebun. Saya rugi besar kalau dibiarkan terus. Menurutmu kita harus bagaimana sekarang?',
      groupMessages: [
        {
          sender: 'Pak Tani',
          text: 'Warga sekalian, timun di kebun saya berkurang lagi pagi ini. Katanya ada yang lihat Kancil bawa dua timun.',
        },
        {
          sender: 'Tupai',
          text: 'Iya Pak! Tapi kemarin hutan kering banget, keluarga Kancil juga kelaparan.',
        },
        {
          sender: 'Pak Tani',
          text: 'Saya juga butuh hasil panen buat keluarga saya. Menurutmu kita harus ambil langkah apa?',
        },
      ],
      choices: [
        {
          id: 'kancil-s1-jebakan',
          text: 'Pasang jebakan di sekitar kebun',
          description: 'Kamu menyarankan Pak Tani memasang perangkap agar Kancil jera.',
          nextSceneId: 'S2A',
          consequence: 'Pak Tani memasang pagar dan jebakan di pintu kebun.',
        },
        {
          id: 'kancil-s1-tanya',
          text: 'Ajak Kancil bicara dulu di balai hutan',
          description: 'Kamu ingin mendengar langsung alasan Kancil mengambil timun.',
          nextSceneId: 'S2B',
          consequence: 'Kancil bersedia datang untuk menjelaskan keadaannya.',
        },
        {
          id: 'kancil-s1-bantu',
          text: 'Usulkan kerja sama menjaga kebun',
          description: 'Kamu mengajak mencari cara agar Kancil makan tanpa merugikan Pak Tani.',
          nextSceneId: 'S2C',
          consequence: 'Warga mulai mendiskusikan aturan baru antara desa dan hutan.',
        },
      ],
    },
    {
      id: 'S2A',
      title: 'Kancil Terperangkap',
      content:
        'Keesokan paginya Kancil terperangkap di pagar kebun saat berusaha masuk lagi. Ia tidak melawan sama sekali, hanya meminta maaf sambil memegang perutnya yang lapar. Warga yang melihat mulai merasa iba, tetapi Pak Tani masih kesal karena kebunnya rusak.',
      speakerName: 'Tupai',
      speakerPrompt:
        'Kancil sudah tertangkap di pagar kebun, tapi ternyata dia ambil timun buat anak-anaknya yang kelaparan karena tidak ada buah. Sekarang gimana sikap kita?',
      groupMessages: [
        {
          sender: 'Pak Tani',
          text: 'Kancil akhirnya kena perangkap di pintu kebun pagi ini.',
        },
        {
          sender: 'Tupai',
          text: 'Kasihan Pak, ternyata dia ambil timun buat anak-anaknya karena di hutan tidak ada buah. Sekarang kita harus gimana?',
        },
      ],
      choices: [
        {
          id: 'kancil-s2a-hukum',
          text: 'Tetap usir Kancil jauh dari desa',
          description: 'Kamu merasa aturan tetap harus ditegakkan tanpa pengecualian.',
          nextSceneId: 'E1',
          consequence: 'Kancil pergi meninggalkan hutan sekitar desa dengan sedih.',
        },
        {
          id: 'kancil-s2a-runding',
          text: 'Lepaskan dan ajak berunding dengan Pak Tani',
          description: 'Kamu mengusulkan Kancil mengganti timun dengan membantu menjaga kebun.',
          nextSceneId: 'S3',
          consequence: 'Pak Tani mulai melunak dan mau mendengarkan usulmu.',
        },
      ],
    },
    {
      id: 'S2B',
      title: 'Cerita di Balai Hutan',
      content:
        'Di balai hutan, Kancil mengakui kesalahannya di hadapan warga desa dan penghuni hutan. Ia bercerita bahwa sungai kecil di dalam hutan sudah kering sehingga buah-buahan tidak tumbuh. Pak Tani mendengarkan dengan serius sambil memikirkan nasib kebunnya.',
      speakerName: 'Kancil',
      speakerPrompt:
        'Aku tahu mengambil timun tanpa izin itu salah, tapi di hutan sedang tidak ada makanan sama sekali. Apa ada cara agar aku bisa menebus kesalahanku?',
      groupMessages: [
        {
          sender: 'Kancil',
          text: 'Maaf Pak Tani, aku tahu mengambil timun tanpa izin itu salah. Tapi di hutan sedang kering sekali.',
        },
        {
          sender: 'Burung Hantu',
          text: 'Kancil sudah jujur dan mau tanggung jawab. Bagaimana usulmu supaya kebun Pak Tani tetap aman?',
        },
      ],
      choices: [
        {
          id: 'kancil-s2b-beri-sisa',
          text: 'Minta Pak Tani memberi timun sisa panen saja',
          description: 'Kancil boleh mengambil timun yang tidak laku dijual tanpa bekerja.',
          nextSceneId: 'E2',
          consequence: 'Pak Tani setuju memberi sisa panen selama musim kemarau.',
        },
        {
          id: 'kancil-s2b-kerja-sama',
          text: 'Ajak Kancil bantu jaga kebun dari hama',
          description: 'Kancil membantu menjaga kebun dan mendapat bagian timun secara resmi.',
          nextSceneId: 'S3',
          consequence: 'Pak Tani tertarik dengan ide saling membantu tersebut.',
        },
      ],
    },
    {
      id: 'S2C',
      title: 'Mencari Jalan Tengah',
      content:
        'Warga desa dan penghuni hutan berkumpul di grup untuk membahas usulanmu dengan tenang. Sebagian warga khawatir jika Kancil dibiarkan masuk kebun, hewan lain akan ikut datang dan menghabiskan seluruh hasil panen kebun milik Pak Tani. Mereka pun menunggumu memberi gagasan yang adil bagi semua pihak.',
      speakerName: 'Bu Rina (Tetangga Kebun)',
      speakerPrompt:
        'Ide kerja sama itu bagus, tapi bagaimana cara memastikan hewan lain tidak ikut masuk dan merusak kebun Pak Tani tanpa izin?',
      groupMessages: [
        {
          sender: 'Bu Rina',
          text: 'Kalau Kancil dikasih izin ke kebun, nanti hewan lain ikut datang dong?',
        },
        {
          sender: 'Pak Tani',
          text: 'Betul juga, harus ada aturan yang jelas. Menurutmu bagaimana cara mengaturnya?',
        },
      ],
      choices: [
        {
          id: 'kancil-s2c-aturan',
          text: 'Buat aturan giliran jaga kebun bersama',
          description: 'Kancil dan hewan lain ikut menjaga kebun dengan jadwal yang disepakati.',
          nextSceneId: 'S3',
          consequence: 'Semua pihak sepakat mencoba aturan baru selama sebulan.',
        },
        {
          id: 'kancil-s2c-batal',
          text: 'Batalkan ide dan pagar kebun lebih tinggi',
          description: 'Kamu ragu aturan bisa berjalan sehingga memilih menutup kebun.',
          nextSceneId: 'E1',
          consequence: 'Kebun dipagar tinggi dan warga hutan kembali menjauh.',
        },
      ],
    },
    {
      id: 'S3',
      title: 'Kesepakatan Kebun Bersama',
      content:
        'Pak Tani dan Kancil kini duduk bersama menyusun kesepakatan yang adil bagi kedua pihak. Kancil yang lincah bisa membantu mengusir hama tikus dan belalang di kebun, sedangkan Pak Tani dapat menyisihkan sebagian hasil panen yang layak dimakan. Semua warga berharap kesepakatan ini berjalan dengan baik.',
      speakerName: 'Pak Tani',
      speakerPrompt:
        'Kesepakatan ini tinggal dijalankan bersama. Apakah kita jadikan kerja sama tetap setiap musim, atau cukup berlaku selama musim kemarau panjang saja?',
      groupMessages: [
        {
          sender: 'Pak Tani',
          text: 'Saya setuju Kancil bantu jaga kebun dari hama. Tapi enaknya aturan ini berlaku seterusnya atau pas kemarau saja?',
        },
        {
          sender: 'Kancil',
          text: 'Aku siap ikut aturan mana pun yang disepakati warga!',
        },
      ],
      choices: [
        {
          id: 'kancil-s3-tetap',
          text: 'Jadikan kerja sama tetap dengan evaluasi rutin',
          description: 'Warga desa dan hutan saling membantu menjaga kebun serta mata air.',
          nextSceneId: 'E3',
          consequence: 'Desa dan hutan membentuk tim jaga kebun dan air bersama.',
        },
        {
          id: 'kancil-s3-sementara',
          text: 'Berlaku selama musim kemarau saja',
          description: 'Setelah hujan turun, Kancil kembali mencari makan di hutan.',
          nextSceneId: 'E2',
          consequence: 'Kesepakatan berjalan hingga musim hujan tiba kembali.',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'E1',
      title: 'Pagar Tinggi, Hutan Sepi',
      content:
        'Kebun Pak Tani memang terlindungi pagar tinggi dan Kancil pergi menjauh. Namun tanpa pengawasan hewan hutan, hama belalang justru makin sering menyerang daun timun saat malam hari. Di sisi lain, warga hutan masih kesulitan mencari makan karena kemarau belum berakhir. Hubungan antara desa dan penghuni hutan pun menjadi renggang. Pak Tani akhirnya menyadari bahwa pagar saja tidak cukup untuk menjaga kebun dan lingkungan sekitarnya.',
      reflectionQuestion:
        'Apakah hukuman yang tegas selalu menyelesaikan akar masalah jika penyebab utamanya belum diatasi?',
      feedback: {
        tone: 'caution',
        summary:
          'Menghukum atau memasang jebakan hanya menghentikan masalah sesaat, sementara akar masalah kelaparan dan hama justru memburuk.',
        nextStep:
          'Nanti sebelum menghukum, cari tahu dulu alasan di balik tindakan orang lain agar solusinya menyentuh akar masalah.',
      },
    },
    {
      id: 'E2',
      title: 'Bantuan di Musim Kemarau',
      content:
        'Selama musim kemarau, keluarga Kancil tidak lagi kelaparan karena mendapat bagian timun sisa panen yang masih layak dimakan. Pak Tani juga tidak kehilangan hasil panen utamanya. Saat musim hujan tiba, hutan kembali subur dan Kancil kembali mencari buah-buahan di dalam hutan seperti biasa. Meskipun begitu, bantuan ini belum mengajak Kancil ikut menjaga kebun, sehingga hama masih bisa menyerang tanaman tanpa ada yang mengusirnya.',
      reflectionQuestion:
        'Apa perbedaan antara memberi bantuan sementara dan membangun kerja sama jangka panjang?',
      feedback: {
        tone: 'reflective',
        summary:
          'Berbagi sisa panen membantu mengatasi kelaparan sementara, tetapi belum membangun kerja sama jangka panjang.',
        nextStep:
          'Nanti coba pikirkan solusi dua arah supaya kedua belah pihak sama-sama terbantu dan bertanggung jawab.',
      },
    },
    {
      id: 'E3',
      title: 'Kebun Aman, Hutan Terjaga',
      content:
        'Kerja sama antara Pak Tani dan warga hutan berjalan lancar. Kancil membantu mengawasi kebun dari hama, sementara warga desa ikut membersihkan saluran air menuju hutan agar tidak kering lagi. Hasil panen Pak Tani meningkat dan tidak ada lagi yang mengambil timun secara diam-diam. Karena saling percaya dan mau mendengarkan, masalah kelaparan serta kerusakan kebun dapat diselesaikan bersama dengan cara yang damai dan adil.',
      reflectionQuestion:
        'Bagaimana cara mendengarkan dua pihak yang berselisih agar menghasilkan jalan keluar yang adil?',
      feedback: {
        tone: 'positive',
        summary:
          'Hebat! Mendengarkan kedua sisi menghasilkan solusi adil: kebun aman dari hama dan warga hutan tidak lagi kelaparan.',
        nextStep:
          'Teruskan sikap adil ini saat ada perselisihan: dengarkan kebutuhan semua pihak lalu cari jalan kerja sama.',
      },
    },
  ],
};
