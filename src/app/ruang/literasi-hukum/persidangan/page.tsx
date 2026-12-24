'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Gavel,
  ScrollText,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Trophy,
  Hand,
  Scale,
  UserCheck,
  Briefcase,
} from 'lucide-react';
import CourtroomStage, { CourtPhase, CourtSpeaker } from '@/components/CourtroomStage';
import SoundToggleButton from '@/components/SoundToggleButton';
import { playSfx } from '@/lib/soundEngine';
import { completeRoomActivity } from '@/lib/storage';

type CourtRole = 'hakim' | 'jaksa' | 'terdakwa';

interface GavelStep {
  id: string;
  stageLabel: string;
  courtPhase: CourtPhase;
  speaker: CourtSpeaker;
  sceneDialogue: string;
  situation: string;
  interaction: 'gavel';
  expectedTaps: number; // 1, 2, 3, atau 4 (untuk beruntun >= 4)
  isContinuous?: boolean;
  prompt: string;
  successText: string;
  failHint: string;
}

interface ChoiceStep {
  id: string;
  stageLabel: string;
  courtPhase: CourtPhase;
  speaker: CourtSpeaker;
  sceneDialogue: string;
  situation: string;
  interaction: 'choice';
  prompt: string;
  options: string[];
  correctIndex: number;
  successText: string;
  failHint: string;
}

type ProcedureStep = GavelStep | ChoiceStep;

interface TrialCase {
  id: string;
  shortTitle: string;
  title: string;
  category: string;
  summary: string;
  roles: Record<CourtRole, ProcedureStep[]>;
}

const ROLE_META: { id: CourtRole; label: string; subtitle: string; icon: React.ReactNode }[] = [
  {
    id: 'hakim',
    label: 'Hakim',
    subtitle: 'Pimpin sidang & ketukan palu',
    icon: <Gavel className="w-4 h-4 shrink-0" />,
  },
  {
    id: 'jaksa',
    label: 'Jaksa (JPU)',
    subtitle: 'Dakwaan, interupsi & tuntutan',
    icon: <Briefcase className="w-4 h-4 shrink-0" />,
  },
  {
    id: 'terdakwa',
    label: 'Terdakwa',
    subtitle: 'Identitas, interupsi & pembelaan',
    icon: <UserCheck className="w-4 h-4 shrink-0" />,
  },
];

