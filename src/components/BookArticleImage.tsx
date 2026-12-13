'use client';

import React, { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface BookArticleImageProps {
  src: string;
  alt: string;
  caption: string;
  visualGuide: string;
}

const FONT_SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const FONT_MONO = "'Fira Code', 'Consolas', monospace";

function renderBuiltInDiagram(src: string): React.ReactNode | null {
  switch (src) {
    case '/images/books/html-struktur-dasar.webp':
      return (
        <svg
          viewBox="0 0 800 450"
          className="w-full h-full block"
          role="img"
          aria-label="Bagan Struktur Dasar Dokumen HTML"
        >
          <rect width="800" height="450" fill="#081236" />

          {/* Baris Deklarasi DOCTYPE */}
          <rect
            x="40"
            y="22"
            width="720"
            height="38"
            rx="8"
            fill="#1E293B"
            stroke="#FBBF24"
            strokeWidth="2"
          />
          <text
            x="58"
            y="46"
            fill="#FBBF24"
            fontFamily={FONT_MONO}
            fontSize="14"
            fontWeight="bold"
          >
            {'<!DOCTYPE html>'}
          </text>
          <text
            x="215"
            y="46"
            fill="#E2E8F0"
            fontFamily={FONT_SANS}
            fontSize="13"
          >
            Deklarasi wajib standar HTML5 pada baris paling atas
          </text>

          {/* Wadah Utama HTML */}
          <rect
            x="40"
            y="72"
            width="720"
            height="356"
            rx="12"
            fill="#0B1741"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <text
            x="58"
            y="96"
            fill="#38BDF8"
            fontFamily={FONT_MONO}
            fontSize="15"
            fontWeight="bold"
          >
            {'<html>'}
          </text>
          <text
            x="128"
            y="96"
            fill="#94A3B8"
            fontFamily={FONT_SANS}
            fontSize="13"
          >
            Wadah induk yang membungkus seluruh isi halaman web
          </text>

          {/* Bagian HEAD */}
          <rect
            x="64"
            y="112"
            width="672"
            height="80"
            rx="10"
            fill="#132563"
            stroke="#818CF8"
            strokeWidth="1.5"
          />
          <text
            x="82"
            y="136"
            fill="#A5B4FC"
            fontFamily={FONT_MONO}
            fontSize="14"
            fontWeight="bold"
          >
            {'<head>'}
          </text>
          <text
            x="150"
            y="136"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="12.5"
          >
            Ruang informasi di balik layar (tidak muncul di kanvas halaman)
          </text>

          <rect x="82" y="148" width="305" height="32" rx="6" fill="#081236" />
          <text
            x="96"
            y="168"
            fill="#E2E8F0"
            fontFamily={FONT_MONO}
            fontSize="12"
          >
            {'<meta charset="UTF-8" />'}
          </text>

          <rect x="402" y="148" width="316" height="32" rx="6" fill="#081236" />
          <text
            x="416"
            y="168"
            fill="#FDE68A"
            fontFamily={FONT_MONO}
            fontSize="12"
          >
            {'<title>Judul Tab Peramban</title>'}
          </text>

          {/* Bagian BODY */}
          <rect
            x="64"
            y="206"
            width="672"
            height="206"
            rx="10"
            fill="#0E1F52"
            stroke="#1DB954"
            strokeWidth="2"
          />
          <text
            x="82"
            y="230"
            fill="#4ADE80"
            fontFamily={FONT_MONO}
            fontSize="14"
            fontWeight="bold"
          >
            {'<body>'}
          </text>
          <text
            x="150"
            y="230"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="12.5"
          >
            Seluruh area visual yang dilihat dan diklik pengunjung
          </text>

          {/* HEADER */}
          <rect x="82" y="244" width="636" height="44" rx="8" fill="#1554B8" />
          <text
            x="98"
            y="271"
            fill="#FFFFFF"
            fontFamily={FONT_MONO}
            fontSize="14"
            fontWeight="bold"
          >
            {'<header>'}
          </text>
          <text
            x="195"
            y="271"
            fill="#E0F2FE"
            fontFamily={FONT_SANS}
            fontSize="12.5"
          >
            Bagian atas halaman: Logo, judul situs, dan menu navigasi
          </text>

          {/* MAIN */}
          <rect
            x="82"
            y="298"
            width="636"
            height="52"
            rx="8"
            fill="#166534"
            stroke="#4ADE80"
            strokeWidth="1"
          />
          <text
            x="98"
            y="329"
            fill="#86EFAC"
            fontFamily={FONT_MONO}
            fontSize="14"
            fontWeight="bold"
          >
            {'<main>'}
          </text>
          <text
            x="195"
            y="329"
            fill="#DCFCE7"
            fontFamily={FONT_SANS}
            fontSize="12.5"
          >
            Konten inti utama: Artikel, daftar, tabel, gambar, dan formulir
          </text>

          {/* FOOTER */}
          <rect x="82" y="360" width="636" height="40" rx="8" fill="#1E293B" />
          <text
            x="98"
            y="385"
            fill="#FBBF24"
            fontFamily={FONT_MONO}
            fontSize="14"
            fontWeight="bold"
          >
            {'<footer>'}
          </text>
          <text
            x="195"
            y="385"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="12.5"
          >
            Bagian kaki halaman: Hak cipta, kontak, dan tautan pendukung
          </text>
        </svg>
      );

    case '/images/books/html-anatomi-tag.webp':
      return (
        <svg
          viewBox="0 0 800 450"
          className="w-full h-full block"
          role="img"
          aria-label="Anatomi Tag Pembuka, Atribut, dan Tag Penutup"
        >
          <rect width="800" height="450" fill="#081236" />

          <text
            x="400"
            y="44"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="18"
            fontWeight="bold"
          >
            Bedah Satu Baris Elemen HTML Lengkap
          </text>

          {/* Kartu Penjelasan Atas Kiri */}
          <rect x="38" y="68" width="225" height="56" rx="8" fill="#1E3A8A" />
          <text
            x="52"
            y="90"
            fill="#93C5FD"
            fontFamily={FONT_SANS}
            fontSize="13"
            fontWeight="bold"
          >
            1. Tag Pembuka
          </text>
          <text
            x="52"
            y="110"
            fill="#E2E8F0"
            fontFamily={FONT_SANS}
            fontSize="11.5"
          >
            Menandai awal elemen judul
          </text>
          <line
            x1="88"
            y1="124"
            x2="88"
            y2="164"
            stroke="#60A5FA"
            strokeWidth="2"
          />

          {/* Kartu Penjelasan Atas Kanan */}
          <rect x="462" y="68" width="295" height="56" rx="8" fill="#064E3B" />
          <text
            x="476"
            y="90"
            fill="#6EE7B7"
            fontFamily={FONT_SANS}
            fontSize="13"
            fontWeight="bold"
          >
            3. Isi Konten (Content)
          </text>
          <text
            x="476"
            y="110"
            fill="#E2E8F0"
            fontFamily={FONT_SANS}
            fontSize="11.5"
          >
            Teks atau elemen yang tampil di layar
          </text>
          <line
            x1="566"
            y1="124"
            x2="566"
            y2="164"
            stroke="#34D399"
            strokeWidth="2"
          />

          {/* Bar Utama Kode */}
          <rect
            x="36"
            y="154"
            width="728"
            height="76"
            rx="14"
            fill="#0F1B4C"
            stroke="#334155"
            strokeWidth="2"
          />

          {/* <h1 */}
          <rect x="52" y="168" width="68" height="48" rx="8" fill="#1D4ED8" />
          <text
            x="86"
            y="198"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={FONT_MONO}
            fontSize="18"
            fontWeight="bold"
          >
            {'<h1'}
          </text>

          {/* Atribut */}
          <rect
            x="130"
            y="168"
            width="310"
            height="48"
            rx="8"
            fill="#78350F"
            stroke="#FBBF24"
            strokeWidth="1.5"
          />
          <text
            x="285"
            y="198"
            textAnchor="middle"
            fill="#FDE68A"
            fontFamily={FONT_MONO}
            fontSize="15.5"
            fontWeight="bold"
          >
            {'id="judul" class="utama"'}
          </text>

          {/* > */}
          <rect x="446" y="168" width="24" height="48" rx="6" fill="#1D4ED8" />
          <text
            x="458"
            y="198"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={FONT_MONO}
            fontSize="18"
            fontWeight="bold"
          >
            {'>'}
          </text>

          {/* Konten */}
          <rect
            x="480"
            y="168"
            width="174"
            height="48"
            rx="8"
            fill="#065F46"
            stroke="#34D399"
            strokeWidth="1.5"
          />
          <text
            x="567"
            y="198"
            textAnchor="middle"
            fill="#A7F3D0"
            fontFamily={FONT_SANS}
            fontSize="16"
            fontWeight="bold"
          >
            Halo Nusantara
          </text>

          {/* </h1> */}
          <rect
            x="664"
            y="168"
            width="84"
            height="48"
            rx="8"
            fill="#9F1239"
            stroke="#FB7185"
            strokeWidth="1.5"
          />
          <text
            x="706"
            y="198"
            textAnchor="middle"
            fill="#FECDD3"
            fontFamily={FONT_MONO}
            fontSize="18"
            fontWeight="bold"
          >
            {'</h1>'}
          </text>

          {/* Kartu Penjelasan Bawah Kiri */}
          <line
            x1="285"
            y1="218"
            x2="285"
            y2="274"
            stroke="#FBBF24"
            strokeWidth="2"
          />
          <rect
            x="95"
            y="274"
            width="365"
            height="68"
            rx="8"
            fill="#451A03"
            stroke="#F59E0B"
            strokeWidth="1.2"
          />
          <text
            x="112"
            y="298"
            fill="#FBBF24"
            fontFamily={FONT_SANS}
            fontSize="13"
            fontWeight="bold"
          >
            2. Atribut &amp; Nilai (nama=&quot;nilai&quot;)
          </text>
          <text
            x="112"
            y="320"
            fill="#FDE68A"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            Memberi identitas unik (id) atau nama kelompok gaya (class)
          </text>

          {/* Kartu Penjelasan Bawah Kanan */}
          <line
            x1="706"
            y1="218"
            x2="706"
            y2="274"
            stroke="#FB7185"
            strokeWidth="2"
          />
          <rect
            x="492"
            y="274"
            width="270"
            height="68"
            rx="8"
            fill="#4C0519"
            stroke="#F43F5E"
            strokeWidth="1.2"
          />
          <text
            x="508"
            y="298"
            fill="#FDA4AF"
            fontFamily={FONT_SANS}
            fontSize="13"
            fontWeight="bold"
          >
            4. Tag Penutup
          </text>
          <text
            x="508"
            y="320"
            fill="#FFE4E6"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            Diawali garis miring (/) mengakhiri elemen
          </text>

          {/* Catatan Bawah */}
          <rect x="38" y="374" width="724" height="42" rx="8" fill="#0F172A" />
          <text
            x="400"
            y="400"
            textAnchor="middle"
            fill="#94A3B8"
            fontFamily={FONT_SANS}
            fontSize="12.5"
          >
            Catatan: Tag kosong seperti {'<br>'}, {'<hr>'}, dan {'<img>'} ditulis tunggal tanpa tag penutup.
          </text>
        </svg>
      );

    case '/images/books/css-box-model.webp':
      return (
        <svg
          viewBox="0 0 800 450"
          className="w-full h-full block"
          role="img"
          aria-label="Diagram Empat Lapisan CSS Box Model"
        >
          <rect width="800" height="450" fill="#081236" />

          {/* Lapisan 1: MARGIN */}
          <rect
            x="36"
            y="28"
            width="450"
            height="394"
            rx="14"
            fill="#1E1B4B"
            stroke="#FBBF24"
            strokeWidth="2.5"
            strokeDasharray="8 6"
          />
          <text
            x="54"
            y="54"
            fill="#FBBF24"
            fontFamily={FONT_SANS}
            fontSize="13.5"
            fontWeight="bold"
          >
            MARGIN
          </text>
          <text
            x="120"
            y="54"
            fill="#FDE68A"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            Ruang kosong di luar kotak
          </text>

          {/* Lapisan 2: BORDER */}
          <rect
            x="74"
            y="72"
            width="374"
            height="318"
            rx="12"
            fill="#1E3A8A"
            stroke="#38BDF8"
            strokeWidth="4"
          />
          <text
            x="92"
            y="98"
            fill="#38BDF8"
            fontFamily={FONT_SANS}
            fontSize="13.5"
            fontWeight="bold"
          >
            BORDER
          </text>
          <text
            x="158"
            y="98"
            fill="#E0F2FE"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            Garis bingkai pembatas
          </text>

          {/* Lapisan 3: PADDING */}
          <rect
            x="112"
            y="116"
            width="298"
            height="240"
            rx="10"
            fill="#065F46"
            stroke="#34D399"
            strokeWidth="2"
          />
          <text
            x="130"
            y="142"
            fill="#6EE7B7"
            fontFamily={FONT_SANS}
            fontSize="13.5"
            fontWeight="bold"
          >
            PADDING
          </text>
          <text
            x="202"
            y="142"
            fill="#D1FAE5"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            Jarak napas bagian dalam
          </text>

          {/* Lapisan 4: CONTENT */}
          <rect
            x="150"
            y="162"
            width="222"
            height="156"
            rx="8"
            fill="#0B1741"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <text
            x="261"
            y="234"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="17"
            fontWeight="bold"
          >
            CONTENT
          </text>
          <text
            x="261"
            y="258"
            textAnchor="middle"
            fill="#93C5FD"
            fontFamily={FONT_SANS}
            fontSize="12.5"
          >
            Teks • Gambar • Tombol
          </text>

          {/* Panel Keterangan Kanan */}
          <text
            x="510"
            y="48"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="14.5"
            fontWeight="bold"
          >
            Susunan Dari Dalam ke Luar:
          </text>

          <rect
            x="510"
            y="66"
            width="254"
            height="76"
            rx="8"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
          <text
            x="524"
            y="90"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="13"
            fontWeight="bold"
          >
            1. Content (Isi Utama)
          </text>
          <text
            x="524"
            y="112"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="11.5"
          >
            Area tempat teks atau gambar tampil.
          </text>

          <rect
            x="510"
            y="154"
            width="254"
            height="76"
            rx="8"
            fill="#0F172A"
            stroke="#34D399"
            strokeWidth="1.2"
          />
          <text
            x="524"
            y="178"
            fill="#6EE7B7"
            fontFamily={FONT_SANS}
            fontSize="13"
            fontWeight="bold"
          >
            2. Padding (Jarak Dalam)
          </text>
          <text
            x="524"
            y="200"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="11.5"
          >
            Memberi ruang antara isi dan bingkai.
          </text>

          <rect
            x="510"
            y="242"
            width="254"
            height="76"
            rx="8"
            fill="#0F172A"
            stroke="#38BDF8"
            strokeWidth="1.2"
          />
          <text
            x="524"
            y="266"
            fill="#38BDF8"
            fontFamily={FONT_SANS}
            fontSize="13"
            fontWeight="bold"
          >
            3. Border (Garis Tepi)
          </text>
          <text
            x="524"
            y="288"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="11.5"
          >
            Bingkai mengelilingi area padding.
          </text>

          <rect
            x="510"
            y="330"
            width="254"
            height="76"
            rx="8"
            fill="#0F172A"
            stroke="#FBBF24"
            strokeWidth="1.2"
          />
          <text
            x="524"
            y="354"
            fill="#FBBF24"
            fontFamily={FONT_SANS}
            fontSize="13"
            fontWeight="bold"
          >
            4. Margin (Jarak Luar)
          </text>
          <text
            x="524"
            y="376"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="11.5"
          >
            Mendorong elemen lain agar tidak nempel.
          </text>
        </svg>
      );

    case '/images/books/js-alur-interaksi.webp':
      return (
        <svg
          viewBox="0 0 800 450"
          className="w-full h-full block"
          role="img"
          aria-label="Alur Eksekusi Logika JavaScript"
        >
          <rect width="800" height="450" fill="#081236" />

          <text
            x="400"
            y="48"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="18"
            fontWeight="bold"
          >
            Alur Eksekusi Logika JavaScript di Peramban
          </text>

          {/* Tahap 1 */}
          <rect
            x="40"
            y="84"
            width="216"
            height="270"
            rx="12"
            fill="#0F1F54"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <rect x="58" y="102" width="84" height="24" rx="12" fill="#0284C7" />
          <text
            x="100"
            y="118"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="11"
            fontWeight="bold"
          >
            TAHAP 1
          </text>
          <text
            x="58"
            y="150"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="15"
            fontWeight="bold"
          >
            Pemicu &amp; Input
          </text>
          <rect x="58" y="170" width="180" height="54" rx="8" fill="#1E293B" />
          <rect x="74" y="183" width="148" height="28" rx="6" fill="#1DB954" />
          <text
            x="148"
            y="202"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="12"
            fontWeight="bold"
          >
            Klik Tombol Hitung
          </text>
          <text
            x="58"
            y="252"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            Pengguna menekan tombol
          </text>
          <text
            x="58"
            y="272"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            atau mengisi data pada
          </text>
          <text
            x="58"
            y="292"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            elemen halaman HTML.
          </text>

          {/* Panah 1 -> 2 */}
          <line
            x1="262"
            y1="218"
            x2="286"
            y2="218"
            stroke="#38BDF8"
            strokeWidth="3"
          />
          <polygon points="284,211 296,218 284,225" fill="#38BDF8" />

          {/* Tahap 2 */}
          <rect
            x="296"
            y="84"
            width="216"
            height="270"
            rx="12"
            fill="#0F1F54"
            stroke="#FBBF24"
            strokeWidth="2"
          />
          <rect x="314" y="102" width="84" height="24" rx="12" fill="#D97706" />
          <text
            x="356"
            y="118"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="11"
            fontWeight="bold"
          >
            TAHAP 2
          </text>
          <text
            x="314"
            y="150"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="15"
            fontWeight="bold"
          >
            Proses Logika JS
          </text>
          <rect x="314" y="170" width="180" height="66" rx="8" fill="#081236" />
          <text
            x="324"
            y="190"
            fill="#FDE68A"
            fontFamily={FONT_MONO}
            fontSize="11.5"
          >
            {'if (skor >= 75) {'}
          </text>
          <text
            x="324"
            y="208"
            fill="#6EE7B7"
            fontFamily={FONT_MONO}
            fontSize="11.5"
          >
            {'  return "Lulus";'}
          </text>
          <text
            x="324"
            y="226"
            fill="#FDE68A"
            fontFamily={FONT_MONO}
            fontSize="11.5"
          >
            {'}'}
          </text>
          <text
            x="314"
            y="262"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            Fungsi memeriksa syarat,
          </text>
          <text
            x="314"
            y="282"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            menghitung variabel, dan
          </text>
          <text
            x="314"
            y="302"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            mengolah array data.
          </text>

          {/* Panah 2 -> 3 */}
          <line
            x1="518"
            y1="218"
            x2="542"
            y2="218"
            stroke="#4ADE80"
            strokeWidth="3"
          />
          <polygon points="540,211 552,218 540,225" fill="#4ADE80" />

          {/* Tahap 3 */}
          <rect
            x="552"
            y="84"
            width="208"
            height="270"
            rx="12"
            fill="#0F1F54"
            stroke="#4ADE80"
            strokeWidth="2"
          />
          <rect x="570" y="102" width="84" height="24" rx="12" fill="#15803D" />
          <text
            x="612"
            y="118"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="11"
            fontWeight="bold"
          >
            TAHAP 3
          </text>
          <text
            x="570"
            y="150"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="15"
            fontWeight="bold"
          >
            Hasil &amp; Tampilan
          </text>
          <rect x="570" y="170" width="172" height="54" rx="8" fill="#064E3B" />
          <text
            x="582"
            y="202"
            fill="#A7F3D0"
            fontFamily={FONT_MONO}
            fontSize="12.5"
            fontWeight="bold"
          >
            {'> Status: Lulus!'}
          </text>
          <text
            x="570"
            y="252"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            Hasil tercetak di konsol
          </text>
          <text
            x="570"
            y="272"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            atau langsung memperbarui
          </text>
          <text
            x="570"
            y="292"
            fill="#CBD5E1"
            fontFamily={FONT_SANS}
            fontSize="12"
          >
            teks di layar pengguna.
          </text>

          {/* Bar Tips Bawah */}
          <rect x="40" y="378" width="720" height="40" rx="8" fill="#11225E" />
          <text
            x="400"
            y="403"
            textAnchor="middle"
            fill="#93C5FD"
            fontFamily={FONT_SANS}
            fontSize="12.5"
          >
            Tips: Perintah console.log() membantu memantau isi variabel di tiap langkah program.
          </text>
        </svg>
      );

    case '/images/books/landing-page-wireframe.webp':
      return (
        <svg
          viewBox="0 0 800 450"
          className="w-full h-full block"
          role="img"
          aria-label="Struktur Tata Letak Landing Page Website"
        >
          <rect width="800" height="450" fill="#081236" />

          {/* Bingkai Jendela Browser Kiri */}
          <rect
            x="44"
            y="24"
            width="456"
            height="402"
            rx="12"
            fill="#F1F5F9"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <path
            d="M44 36 C44 29 49 24 56 24 L488 24 C495 24 500 29 500 36 L500 54 L44 54 Z"
            fill="#CBD5E1"
          />
          <circle cx="64" cy="39" r="5" fill="#EF4444" />
          <circle cx="80" cy="39" r="5" fill="#F59E0B" />
          <circle cx="96" cy="39" r="5" fill="#10B981" />
          <rect x="120" y="31" width="240" height="16" rx="4" fill="#FFFFFF" />
          <text
            x="240"
            y="42"
            textAnchor="middle"
            fill="#475569"
            fontFamily={FONT_MONO}
            fontSize="10"
          >
            jelajah-nusantara.id
          </text>

          {/* Bagian 1: Navbar */}
          <rect x="60" y="64" width="424" height="36" rx="6" fill="#081236" />
          <text
            x="74"
            y="86"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="12"
            fontWeight="bold"
          >
            Jelajah Nusantara
          </text>
          <text
            x="470"
            y="86"
            textAnchor="end"
            fill="#93C5FD"
            fontFamily={FONT_SANS}
            fontSize="11"
          >
            Paket • Jadwal • Pesan
          </text>

          {/* Bagian 2: Hero Section */}
          <rect x="60" y="108" width="424" height="84" rx="6" fill="#1554B8" />
          <text
            x="76"
            y="138"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="15"
            fontWeight="bold"
          >
            Eksplorasi Keindahan Nusantara
          </text>
          <text
            x="76"
            y="160"
            fill="#E0F2FE"
            fontFamily={FONT_SANS}
            fontSize="11.5"
          >
            Paket perjalanan edukasi dan budaya bersama pemandu lokal.
          </text>

          {/* Bagian 3: Konten & Tabel */}
          <rect
            x="60"
            y="200"
            width="424"
            height="104"
            rx="6"
            fill="#FFFFFF"
            stroke="#CBD5E1"
          />
          <text
            x="76"
            y="222"
            fill="#0B1741"
            fontFamily={FONT_SANS}
            fontSize="12.5"
            fontWeight="bold"
          >
            Fasilitas &amp; Jadwal Keberangkatan
          </text>
          <rect x="76" y="232" width="392" height="22" rx="3" fill="#0B1741" />
          <text
            x="86"
            y="247"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="10.5"
            fontWeight="bold"
          >
            Destinasi                    Durasi                    Biaya/Orang
          </text>
          <rect x="76" y="256" width="392" height="24" rx="3" fill="#F8FAFC" />
          <text
            x="86"
            y="272"
            fill="#334155"
            fontFamily={FONT_SANS}
            fontSize="10.5"
          >
            Raja Ampat                 4 Hari                    Rp 1.500.000
          </text>

          {/* Bagian 4: Formulir & JS */}
          <rect
            x="60"
            y="312"
            width="424"
            height="98"
            rx="6"
            fill="#FFFFFF"
            stroke="#CBD5E1"
          />
          <text
            x="76"
            y="334"
            fill="#0B1741"
            fontFamily={FONT_SANS}
            fontSize="12.5"
            fontWeight="bold"
          >
            Formulir Reservasi Wisata
          </text>
          <rect
            x="76"
            y="346"
            width="150"
            height="28"
            rx="5"
            fill="#F8FAFC"
            stroke="#94A3B8"
          />
          <text
            x="86"
            y="364"
            fill="#64748B"
            fontFamily={FONT_SANS}
            fontSize="10.5"
          >
            Nama Pemesan
          </text>
          <rect
            x="234"
            y="346"
            width="52"
            height="28"
            rx="5"
            fill="#F8FAFC"
            stroke="#94A3B8"
          />
          <text
            x="260"
            y="364"
            textAnchor="middle"
            fill="#0F172A"
            fontFamily={FONT_SANS}
            fontSize="11"
          >
            2
          </text>
          <rect x="294" y="346" width="174" height="28" rx="6" fill="#1DB954" />
          <text
            x="381"
            y="364"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={FONT_SANS}
            fontSize="11"
            fontWeight="bold"
          >
            Hitung &amp; Pesan
          </text>
          <text
            x="76"
            y="394"
            fill="#065F46"
            fontFamily={FONT_SANS}
            fontSize="10.5"
            fontWeight="bold"
          >
            Total 2 tiket: Rp 3.000.000 (Dihitung otomatis oleh JS)
          </text>

          {/* Label Penunjuk Kanan */}
          <line x1="484" y1="82" x2="528" y2="82" stroke="#38BDF8" strokeWidth="2" />
          <rect x="528" y="54" width="234" height="54" rx="8" fill="#11225E" />
          <text x="540" y="76" fill="#38BDF8" fontFamily={FONT_SANS} fontSize="12" fontWeight="bold">
            1. Navbar (HTML + CSS Flex)
          </text>
          <text x="540" y="96" fill="#CBD5E1" fontFamily={FONT_SANS} fontSize="11">
            Logo kiri &amp; menu navigasi kanan
          </text>

          <line x1="484" y1="150" x2="528" y2="150" stroke="#818CF8" strokeWidth="2" />
          <rect x="528" y="122" width="234" height="54" rx="8" fill="#11225E" />
          <text x="540" y="144" fill="#A5B4FC" fontFamily={FONT_SANS} fontSize="12" fontWeight="bold">
            2. Hero Banner (HTML + CSS)
          </text>
          <text x="540" y="164" fill="#CBD5E1" fontFamily={FONT_SANS} fontSize="11">
            Judul utama &amp; ringkasan penawaran
          </text>

          <line x1="484" y1="252" x2="528" y2="252" stroke="#FBBF24" strokeWidth="2" />
          <rect x="528" y="224" width="234" height="54" rx="8" fill="#11225E" />
          <text x="540" y="246" fill="#FBBF24" fontFamily={FONT_SANS} fontSize="12" fontWeight="bold">
            3. Konten &amp; Tabel (HTML)
          </text>
          <text x="540" y="266" fill="#CBD5E1" fontFamily={FONT_SANS} fontSize="11">
            Daftar fasilitas &amp; jadwal paket
          </text>

          <line x1="484" y1="360" x2="528" y2="360" stroke="#4ADE80" strokeWidth="2" />
          <rect x="528" y="332" width="234" height="54" rx="8" fill="#11225E" />
          <text x="540" y="354" fill="#4ADE80" fontFamily={FONT_SANS} fontSize="12" fontWeight="bold">
            4. Form Interaktif (HTML + JS)
          </text>
          <text x="540" y="374" fill="#CBD5E1" fontFamily={FONT_SANS} fontSize="11">
            Hitung total tiket saat tombol diklik
          </text>
        </svg>
      );

    default:
      return null;
  }
}

export default function BookArticleImage({
  src,
  alt,
  caption,
  visualGuide,
}: BookArticleImageProps) {
  const [hasError, setHasError] = useState(false);
  const builtInSvg = renderBuiltInDiagram(src);

  return (
    <figure className="my-5 rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden shadow-xs">
      {builtInSvg ? (
        <div className="aspect-video w-full bg-[#081236] overflow-hidden">
          {builtInSvg}
        </div>
      ) : !hasError ? (
        <div className="aspect-video w-full bg-slate-100 overflow-hidden">
          <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="aspect-video w-full bg-linear-to-br from-[#081236] via-[#0F215C] to-[#162D7A] text-white p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 text-sky-200">
              <ImageIcon className="w-3.5 h-3.5" />
              Slot Ilustrasi Artikel
            </span>
            <span className="text-[11px] font-mono text-emerald-300 bg-black/30 px-2.5 py-1 rounded-md">
              public{src}
            </span>
          </div>

          <div className="my-auto py-2">
            <p className="text-sm sm:text-base font-bold text-white">{alt}</p>
            <p className="mt-1.5 text-xs sm:text-sm text-sky-100/90 leading-relaxed">
              {visualGuide}
            </p>
          </div>

          <div className="text-[11px] text-sky-200/80 border-t border-white/15 pt-2 flex items-center justify-between">
            <span>Rekomendasi ukuran: 1200 x 675 piksel</span>
            <span>Format: .webp</span>
          </div>
        </div>
      )}

      <figcaption className="px-4 py-2.5 text-xs text-slate-600 bg-white border-t border-slate-100 leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
}