import asyncio
from pathlib import Path
import edge_tts

VOICE = "id-ID-GadisNeural"
RATE = "-4%"

OUTPUT_DIR = Path("public/audio/materi")

CHAPTER_SCRIPTS = {
    "nus-01": (
        "Halo, selamat datang di Bab 1 Literasi Nusantara: Geografi Kepulauan dan Jalur Rempah. "
        "Indonesia berada di posisi silang dunia karena diapit dua benua, yaitu Asia dan Australia, "
        "serta dua samudra, yaitu Hindia dan Pasifik. Berdasarkan penelaahan Badan Informasi Geospasial "
        "pada tahun 2024, Indonesia memiliki 17.380 pulau yang bernama dan berkoordinat. "
        "Sejak berabad-abad lalu, posisi ini menjadikan pelabuhan Nusantara sebagai titik temu pedagang dari berbagai bangsa. "
        "Komoditas utama seperti cengkih dan pala dari Maluku, lada dari Sumatra, serta beras dari Jawa membentuk "
        "jaringan perdagangan yang kita kenal sebagai Jalur Rempah. Dari pertemuan itu, lahir pertukaran bahasa, kuliner, "
        "dan pengetahuan bahari di seluruh kepulauan. Silakan buka kartu eksplorasi di bawah, lalu kerjakan dua soal cek pemahaman."
    ),
    "nus-02": (
        "Halo, selamat datang di Bab 2: Ragam Bahasa dan Aksara Daerah. Tahukah kamu bahwa menurut pemetaan "
        "Badan Pengembangan dan Pembinaan Bahasa Kemendikdasmen, Indonesia memiliki 718 bahasa daerah yang tersebar "
        "dari Sumatra hingga Papua? Angka ini menempatkan Indonesia sebagai negara dengan jumlah bahasa terbanyak kedua di dunia. "
        "Bahasa Indonesia hadir sebagai bahasa persatuan yang menjembatani komunikasi antarsuku, sedangkan bahasa daerah menyimpan "
        "pengetahuan lokal, cerita rakyat, dan identitas masyarakat. Selain bahasa lisan, leluhur kita juga mewariskan aksara tradisional "
        "seperti Hanacaraka di Jawa, Aksara Sunda, Aksara Bali, Aksara Lontara di Sulawesi Selatan, serta Surat Batak di Sumatra. "
        "Mari kita simak contoh aksara pada kartu eksplorasi dan lanjutkan ke soal pemahaman."
    ),
    "nus-03": (
        "Halo, selamat datang di Bab 3: Kearifan Lokal dan Harmoni Alam. Jauh sebelum istilah keberlanjutan lingkungan dikenal luas, "
        "masyarakat adat di Nusantara telah menyusun aturan untuk menjaga keseimbangan alam dan kerukunan sosial. "
        "Di Bali, ada Subak, sistem pengairan sawah berbasis gotong royong yang diakui UNESCO sebagai Warisan Budaya Dunia sejak tahun 2012 "
        "karena mencerminkan filosofi Tri Hita Karana. Di Maluku dan Papua, tradisi Sasi mengatur larangan sementara pengambilan hasil laut "
        "atau hutan agar ekosistem dapat pulih. Ada pula rumah Honai di pegunungan Papua yang dirancang melingkar untuk menahan hawa dingin, "
        "serta Mapalus di Minahasa sebagai semangat tolong-menolong. Yuk jelajahi tiap contohnya lalu uji pemahamanmu."
    ),
    "nus-04": (
        "Halo, selamat datang di Bab 4: Seni Pertunjukan dan Kuliner Nusantara. Di Indonesia, seni dan makanan bukan sekadar hiburan "
        "atau santapan, melainkan sarana menyimpan nilai moral dan sejarah. Banyak warisan budaya Indonesia telah diakui UNESCO, "
        "mulai dari batik, wayang, angklung, Tari Saman dari Aceh, gamelan, pencak silat, jamu, hingga kebaya. "
        "Dari sisi kuliner, kekayaan rempah melahirkan hidangan ikonik seperti rendang dari Sumatra Barat, gudeg dari Yogyakarta, "
        "pempek dari Palembang, serta papeda berbahan sagu sebagai pangan pokok lestari di Maluku dan Papua. "
        "Mari eksplorasi filosofi tiap karya dan selesaikan dua soal evaluasi."
    ),
    "nus-05": (
        "Halo, selamat datang di Bab 5: Jejak Kerajaan Hindu-Buddha di Nusantara. Babak sejarah tertulis di Indonesia dimulai dari "
        "penemuan Prasasti Yupa di Kerajaan Kutai, tepi Sungai Mahakam, Kalimantan Timur, sekitar abad ke-4 atau ke-5 Masehi. "
        "Prasasti tersebut mengisahkan kemakmuran Raja Mulawarman yang mempersembahkan dua puluh ribu ekor sapi bagi kaum Brahmana. "
        "Bergeser ke Sumatra Selatan, Kerajaan Sriwijaya meninggalkan Prasasti Kedukan Bukit bertahun 682 Masehi yang ditulis dengan "
        "aksara Pallawa dan bahasa Melayu Kuno sebagai bukti kekuatan bahari besar. Di Jawa Tengah, Dinasti Syailendra membangun "
        "Candi Borobudur pada abad ke-8 hingga ke-9 Masehi, dan bersama Candi Prambanan keduanya masuk daftar Warisan Budaya Dunia UNESCO "
        "sejak 1991. Puncak penyatuan wilayah berlanjut pada Kerajaan Majapahit yang didirikan Raden Wijaya tahun 1293 Masehi, "
        "dengan tokoh patih Gajah Mada yang terkenal lewat Sumpah Palapa. Mari periksa lini masa pada kartu eksplorasi dan kerjakan kuis."
    ),
    "nus-06": (
        "Halo, selamat datang di Bab 6: Kesultanan Maritim dan Akulturasi Budaya Islam. Perdagangan maritim kembali membawa perubahan besar "
        "sejak abad ke-13 Masehi. Di pesisir utara Sumatra, Kesultanan Samudera Pasai muncul sebagai kerajaan Islam pertama di Indonesia "
        "dengan tokoh Sultan Malik al-Saleh yang batu nisannya berangka tahun 1297. Di Pulau Jawa, Kesultanan Demak berdiri pada akhir abad ke-15 "
        "di bawah kepemimpinan Raden Patah dan berperan besar bersama Wali Songo. Penyebaran Islam di Nusantara berlangsung melalui pendekatan akulturasi, "
        "yakni memadukan ajaran Islam dengan tradisi lokal. Contohnya tampak pada atap tumpang tiga masjid kuno yang menyerupai struktur lokal "
        "dan bangunan Masjid Menara Kudus yang dibangun pada masa Sunan Kudus. Dari Banten, Gowa-Tallo, hingga Ternate dan Tidore, "
        "jaringan kesultanan ini memperkuat hubungan dagang kepulauan. Mari pelajari kartu eksplorasi dan uji pemahamanmu."
    ),
    "nus-07": (
        "Halo, selamat datang di Bab 7: Pergerakan Nasional dan Sumpah Pemuda. Memasuki abad ke-20, perjuangan bangsa Indonesia bergeser "
        "menuju organisasi modern, pendidikan, dan kekuatan gagasan. Tonggak pentingnya diawali berdirinya Budi Utomo pada 20 Mei 1908. "
        "Di bidang pendidikan, Ki Hajar Dewantara mendirikan Perguruan Nasional Taman Siswa pada 3 Juli 1922 di Yogyakarta agar rakyat luas "
        "memperoleh akses belajar. Puncak kesadaran persatuan terjadi pada Kongres Pemuda Kedua tanggal 28 Oktober 1928 di Gedung Indonesische "
        "Clubhuis Kramat 106, yang kini menjadi Museum Sumpah Pemuda. Di bawah pimpinan Soegondo Djojopoespito, para pemuda mengucapkan ikrar "
        "bertumpah darah satu, berbangsa satu, dan menjunjung bahasa persatuan, bahasa Indonesia, diiringi alunan biola lagu Indonesia Raya "
        "oleh Wage Rudolf Supratman. Mari pelajari kronologi peristiwanya dan kerjakan soal cek pemahaman."
    ),
    "nus-08": (
        "Halo, selamat datang di bab penutup, Bab 8: Bhinneka Tunggal Ika dan Literasi Kebangsaan. Semboyan negara kita berasal dari "
        "Kakawin Sutasoma karya Mpu Tantular yang ditulis pada akhir abad ke-14 di masa Majapahit. Ungkapan utuhnya berbunyi "
        "Bhinneka Tunggal Ika tan hana dharma mangrwa, yang pada awalnya mengajarkan kerukunan antarumat Hindu Siwa dan Buddha, "
        "lalu meluas menjadi semangat persatuan atas seluruh keragaman Indonesia. Di era digital, literasi Nusantara berarti mampu menjaga etika "
        "saat berinteraksi lintas daerah, memeriksa kebenaran informasi budaya sebelum membagikannya, serta memanfaatkan teknologi untuk "
        "mendokumentasikan sejarah dan bahasa lokal. Selamat telah sampai di bab terakhir. Selesaikan dua soal evaluasi dan buka Ekspedisi Nusantara "
        "untuk mempraktikkan pemahamanmu."
    ),
}


async def generate_one(file_id: str, text: str) -> None:
    out_path = OUTPUT_DIR / f"{file_id}.mp3"
    for attempt in range(1, 4):
        try:
            communicate = edge_tts.Communicate(text=text, voice=VOICE, rate=RATE)
            await communicate.save(str(out_path))
            size_kb = out_path.stat().st_size / 1024
            print(f"[OK] {out_path} ({size_kb:.1f} KB)")
            return
        except Exception as err:
            if attempt == 3:
                raise RuntimeError(f"Gagal membuat {file_id}.mp3 setelah 3 percobaan: {err}") from err
            print(f"[ULANG {attempt}] {file_id}.mp3 gagal sementara: {err}")
            await asyncio.sleep(2)


async def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for file_id, text in CHAPTER_SCRIPTS.items():
        await generate_one(file_id, text)
    print("Selesai membuat 8 file audio Literasi Nusantara.")


if __name__ == "__main__":
    asyncio.run(main())