const TRIAL_CASES: TrialCase[] = [
  {
    id: 'sidang-pencurian',
    shortTitle: 'Kasus 1',
    title: 'Kasus 1: Pencurian Sepeda di Sekolah',
    category: 'Sidang Pidana • Pencurian',
    summary:
      'Terdakwa Raka didakwa mengambil sepeda milik Dimas di parkiran sekolah tanpa izin dengan niat menjualnya. Bukti CCTV dan chat penawaran telah dihadirkan.',
    roles: {
      hakim: [
        {
          id: 'k1-h1',
          stageLabel: '1. Pembukaan',
          courtPhase: 'evidence',
          speaker: 'judge',
          sceneDialogue:
            'Majelis Hakim memasuki ruang sidang, hadirin berdiri. Saatnya membuka persidangan perkara pencurian sepeda secara resmi dan terbuka untuk umum.',
          situation:
            'Semua pihak (Jaksa, Terdakwa, Penasihat Hukum) telah hadir lengkap di ruang sidang.',
          interaction: 'gavel',
          expectedTaps: 3,
          prompt:
            'Sebagai Ketua Majelis Hakim, berapa kali palu harus diketok untuk MEMBUKA sidang secara resmi?',
          successText:
            'Tepat! 3 ketukan (Tok! Tok! Tok!) menandai dibukanya persidangan secara resmi dan terbuka untuk umum.',
          failHint:
            'Ingat aturan ketukan palu: 3 ketukan untuk membuka/menutup sidang, 2 ketukan untuk skors, dan 1 ketukan untuk mengesahkan agenda.',
        },
        {
          id: 'k1-h2',
          stageLabel: '2. Dakwaan',
          courtPhase: 'dialogue',
          speaker: 'left',
          sceneDialogue:
            'Jaksa Penuntut Umum telah selesai membacakan surat dakwaan pencurian sepeda terhadap Terdakwa Raka.',
          situation:
            'Agenda pembacaan dakwaan selesai dan Terdakwa menyatakan mengerti isi dakwaan tersebut.',
          interaction: 'gavel',
          expectedTaps: 1,
          prompt:
            'Ketok palu hakim untuk MENGESAHKAN selesainya agenda dakwaan dan lanjut ke pemeriksaan bukti!',
          successText:
            'Benar! 1 ketukan (Tok!) digunakan untuk mengesahkan satu agenda sidang atau menerima kesepakatan sementara.',
          failHint:
            'Untuk mengesahkan selesainya satu agenda sidang (bukan buka/tutup dan bukan skors), cukup 1 ketukan palu.',
        },
        {
          id: 'k1-h3',
          stageLabel: '3. Interupsi',
          courtPhase: 'dialogue',
          speaker: 'right',
          sceneDialogue:
            'Penasihat Hukum Terdakwa mengangkat tangan: "Interupsi, Yang Mulia! Jaksa mengajukan pertanyaan yang menyudutkan saksi di luar fakta CCTV."',
          situation:
            'Pengunjung sidang mulai ribut bersahutan menanggapi perdebatan Jaksa dan Penasihat Hukum.',
          interaction: 'choice',
          prompt: 'Bagaimana sikap Hakim yang tepat sesuai tata tertib persidangan?',
          options: [
            'Membiarkan Jaksa dan Penasihat Hukum berdebat keras sampai selesai sendiri',
            'Menertibkan ruang sidang, mempersilakan alasan interupsi secara bergantian, lalu memutus diterima/ditolaknya interupsi',
            'Langsung mengusir Terdakwa keluar dari ruang sidang tanpa mendengar alasan',
            'Menutup sidang selamanya tanpa melanjutkan pemeriksaan saksi',
          ],
          correctIndex: 1,
          successText:
            'Tepat! Hakim wajib menjaga ketertiban ruang sidang secara netral, mendengar alasan interupsi secara tertib, lalu memutuskan diterima atau ditolak.',
          failHint:
            'Hakim bersifat netral dan memimpin jalannya sidang agar semua pihak berbicara bergantian atas izin Majelis.',
        },
        {
          id: 'k1-h4',
          stageLabel: '4. Skors',
          courtPhase: 'dialogue',
          speaker: 'judge',
          sceneDialogue:
            'Setelah mendengar Tuntutan Jaksa dan Pembelaan (Pledoi) Terdakwa, Majelis Hakim perlu bermusyawarah selama 15 menit sebelum membacakan vonis.',
          situation:
            'Persidangan akan ditunda sementara (skors) agar Majelis Hakim berdiskusi di ruang musyawarah.',
          interaction: 'gavel',
          expectedTaps: 2,
          prompt:
            'Berapa kali palu diketok untuk MENSKORS (menunda sementara) persidangan?',
          successText:
            'Benar! 2 ketukan (Tok! Tok!) dipakai untuk menskors sidang sementara maupun mencabut skors saat sidang dilanjutkan.',
          failHint:
            'Untuk menskors / menunda sementara sidang, aturan persidangan menetapkan 2 ketukan palu.',
        },
        {
          id: 'k1-h5',
          stageLabel: '5. Putusan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Skors dicabut. Berdasarkan bukti CCTV, chat penjualan, dan pengakuan Terdakwa, Majelis Hakim menyatakan Terdakwa terbukti melakukan pencurian.',
          situation:
            'Hakim telah selesai membacakan amar putusan (vonis) yang adil dan proporsional sesuai KUHP.',
          interaction: 'gavel',
          expectedTaps: 1,
          prompt:
            'Ketok palu untuk MENGESAHKAN amar putusan (vonis) yang baru dibacakan sebelum memberi hak banding!',
          successText:
            'Sah! 1 ketukan mengesahkan putusan yang dibacakan, lalu Hakim menanyakan apakah Terdakwa dan Jaksa menerima putusan atau mengajukan banding.',
          failHint:
            'Pengesahan satu keputusan/amar putusan sebelum sidang ditutup memakai 1 ketukan palu.',
        },
        {
          id: 'k1-h6',
          stageLabel: '6. Penutupan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Hakim: "Seluruh rangkaian pemeriksaan dan pembacaan putusan perkara pencurian sepeda telah selesai. Dengan ini sidang dinyatakan DITUTUP."',
          situation:
            'Saatnya menutup persidangan secara resmi sebelum Majelis Hakim meninggalkan ruang sidang.',
          interaction: 'gavel',
          expectedTaps: 3,
          prompt:
            'Berapa kali palu harus diketok untuk MENUTUP sidang secara resmi?',
          successText:
            'Sempurna! 3 ketukan (Tok! Tok! Tok!) menandai berakhirnya seluruh rangkaian persidangan secara resmi.',
          failHint:
            'Sama seperti saat membuka sidang, menutup sidang secara resmi memakai 3 ketukan palu.',
        },
      ],
      jaksa: [
        {
          id: 'k1-j1',
          stageLabel: '1. Pembukaan',
          courtPhase: 'evidence',
          speaker: 'judge',
          sceneDialogue:
            'Hakim: "Sidang dibuka dan terbuka untuk umum. Saudara Jaksa Penuntut Umum, apakah sudah siap dengan surat dakwaan dan menghadirkan Terdakwa?"',
          situation:
            'Hakim menanyakan kesiapan Jaksa di awal persidangan perkara pencurian sepeda.',
          interaction: 'choice',
          prompt: 'Bagaimana jawaban Jaksa yang sesuai tata krama persidangan?',
          options: [
            '"Siap, Yang Mulia! Surat dakwaan telah kami siapkan dan Terdakwa sudah hadir di ruang sidang."',
            '"Terserah Hakim saja, saya langsung bacakan tuntutan penjara sekarang."',
            '"Saya belum bawa berkas, nanti saja dibacakan lewat pesan singkat."',
            'Langsung berdiri dan memarahi Terdakwa tanpa menunggu izin Hakim',
          ],
          correctIndex: 0,
          successText:
            'Tepat! Jaksa menjawab dengan sapaan resmi "Yang Mulia" dan memastikan kelengkapan berkas dakwaan.',
          failHint:
            'Di ruang sidang, Jaksa selalu berbicara sopan dengan sapaan "Yang Mulia" dan mengikuti urutan agenda Hakim.',
        },
        {
          id: 'k1-j2',
          stageLabel: '2. Dakwaan',
          courtPhase: 'dialogue',
          speaker: 'left',
          sceneDialogue:
            'Hakim mempersilakan Jaksa membacakan surat dakwaan berdasarkan kronologi pencurian sepeda di sekolah.',
          situation:
            'Pilih rumusan pokok dakwaan yang akurat dan berbasis fakta kasus.',
          interaction: 'choice',
          prompt: 'Pokok dakwaan manakah yang paling tepat untuk kasus ini?',
          options: [
            'Mendakwa Terdakwa melakukan wanprestasi kontrak jual beli rumah',
            'Mendakwa Terdakwa mengambil sepeda milik Dimas di parkiran sekolah tanpa izin dengan niat dimiliki secara melawan hukum',
            'Mendakwa Terdakwa melanggar jadwal piket kebersihan kelas',
            'Mendakwa Terdakwa tanpa menyebutkan waktu, tempat, dan bukti perbuatan',
          ],
          correctIndex: 1,
          successText:
            'Akurat! Surat dakwaan harus memuat identitas, waktu/tempat kejadian, serta unsur tindak pidana pencurian secara jelas.',
          failHint:
            'Dakwaan harus sesuai fakta kasus: mengambil barang milik orang lain tanpa izin dengan maksud dimiliki secara melawan hukum.',
        },
        {
          id: 'k1-j3',
          stageLabel: '3. Interupsi',
          courtPhase: 'dialogue',
          speaker: 'right',
          sceneDialogue:
            'Pihak Terdakwa tiba-tiba menyebutkan bahwa CCTV parkiran sekolah tidak pernah ada, padahal barang bukti rekaman CCTV sudah disahkan di meja Hakim.',
          situation:
            'Kamu sebagai Jaksa ingin meluruskan pernyataan tersebut saat persidangan berlangsung.',
          interaction: 'choice',
          prompt: 'Bagaimana tata cara menyampaikan interupsi yang benar?',
          options: [
            'Berteriak memotong pembicaraan: "Bohong! Kamu jelas-jelas terekam kamera!"',
            'Mengangkat tangan, berkata "Interupsi, Yang Mulia!", lalu menunggu izin Hakim sebelum menunjukkan bukti CCTV',
            'Maju ke kursi Terdakwa dan mengambil mikrofonnya secara paksa',
            'Diam saja sampai sidang selesai tanpa pernah menyampaikan keberatan',
          ],
          correctIndex: 1,
          successText:
            'Benar! Tata cara interupsi yang sah adalah mengangkat tangan, mengucapkan "Interupsi, Yang Mulia!", dan baru berbicara setelah diberi izin Hakim.',
          failHint:
            'Interupsi tidak boleh memotong secara kasar; wajib meminta izin kepada Majelis Hakim terlebih dahulu.',
        },
        {
          id: 'k1-j4',
          stageLabel: '4. Tuntutan',
          courtPhase: 'verdict',
          speaker: 'left',
          sceneDialogue:
            'Tahap pembuktian selesai. Hakim mempersilakan Jaksa membacakan Surat Tuntutan (Requisitoir) berdasarkan kasus pencurian sepeda.',
          situation:
            'Bukti CCTV dan chat sah, tetapi Terdakwa mengakui perbuatannya dan belum pernah dihukum sebelumnya.',
          interaction: 'choice',
          prompt: 'Tuntutan (Requisitoir) manakah yang paling proporsional dan berbasis hukum?',
          options: [
            'Menuntut hukuman maksimal seumur hidup tanpa mempertimbangkan fakta apa pun',
            'Menyatakan Terdakwa terbukti bersalah melakukan pencurian dan menuntut sanksi pidana proporsional disertai pengembalian sepeda kepada korban',
            'Menuntut denda atas pelanggaran lalu lintas di jalan tol',
            'Meminta Hakim langsung membebaskan Terdakwa meski seluruh bukti pencurian sah',
          ],
          correctIndex: 1,
          successText:
            'Tepat! Tuntutan Jaksa harus berdasar pasal KUHP yang terbukti, mempertimbangkan hal meringankan/memberatkan, dan memulihkan hak korban.',
          failHint:
            'Tuntutan harus sesuai pasal pencurian yang terbukti dan tetap proporsional terhadap tingkat kesalahan.',
        },
        {
          id: 'k1-j5',
          stageLabel: '5. Putusan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Hakim telah membacakan vonis dan mengetok palu 1 kali, lalu bertanya: "Saudara Jaksa, bagaimana sikap Saudara terhadap putusan ini?"',
          situation:
            'Putusan Hakim sesuai dengan rasa keadilan dan dakwaan yang dibuktikan di persidangan.',
          interaction: 'choice',
          prompt: 'Bagaimana tanggapan resmi Jaksa terhadap putusan Hakim?',
          options: [
            '"Kami menerima putusan Majelis Hakim, Yang Mulia" (atau menyatakan pikir-pikir dalam tenggat waktu hukum)',
            '"Saya tidak peduli, saya keluar ruang sidang sekarang juga"',
            '"Hakim tidak berhak memutus perkara ini"',
            'Mengambil palu Hakim dan mengetoknya sendiri',
          ],
          correctIndex: 0,
          successText:
            'Benar! Sesuai KUHAP, setelah vonis dibacakan, Jaksa dapat menyatakan menerima, pikir-pikir (7 hari), atau mengajukan banding.',
          failHint:
            'Sikap resmi Jaksa atas putusan hakim adalah menyatakan menerima, pikir-pikir, atau banding secara santun.',
        },
        {
          id: 'k1-j6',
          stageLabel: '6. Penutupan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Hakim mengetok palu 3 kali menutup sidang secara resmi. Panitera mempersilakan hadirin berdiri.',
          situation:
            'Majelis Hakim bersiap meninggalkan ruang sidang.',
          interaction: 'choice',
          prompt: 'Apa etika penutupan sidang yang wajib dilakukan Jaksa?',
          options: [
            'Tetap duduk santai sambil bermain ponsel',
            'Berdiri memberi hormat saat Majelis Hakim meninggalkan ruang sidang dan merapikan berkas perkara',
            'Berdebat kembali dengan Terdakwa di depan pintu',
            'Meninggalkan berkas barang bukti berserakan di meja sidang',
          ],
          correctIndex: 1,
          successText:
            'Sempurna! Berdiri menghormati Majelis Hakim saat membuka dan menutup sidang adalah bagian dari tata tertib pengadilan.',
          failHint:
            'Saat Majelis Hakim masuk atau keluar ruang sidang, seluruh pihak wajib berdiri sebagai bentuk penghormatan.',
        },
      ],
      terdakwa: [
        {
          id: 'k1-t1',
          stageLabel: '1. Pembukaan',
          courtPhase: 'evidence',
          speaker: 'judge',
          sceneDialogue:
            'Hakim mengetok palu 3 kali membuka sidang, lalu memeriksa identitas: "Saudara Terdakwa, sebutkan nama lengkap, usia, dan apakah Saudara dalam keadaan sehat hari ini?"',
          situation:
            'Tahap pemeriksaan identitas di awal persidangan.',
          interaction: 'choice',
          prompt: 'Bagaimana cara Terdakwa menjawab pemeriksaan identitas oleh Hakim?',
          options: [
            '"Nama saya Raka, usia 17 tahun, saya dalam keadaan sehat dan siap mengikuti persidangan, Yang Mulia."',
            '"Kenapa Hakim mau tahu nama saya? Baca saja sendiri di berkas!"',
            'Diam membelakangi Majelis Hakim tanpa menjawab',
            '"Saya langsung mengaku salah saja biar cepat pulang sekarang."',
          ],
          correctIndex: 0,
          successText:
            'Benar! Terdakwa wajib menjawab pemeriksaan identitas dengan jujur, jelas, dan sopan menggunakan sapaan "Yang Mulia".',
          failHint:
            'Pemeriksaan identitas bertujuan memastikan orang yang dihadirkan di sidang benar dan dalam kondisi sehat mengikuti sidang.',
        },
        {
          id: 'k1-t2',
          stageLabel: '2. Dakwaan',
          courtPhase: 'dialogue',
          speaker: 'judge',
          sceneDialogue:
            'Setelah Jaksa membacakan dakwaan pencurian sepeda, Hakim bertanya: "Apakah Saudara Terdakwa mengerti isi dakwaan tersebut dan apakah akan mengajukan keberatan (eksepsi)?"',
          situation:
            'Terdakwa memahami dakwaan dan ingin sidang berlanjut ke pembuktian secara jujur.',
          interaction: 'choice',
          prompt: 'Jawaban manakah yang paling tepat sesuai prosedur?',
          options: [
            '"Saya mengerti isi dakwaan, Yang Mulia. Saya tidak mengajukan eksepsi dan siap mengikuti pemeriksaan bukti."',
            '"Saya menolak semua hukum yang berlaku di Indonesia!"',
            '"Saya minta Jaksa yang dihukum menggantikan saya."',
            'Memotong ucapan Hakim sebelum pertanyaan selesai',
          ],
          correctIndex: 0,
          successText:
            'Tepat! Terdakwa memiliki hak untuk menyatakan mengerti dakwaan serta memilih mengajukan eksepsi atau langsung masuk ke tahap pembuktian.',
          failHint:
            'Jawab dengan jelas apakah kamu mengerti dakwaan dan apakah akan mengajukan keberatan (eksepsi) atau tidak.',
        },
        {
          id: 'k1-t3',
          stageLabel: '3. Interupsi',
          courtPhase: 'dialogue',
          speaker: 'left',
          sceneDialogue:
            'Saat pemeriksaan, Jaksa keliru menyebut bahwa Terdakwa juga merusak pagar sekolah, padahal dalam fakta CCTV tidak ada perusakan pagar.',
          situation:
            'Terdakwa (bersama Penasihat Hukum) ingin meluruskan fakta yang keliru tersebut.',
          interaction: 'choice',
          prompt: 'Bagaimana tata cara mengajukan interupsi yang benar?',
          options: [
            'Berteriak dari kursi: "Jaksa mengada-ada! Tidak ada pagar yang rusak!"',
            'Mengangkat tangan dan berkata: "Interupsi, Yang Mulia! Mohon izin meluruskan fakta bahwa tidak ada perusakan pagar."',
            'Berdiri dan meninggalkan ruang sidang karena kesal',
            'Menggebrak meja agar semua orang diam',
          ],
          correctIndex: 1,
          successText:
            'Benar! Terdakwa berhak meluruskan fakta dengan cara mengajukan "Interupsi, Yang Mulia!" secara santun dan menunggu izin Hakim.',
          failHint:
            'Mengajukan interupsi wajib dengan mengangkat tangan, sopan, dan menunggu izin dari Majelis Hakim.',
        },
        {
          id: 'k1-t4',
          stageLabel: '4. Pembelaan',
          courtPhase: 'verdict',
          speaker: 'right',
          sceneDialogue:
            'Jaksa telah membacakan tuntutan pidana pencurian. Kini Hakim memberi kesempatan kepada Terdakwa untuk menyampaikan Pembelaan (Pledoi).',
          situation:
            'Bukti memang menunjukkan kamu mengambil sepeda tersebut, tetapi kamu sangat menyesal, belum pernah melanggar hukum, dan sudah mengembalikan sepeda kepada korban.',
          interaction: 'choice',
          prompt: 'Pembelaan (Pledoi) manakah yang paling bijak dan sesuai tata cara persidangan?',
          options: [
            '"Saya mengakui kesalahan, sangat menyesal, telah mengembalikan sepeda korban, dan memohon keringanan hukuman kepada Yang Mulia."',
            '"Itu salah korban sendiri kenapa parkir sepeda di sekolah!"',
            '"Saya tidak mau membela diri, silakan Hakim menebak sendiri."',
            'Menuduh balik saksi tanpa bukti apa pun',
          ],
          correctIndex: 0,
          successText:
            'Tepat! Dalam pledoi, mengakui kesalahan dengan jujur, menyesal, dan memulihkan kerugian korban menjadi hal yang meringankan pertimbangan Hakim.',
          failHint:
            'Pledoi yang baik disampaikan sopan, berdasar fakta, dan menyampaikan alasan objektif yang dapat meringankan.',
        },
        {
          id: 'k1-t5',
          stageLabel: '5. Putusan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Hakim mengetok palu mengesahkan putusan dan bertanya: "Saudara Terdakwa, apakah Saudara menerima putusan ini, pikir-pikir, atau mengajukan banding?"',
          situation:
            'Kamu ingin berdiskusi dulu dengan keluarga dan Penasihat Hukum sebelum memutuskan menerima atau banding.',
          interaction: 'choice',
          prompt: 'Pilihan sikap resmi apa yang dijamin undang-undang untuk kondisi tersebut?',
          options: [
            '"Mohon izin, Yang Mulia, saya menyatakan pikir-pikir terlebih dahulu."',
            '"Saya tidak mau mendengar putusan apa pun."',
            '"Putusan ini batal karena saya tidak suka."',
            'Langsung berlari keluar ruang sidang',
          ],
          correctIndex: 0,
          successText:
            'Benar! Terdakwa berhak menyatakan "pikir-pikir" (diberi waktu 7 hari) untuk berdiskusi sebelum memutuskan menerima putusan atau mengajukan banding.',
          failHint:
            'KUHAP memberi 3 pilihan resmi setelah vonis: menerima, pikir-pikir, atau mengajukan upaya hukum banding.',
        },
        {
          id: 'k1-t6',
          stageLabel: '6. Penutupan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Hakim mengetok palu 3 kali menandai persidangan resmi ditutup.',
          situation:
            'Sidang selesai dan Majelis Hakim hendak meninggalkan ruangan.',
          interaction: 'choice',
          prompt: 'Bagaimana sikap Terdakwa saat sidang ditutup?',
          options: [
            'Berdiri memberi hormat saat Majelis Hakim meninggalkan ruang sidang dan mengikuti arahan petugas dengan tertib',
            'Tetap duduk dan mengobrol keras dengan pengunjung',
            'Memukul meja terdakwa sebagai tanda protes',
            'Meminta penonton bersorak di ruang sidang',
          ],
          correctIndex: 0,
          successText:
            'Sempurna! Menjaga ketertiban dan berdiri menghormati Majelis Hakim saat penutupan menunjukkan kepatuhan pada tata tertib persidangan.',
          failHint:
            'Semua pihak di ruang sidang wajib berdiri menghormati Majelis Hakim ketika sidang resmi ditutup.',
        },
      ],
    },
  },

  // =========================================================
  // KASUS 2: PENIPUAN JUAL BELI PONSEL DARING
  // =========================================================
  {
    id: 'sidang-penipuan',
    shortTitle: 'Kasus 2',
    title: 'Kasus 2: Penipuan Jual Beli Ponsel Daring',
    category: 'Sidang Pidana • Penipuan',
    summary:
      'Terdakwa membuat akun toko fiktif dengan foto ponsel murah palsu agar korban mentransfer uang Rp3.000.000, lalu memblokir akun korban tanpa mengirim barang.',
    roles: {
      hakim: [
        {
          id: 'k2-h1',
          stageLabel: '1. Pembukaan',
          courtPhase: 'evidence',
          speaker: 'judge',
          sceneDialogue:
            'Persidangan perkara dugaan penipuan jual beli daring siap dimulai. Seluruh pihak sudah berada di tempat masing-masing.',
          situation: 'Ketua Majelis Hakim akan membuka persidangan secara resmi.',
          interaction: 'gavel',
          expectedTaps: 3,
          prompt: 'Ketok palu dengan jumlah yang tepat untuk MEMBUKA sidang!',
          successText: 'Tepat! 3 ketukan (Tok! Tok! Tok!) menandai dibukanya sidang secara resmi.',
          failHint: 'Membuka sidang secara resmi selalu menggunakan 3 ketukan palu.',
        },
        {
          id: 'k2-h2',
          stageLabel: '2. Dakwaan',
          courtPhase: 'dialogue',
          speaker: 'left',
          sceneDialogue:
            'Jaksa telah membacakan dakwaan tindak pidana penipuan daring beserta rincian bukti transfer Rp3.000.000.',
          situation: 'Agenda pembacaan surat dakwaan selesai dan diterima untuk lanjut ke pembuktian.',
          interaction: 'gavel',
          expectedTaps: 1,
          prompt: 'Ketok palu untuk MENGESAHKAN selesainya agenda pembacaan dakwaan!',
          successText: 'Benar! 1 ketukan palu mengesahkan berakhirnya satu agenda persidangan.',
          failHint: 'Gunakan 1 ketukan palu untuk mengesahkan satu agenda sidang.',
        },
        {
          id: 'k2-h3',
          stageLabel: '3. Ketertiban',
          courtPhase: 'dialogue',
          speaker: 'judge',
          sceneDialogue:
            'Suasana ruang sidang mendadak gaduh karena beberapa korban penipuan di kursi pengunjung bersorak dan meneriaki Terdakwa!',
          situation:
            'Persidangan terganggu akibat kegaduhan penonton. Hakim harus segera menertibkan ruang sidang.',
          interaction: 'gavel',
          expectedTaps: 4,
          isContinuous: true,
          prompt:
            'Ketok palu BERUNTUN (4 kali atau lebih) untuk menenangkan dan menertibkan ruang sidang yang gaduh!',
          successText:
            'Tepat! Ketukan palu beruntun (berkali-kali) dipakai Hakim untuk menertibkan ruang sidang yang ricuh/gaduh.',
          failHint:
            'Untuk menertibkan ruang sidang yang gaduh, ketok palu secara beruntun minimal 4 kali!',
        },
        {
          id: 'k2-h4',
          stageLabel: '4. Skors',
          courtPhase: 'dialogue',
          speaker: 'judge',
          sceneDialogue:
            'Setelah Tuntutan Jaksa dan Pledoi Terdakwa dibacakan, sidang perlu diskors sementara untuk penyusunan putusan.',
          situation: 'Hakim menunda sidang sementara selama 15 menit.',
          interaction: 'gavel',
          expectedTaps: 2,
          prompt: 'Ketok palu untuk MENSKORS persidangan sementara!',
          successText: 'Benar! 2 ketukan palu dipakai untuk menskors atau mencabut skors sidang.',
          failHint: 'Skors persidangan menggunakan 2 ketukan palu.',
        },
        {
          id: 'k2-h5',
          stageLabel: '5. Putusan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Bukti transfer, akun toko fiktif, dan pemblokiran korban terbukti sah memenuhi unsur tipu muslihat.',
          situation: 'Pilih dasar pertimbangan putusan Hakim yang paling tepat.',
          interaction: 'choice',
          prompt: 'Pertimbangan vonis manakah yang sesuai hukum pidana (KUHP)?',
          options: [
            'Membebaskan Terdakwa karena pembeli dianggap kurang hati-hati',
            'Menyatakan Terdakwa terbukti bersalah melakukan penipuan melalui tipu muslihat dan rangkaian kebohongan untuk menguntungkan diri sendiri',
            'Mengubah kasus menjadi sengketa waris keluarga',
            'Menghukum korban karena berbelanja lewat media sosial',
          ],
          correctIndex: 1,
          successText:
            'Tepat! Rangkaian kebohongan dan nama toko palsu untuk menggerakkan korban mentransfer uang adalah unsur utama tindak pidana penipuan.',
          failHint:
            'Fokus pada unsur penipuan: nama/toko palsu dan rangkaian kebohongan yang merugikan korban.',
        },
        {
          id: 'k2-h6',
          stageLabel: '6. Penutupan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Seluruh agenda sidang perkara penipuan daring telah selesai dilaksanakan.',
          situation: 'Ketua Majelis Hakim menutup sidang secara resmi.',
          interaction: 'gavel',
          expectedTaps: 3,
          prompt: 'Ketok palu dengan jumlah yang tepat untuk MENUTUP sidang!',
          successText: 'Sempurna! 3 ketukan palu menutup persidangan secara resmi.',
          failHint: 'Menutup sidang secara resmi memakai 3 ketukan palu.',
        },
      ],
      jaksa: [
        {
          id: 'k2-j1',
          stageLabel: '1. Pembukaan',
          courtPhase: 'evidence',
          speaker: 'judge',
          sceneDialogue:
            'Hakim membuka sidang kasus penipuan jual beli daring dan meminta Jaksa menghadirkan Terdakwa serta barang bukti.',
          situation: 'Pastikan kesiapan Jaksa di awal persidangan.',
          interaction: 'choice',
          prompt: 'Tindakan pembuka manakah yang benar dilakukan Jaksa?',
          options: [
            '"Siap, Yang Mulia. Terdakwa hadir dalam keadaan sehat dan alat bukti mutasi rekening serta tangkapan layar telah kami siapkan."',
            '"Barang buktinya hilang, tapi percaya saja Terdakwa pasti bersalah."',
            'Langsung membacakan vonis penjara menggantikan Hakim',
            'Meminta pengunjung sidang menentukan hukuman Terdakwa',
          ],
          correctIndex: 0,
          successText:
            'Benar! Jaksa menyiapkan berkas dakwaan, menghadirkan Terdakwa, serta menyiapkan alat bukti yang sah.',
          failHint: 'Jaksa wajib hadir siap dengan berkas dakwaan dan alat bukti yang sah.',
        },
        {
          id: 'k2-j2',
          stageLabel: '2. Dakwaan',
          courtPhase: 'dialogue',
          speaker: 'left',
          sceneDialogue:
            'Jaksa membacakan surat dakwaan di hadapan Majelis Hakim dan Terdakwa.',
          situation: 'Susun inti dakwaan untuk kasus penipuan ponsel daring.',
          interaction: 'choice',
          prompt: 'Rumusan dakwaan manakah yang tepat?',
          options: [
            'Terdakwa menggunakan nama toko fiktif dan foto palsu agar korban mentransfer Rp3.000.000, lalu memblokir korban tanpa mengirim barang',
            'Terdakwa menjual ponsel asli yang pengirimannya terlambat 1 jam karena hujan',
            'Terdakwa meminjam buku perpustakaan melewati batas waktu',
            'Terdakwa melakukan pencemaran nama baik di grup RT',
          ],
          correctIndex: 0,
          successText:
            'Akurat! Dakwaan menguraikan rangkaian tipu muslihat, kerugian korban, dan kesengajaan pelaku.',
          failHint: 'Dakwaan harus mencerminkan kronologi penipuan toko fiktif dan pemblokiran korban.',
        },
        {
          id: 'k2-j3',
          stageLabel: '3. Interupsi',
          courtPhase: 'dialogue',
          speaker: 'right',
          sceneDialogue:
            'Pihak Terdakwa mengklaim bahwa nomor rekening penerima bukan miliknya, padahal data mutasi bank membuktikan rekening itu atas nama Terdakwa sendiri.',
          situation: 'Jaksa perlu menyanggah klaim tersebut dengan tertib.',
          interaction: 'choice',
          prompt: 'Langkah interupsi yang benar adalah?',
          options: [
            'Melempar berkas mutasi bank ke arah Terdakwa',
            'Mengangkat tangan, berkata "Interupsi, Yang Mulia! Mohon izin menunjukkan bukti kepemilikan rekening atas nama Terdakwa."',
            'Memutus pembicaraan tanpa izin Hakim sambil tertawa',
            'Menyuruh petugas langsung memborgol Terdakwa sebelum pembuktian selesai',
          ],
          correctIndex: 1,
          successText:
            'Tepat! Interupsi disampaikan dengan sopan, meminta izin Hakim, dan didukung alat bukti resmi.',
          failHint: 'Selalu minta izin dengan "Interupsi, Yang Mulia!" sebelum menyampaikan sanggahan.',
        },
        {
          id: 'k2-j4',
          stageLabel: '4. Tuntutan',
          courtPhase: 'verdict',
          speaker: 'left',
          sceneDialogue:
            'Seluruh bukti penipuan daring telah diperiksa. Jaksa kini membacakan Surat Tuntutan (Requisitoir).',
          situation: 'Tentukan tuntutan yang sesuai dengan kasus penipuan Rp3.000.000.',
          interaction: 'choice',
          prompt: 'Isi tuntutan manakah yang tepat berdasarkan kasus?',
          options: [
            'Menuntut Terdakwa dinyatakan bersalah melakukan tindak pidana penipuan serta menjatuhkan pidana yang setimpal dan restitusi/pengembalian hak korban',
            'Menuntut Terdakwa dihukum atas tindak pidana penganiayaan fisik',
            'Menuntut korban membayar ganti rugi kepada Terdakwa',
            'Menuntut penutupan seluruh layanan internet di kota tersebut',
          ],
          correctIndex: 0,
          successText:
            'Benar! Tuntutan Jaksa harus selaras dengan pasal penipuan yang didakwakan dan kerugian nyata korban.',
          failHint: 'Sesuaikan tuntutan dengan tindak pidana penipuan yang terbukti dalam persidangan.',
        },
        {
          id: 'k2-j5',
          stageLabel: '5. Putusan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Hakim menjatuhkan vonis bersalah kepada Terdakwa dan menanyakan sikap Jaksa.',
          situation: 'Vonis Hakim telah sesuai dengan unsur perkara dan keadilan.',
          interaction: 'choice',
          prompt: 'Bagaimana pernyataan resmi Jaksa?',
          options: [
            '"Kami menyatakan menerima putusan Majelis Hakim, Yang Mulia."',
            '"Putusan ini tidak sah kalau belum saya tanda tangani."',
            'Diam saja lalu keluar ruangan tanpa izin',
            'Meminta sidang diulang dari awal tanpa alasan hukum',
          ],
          correctIndex: 0,
          successText: 'Tepat! Jaksa menyampaikan sikap secara resmi dan santun kepada Majelis Hakim.',
          failHint: 'Nyatakan sikap resmi (menerima, pikir-pikir, atau banding) dengan sopan.',
        },
        {
          id: 'k2-j6',
          stageLabel: '6. Penutupan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue: 'Hakim mengetok palu 3 kali menutup persidangan.',
          situation: 'Majelis Hakim berdiri hendak keluar dari ruang sidang.',
          interaction: 'choice',
          prompt: 'Sikap Jaksa saat sidang ditutup adalah?',
          options: [
            'Berdiri memberikan penghormatan saat Majelis Hakim meninggalkan ruang sidang',
            'Langsung memotret Terdakwa secara dekat untuk media sosial',
            'Duduk bersandar sambil menelepon',
            'Mengunci pintu ruang sidang',
          ],
          correctIndex: 0,
          successText: 'Sempurna! Sikap tertib dan saling menghormati dijaga hingga sidang selesai.',
          failHint: 'Berdiri memberi hormat adalah tata tertib baku saat penutupan sidang.',
        },
      ],
      terdakwa: [
        {
          id: 'k2-t1',
          stageLabel: '1. Pembukaan',
          courtPhase: 'evidence',
          speaker: 'judge',
          sceneDialogue:
            'Hakim membuka sidang dengan 3 ketukan palu lalu memeriksa identitas dan kondisi kesehatan Terdakwa.',
          situation: 'Terdakwa duduk di kursi pemeriksaan di depan Majelis Hakim.',
          interaction: 'choice',
          prompt: 'Jawaban Terdakwa yang sesuai tata cara sidang adalah?',
          options: [
            '"Nama saya benar sesuai berkas, saya dalam keadaan sehat jasmani dan rohani, serta siap mengikuti sidang, Yang Mulia."',
            '"Saya tidak mau menyebut nama asli saya di sini."',
            '"Cepat saja, saya sibuk hari ini."',
            'Menjawab sambil menyilangkan kaki dan melihat ke luar jendela',
          ],
          correctIndex: 0,
          successText: 'Tepat! Menjawab dengan jujur, sopan, dan sikap duduk rapi mencerminkan etika sidang.',
          failHint: 'Jawab pertanyaan identitas dari Hakim dengan jelas dan sopan.',
        },
        {
          id: 'k2-t2',
          stageLabel: '2. Dakwaan',
          courtPhase: 'dialogue',
          speaker: 'judge',
          sceneDialogue:
            'Jaksa selesai membacakan dakwaan penipuan ponsel daring. Hakim menanyakan tanggapan Terdakwa.',
          situation: 'Kamu didampingi Penasihat Hukum dan memahami isi dakwaan.',
          interaction: 'choice',
          prompt: 'Bagaimana tanggapan yang benar?',
          options: [
            '"Saya mengerti isi dakwaan, Yang Mulia. Selanjutnya saya serahkan kepada Penasihat Hukum saya dan siap mengikuti pemeriksaan bukti."',
            '"Saya tidak mengerti dan tidak mau mendengarkan."',
            '"Itu bukan penipuan, cuma bercanda saja!"',
            'Memotong ucapan Hakim sebelum selesai',
          ],
          correctIndex: 0,
          successText: 'Benar! Terdakwa berhak didampingi Penasihat Hukum dan menyampaikan tanggapan secara tertib.',
          failHint: 'Sampaikan pemahaman atas dakwaan dengan sopan kepada Majelis Hakim.',
        },
        {
          id: 'k2-t3',
          stageLabel: '3. Interupsi',
          courtPhase: 'dialogue',
          speaker: 'left',
          sceneDialogue:
            'Jaksa keliru menyebut nominal kerugian sebesar Rp30.000.000, padahal di bukti transfer resmi nominalnya Rp3.000.000.',
          situation: 'Kamu ingin mengoreksi kekeliruan angka kerugian tersebut.',
          interaction: 'choice',
          prompt: 'Bagaimana cara menyampaikan koreksi yang sah?',
          options: [
            'Berteriak: "Salah hitung! Jaksa nggak bisa baca angka nol ya?!"',
            'Mengangkat tangan: "Interupsi, Yang Mulia! Mohon izin meluruskan bahwa sesuai bukti transfer, nominalnya Rp3.000.000, bukan Rp30.000.000."',
            'Diam saja meski angkanya keliru sepuluh kali lipat',
            'Merebut berkas dari meja Jaksa',
          ],
          correctIndex: 1,
          successText:
            'Tepat! Mengoreksi data secara sopan melalui "Interupsi, Yang Mulia!" sangat penting demi keadilan fakta persidangan.',
          failHint: 'Ajukan interupsi dengan sopan dan minta izin Hakim sebelum mengoreksi angka.',
        },
        {
          id: 'k2-t4',
          stageLabel: '4. Pembelaan',
          courtPhase: 'verdict',
          speaker: 'right',
          sceneDialogue:
            'Setelah Jaksa membacakan tuntutan, Hakim memberi kesempatan Terdakwa menyampaikan Pembelaan (Pledoi).',
          situation:
            'Kamu mengakui telah menipu, siap mengembalikan seluruh dana Rp3.000.000 kepada korban, dan berjanji tidak mengulanginya.',
          interaction: 'choice',
          prompt: 'Isi pledoi manakah yang paling bertanggung jawab?',
          options: [
            '"Yang Mulia, saya mengakui perbuatan saya, memohon maaf kepada korban, bersedia mengembalikan uang Rp3.000.000, dan memohon keringanan hukuman."',
            '"Salah korban sendiri mudah percaya iklan murah di internet!"',
            '"Saya tidak akan mengembalikan uang sepeser pun."',
            'Menyalahkan aplikasi media sosial sepenuhnya',
          ],
          correctIndex: 0,
          successText:
            'Benar! Itikad baik mengembalikan kerugian korban dan penyesalan yang tulus adalah poin penting dalam pembelaan.',
          failHint: 'Pembelaan yang baik menunjukkan tanggung jawab, bukan menyalahkan korban.',
        },
        {
          id: 'k2-t5',
          stageLabel: '5. Putusan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Hakim membacakan putusan dan menanyakan sikap Terdakwa atas vonis tersebut.',
          situation: 'Kamu merasa putusan sudah adil dan ingin menerimanya.',
          interaction: 'choice',
          prompt: 'Bagaimana pernyataan resmi Terdakwa?',
          options: [
            '"Saya menerima putusan Majelis Hakim dengan lapang dada, Yang Mulia."',
            '"Terserah deh, yang penting cepat selesai."',
            '"Saya minta Hakim mengurangi hukuman sekarang juga tanpa banding."',
            'Membalikkan kursi di ruang sidang',
          ],
          correctIndex: 0,
          successText: 'Tepat! Menyatakan menerima putusan dengan sopan membuat putusan segera berkekuatan hukum tetap.',
          failHint: 'Sampaikan sikap menerima, pikir-pikir, atau banding secara resmi kepada Hakim.',
        },
        {
          id: 'k2-t6',
          stageLabel: '6. Penutupan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue: 'Hakim mengetok palu 3 kali menutup persidangan.',
          situation: 'Persidangan resmi berakhir.',
          interaction: 'choice',
          prompt: 'Etika penutupan sidang bagi Terdakwa adalah?',
          options: [
            'Berdiri memberi hormat saat Majelis Hakim meninggalkan ruang sidang dengan tertib',
            'Berteriak ke arah pengunjung sidang',
            'Tetap duduk dan menolak keluar ruang sidang',
            'Mengambil barang bukti dari meja panitera',
          ],
          correctIndex: 0,
          successText: 'Sempurna! Seluruh prosedur persidangan telah diikuti dengan tertib dari pembukaan hingga penutupan.',
          failHint: 'Berdiri menghormati Majelis Hakim saat meninggalkan ruang sidang.',
        },
      ],
    },
  },

  // =========================================================
  // KASUS 3: PERUSAKAN FASILITAS UMUM (HALTE BUS)
  // =========================================================
  {
    id: 'sidang-perusakan',
    shortTitle: 'Kasus 3',
    title: 'Kasus 3: Perusakan Halte Bus Umum',
    category: 'Sidang Pidana • Perusakan',
    summary:
      'Terdakwa bersama rekannya sengaja memecahkan kaca halte bus dan mencoret dinding dengan cat semprot untuk konten media sosial hingga halte tidak layak pakai.',
    roles: {
      hakim: [
        {
          id: 'k3-h1',
          stageLabel: '1. Pembukaan',
          courtPhase: 'evidence',
          speaker: 'judge',
          sceneDialogue:
            'Majelis Hakim membuka sidang perkara perusakan fasilitas umum (halte bus) yang menarik perhatian warga.',
          situation: 'Semua pihak sudah siap di dalam ruang sidang.',
          interaction: 'gavel',
          expectedTaps: 3,
          prompt: 'Ketok palu dengan jumlah yang tepat untuk MEMBUKA sidang secara resmi!',
          successText: 'Benar! 3 ketukan (Tok! Tok! Tok!) menandai dibukanya sidang secara resmi.',
          failHint: 'Pembukaan sidang resmi selalu menggunakan 3 ketukan palu.',
        },
        {
          id: 'k3-h2',
          stageLabel: '2. Dakwaan',
          courtPhase: 'dialogue',
          speaker: 'left',
          sceneDialogue:
            'Jaksa telah membacakan dakwaan perusakan barang milik umum dengan barang bukti foto kaca pecah dan kaleng cat semprot.',
          situation: 'Agenda pembacaan dakwaan selesai dan diterima untuk masuk pemeriksaan saksi/bukti.',
          interaction: 'gavel',
          expectedTaps: 1,
          prompt: 'Ketok palu untuk MENGESAHKAN selesainya agenda dakwaan!',
          successText: 'Tepat! 1 ketukan palu mengesahkan agenda yang telah disepakati/diselesaikan.',
          failHint: 'Gunakan 1 ketukan palu untuk mengesahkan satu agenda sidang.',
        },
        {
          id: 'k3-h3',
          stageLabel: '3. Ketertiban',
          courtPhase: 'dialogue',
          speaker: 'judge',
          sceneDialogue:
            'Saat video perusakan diputar di layar sidang, pengunjung di ruang sidang menjadi sangat riuh dan bersahut-sahutan!',
          situation: 'Hakim perlu segera mengembalikan ketenangan ruang sidang.',
          interaction: 'gavel',
          expectedTaps: 4,
          isContinuous: true,
          prompt: 'Ketok palu BERUNTUN (4 kali atau lebih) untuk menertibkan ruang sidang!',
          successText: 'Tepat! Ketukan beruntun menandakan peringatan tegas Hakim agar hadirin tenang dan tertib.',
          failHint: 'Untuk menenangkan suasana gaduh, ketok palu secara beruntun minimal 4 kali.',
        },
        {
          id: 'k3-h4',
          stageLabel: '4. Skors',
          courtPhase: 'dialogue',
          speaker: 'judge',
          sceneDialogue:
            'Setelah Tuntutan Jaksa dan Pledoi Terdakwa selesai, Majelis Hakim perlu menskors sidang untuk musyawarah putusan.',
          situation: 'Sidang ditunda sementara selama 15 menit.',
          interaction: 'gavel',
          expectedTaps: 2,
          prompt: 'Ketok palu untuk MENSKORS sidang sementara!',
          successText: 'Benar! 2 ketukan palu adalah tanda skors atau pencabutan skors sidang.',
          failHint: 'Gunakan 2 ketukan palu untuk menskors sidang.',
        },
        {
          id: 'k3-h5',
          stageLabel: '5. Putusan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Hakim membacakan amar putusan: Terdakwa terbukti sengaja merusak fasilitas publik secara melawan hukum.',
          situation: 'Saatnya mengesahkan amar putusan sebelum menanyakan sikap para pihak.',
          interaction: 'gavel',
          expectedTaps: 1,
          prompt: 'Ketok palu untuk MENGESAHKAN amar putusan Hakim!',
          successText: 'Sah! 1 ketukan mengesahkan putusan, lalu Hakim menanyakan sikap Jaksa dan Terdakwa.',
          failHint: 'Pengesahan amar putusan sebelum penutupan memakai 1 ketukan palu.',
        },
        {
          id: 'k3-h6',
          stageLabel: '6. Penutupan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Hakim: "Dengan ini persidangan perkara perusakan fasilitas umum dinyatakan selesai dan DITUTUP."',
          situation: 'Tutup persidangan secara resmi.',
          interaction: 'gavel',
          expectedTaps: 3,
          prompt: 'Ketok palu untuk MENUTUP persidangan secara resmi!',
          successText: 'Sempurna! 3 ketukan palu menutup seluruh rangkaian persidangan secara resmi.',
          failHint: 'Penutupan sidang secara resmi memakai 3 ketukan palu.',
        },
      ],
      jaksa: [
        {
          id: 'k3-j1',
          stageLabel: '1. Pembukaan',
          courtPhase: 'evidence',
          speaker: 'judge',
          sceneDialogue:
            'Hakim membuka sidang kasus perusakan halte bus dan memeriksa kesiapan Jaksa Penuntut Umum.',
          situation: 'Jawab pertanyaan Hakim secara resmi.',
          interaction: 'choice',
          prompt: 'Jawaban Jaksa yang tepat adalah?',
          options: [
            '"Siap, Yang Mulia. Surat dakwaan, barang bukti cat semprot, serta dokumentasi kerusakan halte telah siap dihadirkan."',
            '"Saya cuma bawa video pendek dari media sosial saja tanpa berkas."',
            'Langsung memerintahkan Terdakwa mengecat ulang halte saat itu juga',
            'Menolak hadir di meja Jaksa',
          ],
          correctIndex: 0,
          successText: 'Benar! Jaksa menyiapkan berkas dakwaan dan barang bukti resmi sejak pembukaan sidang.',
          failHint: 'Jawab kesiapan sidang dengan sopan dan pastikan alat bukti lengkap.',
        },
        {
          id: 'k3-j2',
          stageLabel: '2. Dakwaan',
          courtPhase: 'dialogue',
          speaker: 'left',
          sceneDialogue:
            'Hakim mempersilakan Jaksa membacakan dakwaan perusakan fasilitas umum.',
          situation: 'Pilih pokok dakwaan yang sesuai unsur KUHP.',
          interaction: 'choice',
          prompt: 'Dakwaan manakah yang tepat untuk kasus halte bus ini?',
          options: [
            'Terdakwa dengan sengaja dan melawan hukum merusak kaca serta dinding halte bus milik umum hingga tidak dapat dipakai sebagaimana mestinya',
            'Terdakwa terlambat naik bus kota di pagi hari',
            'Terdakwa lupa membayar iuran kebersihan lingkungan',
            'Terdakwa melanggar perjanjian sewa rumah pribadi',
          ],
          correctIndex: 0,
          successText: 'Tepat! Dakwaan memuat unsur kesengajaan, sifat melawan hukum, dan rusaknya barang milik umum.',
          failHint: 'Fokus pada unsur sengaja merusak barang milik umum secara melawan hukum.',
        },
        {
          id: 'k3-j3',
          stageLabel: '3. Interupsi',
          courtPhase: 'dialogue',
          speaker: 'right',
          sceneDialogue:
            'Pihak Terdakwa berdalih bahwa mencoret halte hanya "ekspresi seni" sehingga tidak melanggar hukum, sambil memotong keterangan saksi petugas dinas.',
          situation: 'Jaksa ingin mengajukan keberatan karena saksi belum selesai berbicara.',
          interaction: 'choice',
          prompt: 'Tata cara interupsi yang benar adalah?',
          options: [
            'Berteriak menyuruh Terdakwa diam tanpa izin Hakim',
            'Mengangkat tangan: "Interupsi, Yang Mulia! Mohon agar saksi diberi kesempatan menyelesaikan keterangannya terlebih dahulu."',
            'Mematikan mikrofon pihak Terdakwa sendiri',
            'Meninggalkan meja Jaksa sebagai bentuk protes',
          ],
          correctIndex: 1,
          successText: 'Benar! Interupsi diajukan melalui Hakim agar pemeriksaan saksi berjalan tertib dan objektif.',
          failHint: 'Selalu sampaikan "Interupsi, Yang Mulia!" dan tunggu izin Majelis Hakim.',
        },
        {
          id: 'k3-j4',
          stageLabel: '4. Tuntutan',
          courtPhase: 'verdict',
          speaker: 'left',
          sceneDialogue:
            'Tahap pembuktian selesai. Jaksa membacakan Surat Tuntutan (Requisitoir) perkara perusakan fasilitas umum.',
          situation: 'Tentukan tuntutan yang tepat dan edukatif sesuai KUHP Nasional.',
          interaction: 'choice',
          prompt: 'Tuntutan manakah yang paling sesuai dengan kasus ini?',
          options: [
            'Menuntut Terdakwa dinyatakan bersalah merusak fasilitas umum dengan sanksi pidana proporsional (seperti denda/kerja sosial) serta kewajiban memperbaiki kerusakan',
            'Menuntut Terdakwa dihukum atas kasus penipuan daring',
            'Menuntut seluruh penumpang bus ikut dipenjara',
            'Membebaskan Terdakwa meski terbukti memecahkan kaca halte',
          ],
          correctIndex: 0,
          successText: 'Tepat! Selain sanksi pidana proporsional, pemulihan fasilitas publik sangat relevan dengan keadilan restoratif.',
          failHint: 'Tuntutan harus sesuai tindak pidana perusakan fasilitas umum yang terbukti.',
        },
        {
          id: 'k3-j5',
          stageLabel: '5. Putusan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue: 'Hakim membacakan putusan dan menanyakan sikap Jaksa.',
          situation: 'Putusan telah memenuhi rasa keadilan masyarakat.',
          interaction: 'choice',
          prompt: 'Sikap resmi Jaksa adalah?',
          options: [
            '"Kami menerima putusan Majelis Hakim, Yang Mulia."',
            '"Saya tidak setuju, saya mau ketok palu ulang."',
            'Langsung keluar ruang sidang tanpa memberi hormat',
            'Meminta pengunjung sidang bertepuk tangan keras',
          ],
          correctIndex: 0,
          successText: 'Benar! Sikap resmi disampaikan singkat, jelas, dan sopan kepada Majelis Hakim.',
          failHint: 'Gunakan pernyataan resmi menerima, pikir-pikir, atau banding.',
        },
        {
          id: 'k3-j6',
          stageLabel: '6. Penutupan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue: 'Hakim mengetok palu 3 kali menutup persidangan.',
          situation: 'Persidangan resmi selesai.',
          interaction: 'choice',
          prompt: 'Etika penutupan sidang yang benar bagi Jaksa adalah?',
          options: [
            'Berdiri memberi hormat saat Majelis Hakim meninggalkan ruang sidang dan merapikan berkas',
            'Mengobrol santai sambil duduk di meja sidang',
            'Meninggalkan barang bukti di kursi pengunjung',
            'Meneriaki Terdakwa di depan pintu',
          ],
          correctIndex: 0,
          successText: 'Sempurna! Tata tertib persidangan terjaga hingga akhir sidang.',
          failHint: 'Berdiri memberi hormat saat Majelis Hakim meninggalkan ruang sidang.',
        },
      ],
      terdakwa: [
        {
          id: 'k3-t1',
          stageLabel: '1. Pembukaan',
          courtPhase: 'evidence',
          speaker: 'judge',
          sceneDialogue:
            'Hakim membuka sidang dengan 3 ketukan palu dan menanyakan identitas serta kesehatan Terdakwa.',
          situation: 'Tahap pemeriksaan identitas Terdakwa.',
          interaction: 'choice',
          prompt: 'Bagaimana jawaban Terdakwa yang sesuai tata krama?',
          options: [
            '"Nama saya benar sesuai dakwaan, saya dalam keadaan sehat, dan siap mengikuti sidang, Yang Mulia."',
            '"Nggak usah formal banget lah, langsung saja."',
            'Tidak menjawab dan menatap lantai terus-menerus',
            '"Saya nggak bersalah, halte itu memang sudah jelek!"',
          ],
          correctIndex: 0,
          successText: 'Tepat! Terdakwa menjawab pemeriksaan identitas dengan jujur dan menghormati Majelis Hakim.',
          failHint: 'Jawab identitas dan kesiapan sidang dengan sopan kepada Yang Mulia.',
        },
        {
          id: 'k3-t2',
          stageLabel: '2. Dakwaan',
          courtPhase: 'dialogue',
          speaker: 'judge',
          sceneDialogue:
            'Jaksa selesai membacakan dakwaan perusakan halte bus. Hakim bertanya apakah Terdakwa mengerti dakwaan tersebut.',
          situation: 'Kamu memahami seluruh isi dakwaan.',
          interaction: 'choice',
          prompt: 'Tanggapan yang tepat adalah?',
          options: [
            '"Saya mengerti isi dakwaan, Yang Mulia, dan siap melanjutkan ke tahap pembuktian."',
            '"Saya cuma bikin konten, masa konten dipenjara?!"',
            'Tertawa keras saat Jaksa selesai membaca',
            'Menolak menandatangani berita acara kehadiran',
          ],
          correctIndex: 0,
          successText: 'Benar! Tanggapan yang tenang dan sesuai prosedur membantu persidangan berjalan lancar.',
          failHint: 'Nyatakan apakah mengerti dakwaan dan siap masuk ke tahap berikutnya.',
        },
        {
          id: 'k3-t3',
          stageLabel: '3. Interupsi',
          courtPhase: 'dialogue',
          speaker: 'left',
          sceneDialogue:
            'Saksi menyebut Terdakwa merusak 3 halte sekaligus, padahal berdasarkan rekaman bukti hanya 1 halte yang rusak.',
          situation: 'Kamu ingin meluruskan jumlah halte yang benar.',
          interaction: 'choice',
          prompt: 'Bagaimana cara menyampaikan interupsi yang sesuai aturan?',
          options: [
            'Berteriak: "Saksi pembohong besar!"',
            'Mengangkat tangan: "Interupsi, Yang Mulia! Mohon izin meluruskan bahwa kejadian hanya di 1 halte, bukan 3 halte."',
            'Berjalan menghampiri kursi saksi untuk membantah langsung',
            'Memukul mikrofon agar suaranya nyaring',
          ],
          correctIndex: 1,
          successText: 'Tepat! Interupsi disampaikan melalui izin Hakim untuk meluruskan fakta secara objektif.',
          failHint: 'Gunakan "Interupsi, Yang Mulia!" dan tunggu izin sebelum berbicara.',
        },
        {
          id: 'k3-t4',
          stageLabel: '4. Pembelaan',
          courtPhase: 'verdict',
          speaker: 'right',
          sceneDialogue:
            'Hakim memberi kesempatan Terdakwa menyampaikan Pembelaan (Pledoi) setelah tuntutan Jaksa.',
          situation:
            'Kamu menyadari bahwa membuat konten dengan merusak fasilitas umum merugikan banyak warga dan siap bertanggung jawab.',
          interaction: 'choice',
          prompt: 'Pembelaan (Pledoi) manakah yang paling tepat?',
          options: [
            '"Saya mengakui kesalahan, sangat menyesal, bersedia mengganti biaya perbaikan serta membersihkan halte, dan memohon keringanan hukuman kepada Yang Mulia."',
            '"Yang penting konten saya viral, soal kaca pecah urusan pemerintah."',
            '"Saya menyalahkan teman-teman saya saja, saya tidak ikut apa-apa."',
            'Menolak berbicara sepatah kata pun sebagai bentuk protes',
          ],
          correctIndex: 0,
          successText: 'Benar! Mengakui kesalahan dan bersedia memulihkan fasilitas umum adalah sikap bertanggung jawab dalam pledoi.',
          failHint: 'Sampaikan pembelaan yang jujur, menyesal, dan menunjukkan tanggung jawab.',
        },
        {
          id: 'k3-t5',
          stageLabel: '5. Putusan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue:
            'Hakim mengetok palu mengesahkan vonis dan menanyakan sikap Terdakwa.',
          situation: 'Kamu menerima putusan yang adil tersebut sebagai pelajaran berharga.',
          interaction: 'choice',
          prompt: 'Bagaimana jawaban resmi Terdakwa?',
          options: [
            '"Saya menerima putusan Majelis Hakim, Yang Mulia."',
            '"Boleh ditawar nggak hukumannya?"',
            '"Saya tidak mau melaksanakan putusan ini."',
            'Langsung pergi tanpa izin Hakim',
          ],
          correctIndex: 0,
          successText: 'Tepat! Menyampaikan sikap secara sopan dan menghormati putusan pengadilan.',
          failHint: 'Nyatakan menerima, pikir-pikir, atau banding secara santun kepada Hakim.',
        },
        {
          id: 'k3-t6',
          stageLabel: '6. Penutupan',
          courtPhase: 'verdict',
          speaker: 'judge',
          sceneDialogue: 'Hakim mengetok palu 3 kali menutup persidangan secara resmi.',
          situation: 'Majelis Hakim meninggalkan ruang sidang.',
          interaction: 'choice',
          prompt: 'Apa yang harus dilakukan Terdakwa saat sidang ditutup?',
          options: [
            'Berdiri memberi hormat saat Majelis Hakim meninggalkan ruang sidang dengan tertib',
            'Tetap duduk sambil merekam video',
            'Membuat keributan di pintu keluar',
            'Menolak mengikuti arahan petugas sidang',
          ],
          correctIndex: 0,
          successText: 'Sempurna! Kamu telah menyelesaikan seluruh tata cara persidangan dari pembukaan sampai penutupan.',
          failHint: 'Berdiri memberi hormat adalah tata tertib baku saat penutupan sidang.',
        },
      ],
    },
  },
];

