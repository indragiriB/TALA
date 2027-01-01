import type { Case } from '@/types/models';

/**
 * Kasus utama: "Sungai Hitam di Desa Kami".
 *
 * Seluruh tokoh, tempat, dan peristiwa dalam cerita ini fiktif.
 * Data cerita sengaja dipisahkan dari komponen agar bisa diuji sebagai
 * data murni dan dipetakan ke tabel `cases`, `scenes`, dan `choices`
 * saat memakai Supabase (Fase 6).
 *
 * Peta percabangan:
 *   S1  --sebarkan video (dipercaya=false)----------> S2A -> E1 / S3
 *   S1  --diam demi pekerjaan ibu (dipercaya=false)--> S2B -> E2 / S3
 *   S1  --kumpulkan bukti dulu (dipercaya=true)------> S2C -> S3
 *   S3  --tutup pabrik------------------------------> E1
 *   S3  --tunggu tanpa tindakan sementara-----------> E3
 *   S3  --beri tenggat + periksa sumber lain--------> S4 -> E4 / E5 (true) / E6 (false)
 */
export const sungaiHitamCase: Case = {
  id: 'sungai-hitam-di-desa-kami',
  title: 'Sungai Hitam di Desa Kami',
  description:
    'Video viral menuduh pabrik tahu Pak Darto mencemari sungai. Warga terbelah, dan ibumu bekerja di pabrik itu. Apa yang akan kamu lakukan?',
  category: 'Lingkungan',
  coverImage: null,
  status: 'published',
  createdBy: 'sistem',
  createdAt: '2026-12-27T00:00:00.000Z',
  updatedAt: '2026-12-27T00:00:00.000Z',
  startSceneId: 'S1',
  scenes: [
    {
      id: 'S1',
      title: 'Video Viral',
      content:
        'Desa Kaliwangi mendadak ramai. Sebuah video memperlihatkan air Sungai Kaliwangi yang hitam pekat, lalu menyebut pabrik tahu Pak Darto sebagai penyebabnya. Padahal, pabrik tahu itu mempekerjakan dua puluh warga desa, termasuk ibumu, dan belum ada pemeriksaan resmi.',
      speakerName: 'Riko (Teman Sekelas)',
      speakerPrompt:
        'Eh, kamu sudah lihat video sungai hitam yang viral itu? Ramai banget di grup kelas. Menurutmu kita ikut sebarkan sekarang biar cepat ditindak, atau bagaimana?',
      groupMessages: [
        {
          sender: 'Riko',
          text: 'Guys, lihat deh video Sungai Kaliwangi hitam pekat ini! Katanya gara-gara limbah pabrik tahu Pak Darto.',
        },
        {
          sender: 'Maya',
          text: 'Seriusan?! Parah banget kalau benar. Ayo share ke grup warga biar cepat diproses!',
        },
        {
          sender: 'Riko',
          text: 'Tapi bentar, bukannya ibumu kerja di pabrik Pak Darto ya? Menurutmu kita ikut sebarkan sekarang atau gimana?',
        },
      ],
      choices: [
        {
          id: 's1-sebarkan-video',
          text: 'Sebarkan video ke grup lain',
          description: 'Kamu ikut menyebarkan video agar masalah ini cepat ditangani.',
          nextSceneId: 'S2A',
          consequence: 'Video makin luas tersebar dan pabrik menjadi sasaran utama.',
          setFlags: { dipercaya: false },
        },
        {
          id: 's1-diam',
          text: 'Diam demi pekerjaan ibu',
          description:
            'Kamu memilih tidak ikut campur agar pabrik tempat ibumu bekerja tetap aman.',
          nextSceneId: 'S2B',
          consequence: 'Video terus beredar, tetapi kamu tidak ikut bersuara.',
          setFlags: { dipercaya: false },
        },
        {
          id: 's1-kumpulkan-bukti',
          text: 'Kumpulkan bukti dulu',
          description: 'Kamu ingin memeriksa kebenaran video sebelum menentukan sikap.',
          nextSceneId: 'S2C',
          consequence: 'Kamu mulai mencari data dan bertanya kepada orang-orang yang tahu.',
          setFlags: { dipercaya: true },
        },
      ],
    },
    {
      id: 'S2A',
      title: 'Pabrik Disegel',
      content:
        'Petugas datang memeriksa singkat lalu menyegel pabrik tahu Pak Darto setelah video itu menyebar luas. Namun seminggu kemudian, air Sungai Kaliwangi tetap hitam pekat dan ibumu kini terpaksa dirumahkan tanpa penghasilan.',
      speakerName: 'Tetangga Sebelah',
      speakerPrompt:
        'Lihat tuh, pabrik Pak Darto sudah disegel petugas tapi air sungainya masih hitam juga sampai sekarang. Katanya kamu ikut menyebarkan videonya di grup kelas kita. Sekarang langkahmu mau apa?',
      groupMessages: [
        {
          sender: 'Pak RT',
          text: 'Pabrik tahu Pak Darto sudah resmi disegel petugas pagi tadi setelah video itu ramai.',
        },
        {
          sender: 'Tetangga Sebelah',
          text: 'Tapi air sungainya masih hitam juga sampai sekarang. Ibumu juga ikut dirumahkan kan? Katanya kamu ikut menyebarkan videonya, sekarang langkahmu apa?',
        },
      ],
      choices: [
        {
          id: 's2a-desak-tutup',
          text: 'Tetap desak pabrik ditutup',
          description:
            'Menurutmu pabrik tetap harus ditutup meski belum terbukti sebagai satu-satunya pencemar.',
          nextSceneId: 'E1',
          consequence: 'Tekanan warga membuat pabrik berhenti beroperasi.',
        },
        {
          id: 's2a-minta-maaf-cari-bukti',
          text: 'Minta maaf dan cari bukti',
          description:
            'Kamu mengakui video itu belum tentu benar dan mengajak warga mencari penyebab lain.',
          nextSceneId: 'S3',
          consequence: 'Warga mulai terbuka untuk memeriksa sumber pencemar lain.',
        },
      ],
    },
    {
      id: 'S2B',
      title: 'Gatal di Tepi Sungai',
      content:
        'Dua minggu setelah kamu memilih diam, keluhan warga mulai bermunculan di desa. Beberapa orang mengalami kulit gatal setelah mencuci di sungai, dan Dika yang baru berumur tujuh tahun demam setelah bermain di tepi air.',
      speakerName: 'Bu Rini (Tetangga)',
      speakerPrompt:
        'Nak, Dika sakit setelah main di tepi sungai tadi sore. Menurutmu air sungai ini sebenarnya berbahaya untuk warga atau tidak? Aku bingung harus melapor ke siapa sekarang.',
      groupMessages: [
        {
          sender: 'Maya',
          text: 'Eh, warga sekitar sungai pada ngeluh kulitnya gatal habis nyuci di sungai.',
        },
        {
          sender: 'Bu Rini',
          text: 'Iya nih, Dika juga demam dan biduran habis main di tepi sungai. Menurutmu airnya berbahaya tidak? Aku bingung harus lapor ke siapa.',
        },
      ],
      choices: [
        {
          id: 's2b-tetap-diam',
          text: 'Tetap diam',
          description:
            'Kamu tetap tidak bersuara karena takut pabrik ditutup dan ibu kehilangan pekerjaan.',
          nextSceneId: 'E2',
          consequence: 'Tidak ada yang melapor atau memeriksa air sungai.',
        },
        {
          id: 's2b-akhirnya-bersuara',
          text: 'Akhirnya bersuara',
          description: 'Kamu menemui warga dan menceritakan kekhawatiranmu tentang air sungai.',
          nextSceneId: 'S3',
          consequence: 'Warga sepakat mencari tahu penyebab sebenarnya.',
        },
      ],
    },
    {
      id: 'S2C',
      title: 'Dituduh Membela Pabrik',
      content:
        'Kamu memilih mengumpulkan bukti dulu sebelum bersikap, tetapi kabar di grup kelas telanjur simpang siur. Sebagian teman menuduhmu membela pencemar sungai karena kamu tidak ikut menyebarkan video viral itu.',
      speakerName: 'Riko (Teman Sekelas)',
      speakerPrompt:
        'Kok kamu diam aja sih soal video pabrik tahu itu? Banyak teman di grup kelas yang ngira kamu belain pabrik karena ibumu kerja di sana. Kamu mau ngapain sekarang buat jelasinnya?',
      groupMessages: [
        {
          sender: 'Andi',
          text: 'Kok kamu nggak ikut share videonya sih? Jangan-jangan kamu belain pabrik gara-gara ibumu kerja di situ ya?',
        },
        {
          sender: 'Riko',
          text: 'Banyak yang salah paham nih di grup kelas. Kamu mau ngapain sekarang buat jelasin sikapmu?',
        },
      ],
      choices: [
        {
          id: 's2c-temui-pak-darto',
          text: 'Temui Pak Darto',
          description: 'Kamu ingin mendengar penjelasan langsung dari pemilik pabrik.',
          nextSceneId: 'S3',
          consequence: 'Pak Darto bersedia diajak memeriksa kondisi sungai bersama.',
        },
        {
          id: 's2c-jelaskan-ke-warga',
          text: 'Jelaskan ke warga',
          description: 'Kamu mengumpulkan warga dan menjelaskan alasanmu mengumpulkan bukti.',
          nextSceneId: 'S3',
          consequence: 'Sebagian warga mulai memahami sikapmu.',
        },
      ],
    },
    {
      id: 'S3',
      title: 'Hasil Uji Air',
      content:
        'Sampel air sungai yang dikirim bersama warga ke laboratorium sekolah menunjukkan fakta baru: pencemaran Sungai Kaliwangi bukan hanya berasal dari pabrik tahu, tetapi juga dari peternakan ayam dan bengkel motor di hulu.',
      speakerName: 'Guru IPA & Warga',
      speakerPrompt:
        'Hasil uji airnya sudah keluar dan ternyata sumber limbahnya memang lebih dari satu tempat. Warga di desa ini masih terbelah pendapatnya. Menurutmu, tindakan yang paling adil sekarang apa?',
      groupMessages: [
        {
          sender: 'Bu Dina (Guru IPA)',
          text: 'Hasil uji lab sampel air sudah keluar: selain pabrik tahu, ada limbah dari peternakan ayam dan bengkel motor di hulu.',
        },
        {
          sender: 'Pak RT',
          text: 'Warga terbelah nih—ada yang minta pabrik tetap ditutup, ada yang mau nunggu semua diperiksa. Menurutmu tindakan paling adil sekarang apa?',
        },
      ],
      choices: [
        {
          id: 's3-tutup-pabrik',
          text: 'Tutup pabrik',
          description:
            'Kamu ingin pabrik ditutup sekarang juga, meskipun sumber limbah lain belum ditangani.',
          nextSceneId: 'E1',
          consequence:
            'Pabrik berhenti beroperasi, sementara sumber limbah lain belum terselesaikan.',
        },
        {
          id: 's3-tunggu-pemeriksaan',
          text: 'Tunggu semua sumber diperiksa tanpa tindakan sementara',
          description: 'Kamu ingin menunggu laporan lengkap sebelum ada tindakan apa pun.',
          nextSceneId: 'E3',
          consequence: 'Pemeriksaan semua sumber berjalan lambat tanpa tindakan sementara.',
        },
        {
          id: 's3-tenggat-dan-periksa',
          text: 'Beri tenggat pengolahan limbah dan periksa sumber lain',
          description:
            'Pabrik diberi batas waktu memperbaiki limbahnya sambil sumber lain ikut diperiksa.',
          nextSceneId: 'S4',
          consequence: 'Semua sepakat memberi tenggat, tetapi biaya pengolahan limbah belum jelas.',
        },
      ],
    },
    {
      id: 'S4',
      title: 'Siapa yang Menanggung Biaya?',
      content:
        'Pak Darto bersedia memperbaiki instalasi pengolahan limbah pabriknya sesuai tenggat waktu, tetapi biayanya sangat besar bagi usaha kecil. Jika harus ditanggung sendiri, ia mungkin terpaksa mengurangi jumlah pekerja di pabrik.',
      speakerName: 'Pak Darto (Pemilik Pabrik)',
      speakerPrompt:
        'Saya siap perbaiki pengolahan limbahnya sesuai batas waktu yang disepakati bersama, tapi dananya berat kalau ditanggung sendiri—bisa-bisa saya harus kurangi karyawan termasuk warga desa sini. Menurutmu jalan keluarnya paling tepat bagaimana?',
      groupMessages: [
        {
          sender: 'Pak Darto',
          text: 'Saya siap perbaiki pengolahan limbahnya sesuai tenggat, tapi biayanya berat kalau ditanggung sendiri—bisa-bisa saya harus kurangi karyawan.',
        },
        {
          sender: 'Bu Dina (Guru IPA)',
          text: 'Kalau menurutmu, siapa yang sebaiknya menanggung biaya pengolahan limbah ini agar adil bagi semua?',
        },
      ],
      choices: [
        {
          id: 's4-pemilik-menanggung',
          text: 'Pemilik pabrik menanggung sendiri',
          description: 'Pabrik menanggung seluruh biaya pengolahan limbah tanpa bantuan desa.',
          nextSceneId: 'E4',
          consequence: 'Pak Darto harus mencari cara menutup biaya pengolahan limbah.',
        },
        {
          id: 's4-bantuan-cicilan-dipercaya',
          text: 'Bantuan desa dan cicilan pabrik',
          description:
            'Pemerintah desa membantu sebagian biaya, sisanya dicicil pabrik secara bertahap.',
          nextSceneId: 'E5',
          consequence: 'Semua pihak menandatangani kesepakatan pembiayaan bersama.',
          conditions: [{ flag: 'dipercaya', equals: true }],
        },
        {
          id: 's4-bantuan-cicilan-tidak-dipercaya',
          text: 'Bantuan desa dan cicilan pabrik',
          description:
            'Pemerintah desa membantu sebagian biaya, sisanya dicicil pabrik secara bertahap.',
          nextSceneId: 'E6',
          consequence: 'Semua pihak menandatangani kesepakatan pembiayaan bersama.',
          conditions: [{ flag: 'dipercaya', equals: false }],
        },
      ],
    },
  ],
  endings: [
    {
      id: 'E1',
      title: 'Pabrik Tutup',
      content:
        'Pabrik tahu Pak Darto berhenti beroperasi. Aroma khas dan suara mesin yang biasa terdengar setiap pagi kini hilang. Dua puluh pekerja, termasuk ibumu, harus mencari penghasilan lain. Beberapa minggu kemudian, air Sungai Kaliwangi memang mulai membaik di dekat pabrik. Namun saluran dari peternakan dan bengkel di hulu masih membawa limbah, dan tidak ada yang menanganinya. Warga yang dulu bersorak kini saling mencari kesalahan. Kamu berdiri di jembatan, memandangi air yang belum sepenuhnya jernih, dan mulai memikirkan apa yang sebenarnya telah terjadi.',
      reflectionQuestion:
        'Apa yang akan terjadi jika keputusan besar diambil hanya berdasarkan satu video yang belum terbukti?',
      feedback: {
        tone: 'caution',
        summary:
          'Menghukum satu pihak sebelum ada uji data membuat pekerja kehilangan nafkah, sementara pencemar lain di hulu masih luput.',
        nextStep:
          'Nanti sebelum ikut menyebarkan tuduhan viral, kamu harus memeriksa data resmi dan melihat seluruh sumber masalahnya terlebih dahulu.',
      },
    },
    {
      id: 'E2',
      title: 'Sungai Mati',
      content:
        'Kamu tetap diam, dan tidak ada yang bertindak. Keluhan gatal semakin banyak, terutama pada anak-anak yang tinggal dekat sungai. Ikan-ikan di Sungai Kaliwangi mulai ditemukan mengambang, dan airnya mengeluarkan bau yang makin menyengat. Bu Rini membawa Dika berobat ke puskesmas, sementara warga mulai saling menuduh. Pabrik tahu tetap beroperasi seperti biasa, tetapi sumber limbah lain juga terus mengalir. Konflik pecah di pertemuan desa. Kamu duduk di sudut ruangan, menyadari bahwa diam ternyata bukan berarti aman.',
      reflectionQuestion: 'Sampai kapan diam masih bisa disebut pilihan yang aman?',
      feedback: {
        tone: 'caution',
        summary:
          'Memilih diam demi menghindari konflik membuat pencemaran terus memburuk dan merugikan kesehatan warga.',
        nextStep:
          'Nanti kamu tidak boleh pasif saat melihat masalah bersama: suarakan pencarian bukti yang adil agar warga tidak dirugikan.',
      },
    },
    {
      id: 'E3',
      title: 'Janji Tanpa Akhir',
      content:
        'Pemeriksaan semua sumber limbah berjalan sangat lambat. Setiap minggu ada saja alasan untuk menunda: surat izin belum keluar, petugas belum turun, atau anggaran belum tersedia. Sementara itu, tidak ada tindakan sementara yang diambil. Warga yang tinggal di dekat sungai tetap mengeluh gatal-gatal, dan Dika harus kembali berobat. Pabrik tahu masih beroperasi, peternakan dan bengkel di hulu juga begitu. Kamu menunggu hasil yang tak kunjung datang. Janji untuk memeriksa semuanya dengan adil perlahan berubah menjadi alasan untuk tidak melakukan apa-apa.',
      reflectionQuestion:
        'Kapan menunggu kepastian berubah menjadi membiarkan masalah terus berlanjut?',
      feedback: {
        tone: 'reflective',
        summary:
          'Menunggu pemeriksaan selesai tanpa tenggat waktu membuat masalah sungai tidak kunjung bergerak.',
        nextStep:
          'Nanti saat mengusulkan pemeriksaan, kamu harus sertakan batas waktu yang jelas dan langkah pengamanan sementara.',
      },
    },
    {
      id: 'E4',
      title: 'Sungai Jernih, Dapur Sepi',
      content:
        'Pak Darto menanggung seluruh biaya pengolahan limbah. Ia memasang instalasi sederhana dan air buangan pabriknya perlahan membaik. Namun biaya sebesar itu harus ditutup dengan cara lain. Sebagian pekerja diberhentikan, dan jam kerja yang lain dikurangi. Ibu kini hanya bekerja tiga hari dalam seminggu. Sungai Kaliwangi memang mulai terlihat lebih jernih di sekitar pabrik, meski sumber limbah di hulu masih perlu ditangani. Dapur-dapur warga yang bergantung pada pabrik kini lebih sepi. Kamu melihat air yang membaik dan meja makan yang berubah.',
      reflectionQuestion:
        'Siapa yang seharusnya ikut menanggung biaya ketika lingkungan membaik tetapi penghasilan warga berkurang?',
      feedback: {
        tone: 'reflective',
        summary:
          'Lingkungan sekitar pabrik membaik, tetapi beban biaya sepihak berdampak pada berkurangnya jam kerja warga.',
        nextStep:
          'Nanti kamu perlu mempertimbangkan solusi kolaborasi agar pemulihan lingkungan tetap adil bagi penghidupan warga sekitar.',
      },
    },
    {
      id: 'E5',
      title: 'Pulih Bersama',
      content:
        'Desa dan pabrik menyepakati pembiayaan bersama. Dana desa membantu sebagian biaya instalasi, sisanya dicicil Pak Darto setiap bulan. Karena sejak awal kamu mengumpulkan bukti dan melibatkan banyak pihak, warga percaya pada proses ini. Mereka ikut membentuk kelompok pengawas air yang memeriksa sungai setiap minggu dan mencatat hasilnya secara terbuka. Peternakan serta bengkel di hulu juga diminta mengolah limbahnya. Setahun kemudian, Sungai Kaliwangi mulai pulih bertahap, dan pabrik tetap mempekerjakan ibu. Kamu melihat perubahan itu berawal dari bukti yang dipercaya bersama.',
      reflectionQuestion:
        'Bagaimana kepercayaan warga bisa membuat pemulihan lingkungan bertahan lebih lama?',
      feedback: {
        tone: 'positive',
        summary:
          'Luar biasa! Mengumpulkan bukti sejak awal membangun kepercayaan warga sehingga sungai pulih dan pekerja tetap aman.',
        nextStep:
          'Teruskan kebiasaan ini: kumpulkan fakta sebelum menuduh dan ajak semua pihak bekerja sama mencari jalan keluar.',
      },
    },
    {
      id: 'E6',
      title: 'Damai yang Rapuh',
      content:
        'Desa dan pabrik akhirnya menandatangani kesepakatan pembiayaan bersama. Dana desa membantu sebagian biaya, sisanya dicicil Pak Darto. Sungai Kaliwangi perlahan membaik, dan ibu tetap bekerja di pabrik. Namun ingatan warga masih panjang. Sebagian orang menganggapmu sebagai pembela pabrik, sementara yang lain mencurigai kesepakatan itu hanya menguntungkan pemilik usaha. Pengawas air bentukan warga sulit mendapat sukarelawan. Setiap pertemuan desa terasa dingin. Pemulihan sungai berjalan, tetapi kepercayaan di antara warga belum benar-benar pulih.',
      reflectionQuestion:
        'Apa yang membuat sebuah kesepakatan bertahan, bukan hanya di atas kertas tetapi juga di antara warga?',
      feedback: {
        tone: 'reflective',
        summary:
          'Kesepakatan berhasil dibuat, tetapi rasa saling curiga masih tersisa karena di awal sempat terburu-buru.',
        nextStep:
          'Nanti sejak awal kamu harus menjaga sikap adil dan terbuka pada bukti supaya kepercayaan warga tidak retak.',
      },
    },
  ],
};