export default function TataCaraPersidanganPage() {
  const [caseIdx, setCaseIdx] = useState(0);
  const [role, setRole] = useState<CourtRole>('hakim');
  const [stepIdx, setStepIdx] = useState(0);

  // State khusus mekanik ketukan palu interaktif
  const [tapCount, setTapCount] = useState(0);
  const [isGavelSlamming, setIsGavelSlamming] = useState(false);

  // State khusus mekanik pilihan ganda
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Feedback & status selesai
  const [stepResult, setStepResult] = useState<'correct' | 'wrong' | null>(null);
  const [isRoleFinished, setIsRoleFinished] = useState(false);

  const currentCase = TRIAL_CASES[caseIdx];
  const steps = currentCase.roles[role];
  const currentStep = steps[stepIdx];

  const resetStepState = () => {
    setTapCount(0);
    setIsGavelSlamming(false);
    setSelectedOption(null);
    setStepResult(null);
  };

  const handleSelectCase = (nextIdx: number) => {
    playSfx('tab');
    setCaseIdx(nextIdx);
    setStepIdx(0);
    setIsRoleFinished(false);
    resetStepState();
  };

  const handleSelectRole = (nextRole: CourtRole) => {
    playSfx('tab');
    setRole(nextRole);
    setStepIdx(0);
    setIsRoleFinished(false);
    resetStepState();
  };

  const handleTapGavel = () => {
    if (stepResult === 'correct') return;
    playSfx('gavel');
    setTapCount((prev) => Math.min(prev + 1, 6));
    setStepResult(null);
    setIsGavelSlamming(true);
    setTimeout(() => setIsGavelSlamming(false), 320);
  };

  const handleConfirmGavel = () => {
    if (currentStep.interaction !== 'gavel' || tapCount === 0) return;
    const isOk = currentStep.isContinuous
      ? tapCount >= currentStep.expectedTaps
      : tapCount === currentStep.expectedTaps;

    if (isOk) {
      playSfx('success');
      setStepResult('correct');
    } else {
      playSfx('error');
      setStepResult('wrong');
    }
  };

  const handleSelectChoice = (idx: number) => {
    if (currentStep.interaction !== 'choice' || stepResult === 'correct') return;
    setSelectedOption(idx);
    if (idx === currentStep.correctIndex) {
      playSfx('success');
      setStepResult('correct');
    } else {
      playSfx('error');
      setStepResult('wrong');
    }
  };

  const handleNextStep = () => {
    playSfx('click');
    if (stepIdx + 1 < steps.length) {
      setStepIdx((prev) => prev + 1);
      resetStepState();
    } else {
      setIsRoleFinished(true);
      completeRoomActivity('literasi-hukum', 'persidangan');
    }
  };

  const progressPct = Math.round(
    ((isRoleFinished ? steps.length : stepIdx + (stepResult === 'correct' ? 1 : 0)) /
      steps.length) *
      100
  );

  return (
    <div className="min-h-dvh w-full bg-[#F4F7FC] text-[#0B1741] flex flex-col overflow-x-hidden">
      {/* Header Seragam Bina Nusa */}
      <header className="sticky top-0 z-30 w-full bg-[#081236] text-white px-3 sm:px-6 h-14 flex items-center justify-between gap-2 border-b border-[#162766] shrink-0">
        <Link
          href="/ruang/literasi-hukum"
          onClick={() => playSfx('click')}
          aria-label="Kembali ke Ruang Literasi Hukum"
          title="Kembali ke Ruang Literasi Hukum"
          className="w-9 h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white inline-flex items-center justify-center transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>

        <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight min-w-0 flex-1">
          <ScrollText className="w-4 h-4 text-[#1DB954] shrink-0" />
          <span className="truncate">Simulasi Tata Cara Persidangan</span>
        </div>

        <div className="flex items-center shrink-0">
          <SoundToggleButton />
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-3 sm:p-5 flex flex-col gap-3.5">
        {/* Panel Pemilih Kasus & Peran */}
        <div className="rounded-xl bg-white border border-slate-300 p-3.5 shadow-2xs space-y-3">
          {/* 3 Pilihan Kasus */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-500 uppercase tracking-wide">
              <span>Pilih Kasus Persidangan</span>
              <span className="text-[#1554B8]">{progressPct}%</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {TRIAL_CASES.map((c, idx) => {
                const isActive = idx === caseIdx;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectCase(idx)}
                    className={`py-2 px-2 rounded-lg text-[11px] sm:text-xs font-extrabold border transition-all cursor-pointer whitespace-nowrap text-center ${
                      isActive
                        ? 'bg-[#081236] text-white border-[#081236]'
                        : 'bg-slate-100/80 text-slate-600 border-slate-200 hover:bg-slate-200/70'
                    }`}
                  >
                    {c.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3 Pilihan Peran */}
          <div className="space-y-1.5">
            <span className="block text-[11px] font-extrabold text-slate-500 uppercase tracking-wide">
              Pilih Peran Kamu di Ruang Sidang
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {ROLE_META.map((r) => {
                const isActive = role === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleSelectRole(r.id)}
                    className={`p-2 sm:px-3 sm:py-2.5 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-center sm:text-left ${
                      isActive
                        ? 'bg-[#F59E0B] border-amber-400 text-[#081236] shadow-2xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {r.icon}
                    <div className="min-w-0">
                      <p className="text-[11px] sm:text-xs font-extrabold leading-tight">
                        {r.label}
                      </p>
                      <p
                        className={`hidden sm:block text-[10px] leading-tight mt-0.5 ${
                          isActive ? 'text-[#081236]/80 font-bold' : 'text-slate-500'
                        }`}
                      >
                        {r.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-[#1554B8] rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Konten Utama: Selesai atau Tahap Sidang */}
        {isRoleFinished ? (
          <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-6 sm:p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
              <Trophy className="w-7 h-7" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1741]">
              Persidangan Selesai — Peran{' '}
              {ROLE_META.find((r) => r.id === role)?.label}!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
              Kamu telah mempraktikkan seluruh tata cara persidangan untuk{' '}
              <strong>{currentCase.title}</strong> mulai dari pembukaan, dakwaan,
              etika interupsi, tuntutan/pembelaan, hingga penutupan sidang secara
              tertib.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setStepIdx(0);
                  setIsRoleFinished(false);
                  resetStepState();
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-[#0B1741] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi Peran Ini</span>
              </button>

              {ROLE_META.filter((r) => r.id !== role).map((otherRole) => (
                <button
                  key={otherRole.id}
                  type="button"
                  onClick={() => handleSelectRole(otherRole.id)}
                  className="px-4 py-2.5 rounded-xl bg-[#081236] hover:bg-[#1554B8] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Coba Jadi {otherRole.label}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ))}

              {caseIdx + 1 < TRIAL_CASES.length && (
                <button
                  type="button"
                  onClick={() => handleSelectCase(caseIdx + 1)}
                  className="px-4 py-2.5 rounded-xl bg-[#1554B8] hover:bg-blue-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Lanjut ke {TRIAL_CASES[caseIdx + 1].shortTitle}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </section>
        ) : (
          <section className="rounded-xl bg-white border border-slate-300 shadow-xs p-4 sm:p-5 space-y-4">
            {/* Judul Kasus & Stepper 6 Tahap */}
            <div className="space-y-2.5 border-b border-slate-200 pb-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-50 text-[#1554B8] border border-sky-200">
                    {currentCase.category} • Peran:{' '}
                    {ROLE_META.find((r) => r.id === role)?.label}
                  </span>
                  <h1 className="text-base sm:text-lg font-extrabold text-[#0B1741] mt-1">
                    {currentCase.title}
                  </h1>
                </div>
                <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap">
                  Tahap {stepIdx + 1} / {steps.length}
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                {steps.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      playSfx('tab');
                      setStepIdx(idx);
                      resetStepState();
                    }}
                    className={`px-2 py-1.5 rounded-lg text-[10px] sm:text-[11px] font-extrabold border text-center whitespace-nowrap transition-colors cursor-pointer ${
                      idx === stepIdx
                        ? 'bg-[#081236] text-white border-[#081236]'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {st.stageLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Panggung Ruang Sidang Beranimasi */}
            <CourtroomStage
              mode="pidana"
              phase={currentStep.courtPhase}
              activeSpeaker={currentStep.speaker}
              dialogueText={currentStep.sceneDialogue}
              leftRoleLabel="Jaksa (JPU)"
              rightRoleLabel="Terdakwa"
              evidenceFoundCount={stepIdx + (stepResult === 'correct' ? 1 : 0)}
              evidenceTotalCount={steps.length}
              isGavelSlamming={isGavelSlamming}
              verdictResult={stepResult}
            />

            {/* Ringkasan Situasi Tahap */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed space-y-1">
              <p>
                <span className="font-extrabold text-[#0B1741]">Ringkasan Perkara: </span>
                {currentCase.summary}
              </p>
              <p>
                <span className="font-extrabold text-[#1554B8]">Situasi Saat Ini: </span>
                {currentStep.situation}
              </p>
            </div>

            {/* INTERAKSI 1: KETUKAN PALU INTERAKTIF (KHUSUS HAKIM) */}
            {currentStep.interaction === 'gavel' ? (
              <div className="space-y-3.5">
                <p className="text-xs sm:text-sm font-extrabold text-[#0B1741]">
                  {currentStep.prompt}
                </p>

                <div className="rounded-xl bg-[#081236] text-white p-4 sm:p-5 border border-[#162766] space-y-4">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-center sm:text-left">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                        Panel Ketukan Palu Hakim
                      </p>
                      <p className="text-2xl sm:text-3xl font-black text-amber-300 mt-0.5">
                        {tapCount} Ketukan
                      </p>
                      <p className="text-[11px] text-slate-300">
                        {tapCount === 0
                          ? 'Tekan tombol Ketok Palu sesuai aturan persidangan.'
                          : Array.from({ length: tapCount })
                              .map(() => 'Tok!')
                              .join(' ')}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        disabled={stepResult === 'correct'}
                        onClick={handleTapGavel}
                        className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 disabled:opacity-50 text-[#081236] text-xs sm:text-sm font-black inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                      >
                        <Gavel className="w-4 h-4" />
                        <span>Ketok Palu (Tok!)</span>
                      </button>

                      <button
                        type="button"
                        disabled={tapCount === 0 || stepResult === 'correct'}
                        onClick={() => {
                          playSfx('click');
                          setTapCount(0);
                          setStepResult(null);
                        }}
                        className="px-3.5 py-3 rounded-xl bg-[#11225E] hover:bg-[#1A3380] disabled:opacity-40 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>

                  {/* Panduan Cepat Ketukan Palu */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] sm:text-[11px] pt-2 border-t border-[#1C327A]">
                    <div className="p-2 rounded-lg bg-[#0F1E4E] text-sky-200">
                      <strong className="text-white block">1× Ketukan</strong>
                      Sah agenda / interupsi / putusan sela
                    </div>
                    <div className="p-2 rounded-lg bg-[#0F1E4E] text-sky-200">
                      <strong className="text-white block">2× Ketukan</strong>
                      Skors / cabut skors sidang
                    </div>
                    <div className="p-2 rounded-lg bg-[#0F1E4E] text-sky-200">
                      <strong className="text-white block">3× Ketukan</strong>
                      Buka resmi / tutup resmi sidang
                    </div>
                    <div className="p-2 rounded-lg bg-[#0F1E4E] text-sky-200">
                      <strong className="text-white block">4×+ Beruntun</strong>
                      Tertibkan ruang sidang gaduh
                    </div>
                  </div>
                </div>

                {stepResult && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                      stepResult === 'correct'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}
                  >
                    <p className="font-extrabold flex items-center gap-1.5">
                      {stepResult === 'correct' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                      <span>
                        {stepResult === 'correct'
                          ? 'Ketukan Palu Tepat!'
                          : `Jumlah ketukan (${tapCount}×) belum sesuai prosedur.`}
                      </span>
                    </p>
                    <p className="leading-relaxed font-medium">
                      {stepResult === 'correct'
                        ? currentStep.successText
                        : currentStep.failHint}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    disabled={tapCount === 0 || stepResult === 'correct'}
                    onClick={handleConfirmGavel}
                    className="px-5 py-2.5 rounded-xl bg-[#1554B8] hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Scale className="w-4 h-4" />
                    <span>Sahkan Ketukan</span>
                  </button>

                  {stepResult === 'correct' && (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="px-4 py-2.5 rounded-xl bg-[#081236] hover:bg-[#1554B8] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>
                        {stepIdx + 1 < steps.length
                          ? 'Lanjut Tahap Berikutnya'
                          : 'Selesaikan Persidangan'}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* INTERAKSI 2: PILIHAN PROSEDUR / INTERUPSI / TUNTUTAN / PEMBELAAN */
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-extrabold text-[#0B1741] flex items-start gap-2">
                  <Hand className="w-4 h-4 text-[#1554B8] shrink-0 mt-0.5" />
                  <span>{currentStep.prompt}</span>
                </p>

                <div className="space-y-2">
                  {currentStep.options.map((opt, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isSelected = selectedOption === idx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectChoice(idx)}
                        className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm font-bold flex items-start gap-3 transition-all cursor-pointer ${
                          isSelected
                            ? stepResult === 'correct'
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                              : 'bg-rose-50 border-rose-300 text-rose-950'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-[#1554B8] hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 ${
                            isSelected ? 'bg-[#081236] text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {letter}
                        </span>
                        <span className="leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {stepResult && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                      stepResult === 'correct'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}
                  >
                    <p className="font-extrabold flex items-center gap-1.5">
                      {stepResult === 'correct' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                      <span>
                        {stepResult === 'correct'
                          ? 'Tindakan Sesuai Tata Cara Persidangan!'
                          : 'Belum Sesuai Tata Tertib Persidangan — Coba pilih lagi.'}
                      </span>
                    </p>
                    <p className="leading-relaxed font-medium">
                      {stepResult === 'correct'
                        ? currentStep.successText
                        : currentStep.failHint}
                    </p>
                  </div>
                )}

                {stepResult === 'correct' && (
                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="px-4 py-2.5 rounded-xl bg-[#081236] hover:bg-[#1554B8] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>
                        {stepIdx + 1 < steps.length
                          ? 'Lanjut Tahap Berikutnya'
                          : 'Selesaikan Persidangan'}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
