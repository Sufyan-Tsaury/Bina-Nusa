import asyncio
import os
import edge_tts

VOICE = "id-ID-GadisNeural"
RATE = "-4%"
OUTPUT_DIR = "public/audio/materi"

SCRIPTS: dict[str, str] = {
    "hukum-kuhp-1": (
        "Selamat datang di Modul 1 K U H P, Bab 1: Pengantar Hukum Pidana dan Asas Legalitas. "
        "Hukum pidana adalah aturan hukum yang menentukan perbuatan apa saja yang dilarang karena merugikan kepentingan umum, "
        "disertai ancaman sanksi pidana bagi pelanggarnya. "
        "Di Indonesia, induk hukum pidana diatur dalam Kitab Undang-Undang Hukum Pidana, termasuk pembaruannya dalam Undang-Undang Nomor 1 Tahun 2023. "
        "Prinsip paling penting dalam K U H P adalah Asas Legalitas: seseorang tidak boleh dipidana kecuali sudah ada undang-undang yang melarang perbuatan tersebut sebelum dilakukan. "
        "Berbeda dengan hukum perdata yang bersifat pribadi, perkara pidana menyangkut ketertiban umum sehingga negara melalui Jaksa Penuntut Umum turun langsung menuntut pelaku."
    ),
    "hukum-kuhp-2": (
        "Modul 1 K U H P, Bab 2: Unsur Tindak Pidana dan Pertanggungjawaban. "
        "Dalam hukum pidana berlaku asas Tiada Pidana Tanpa Kesalahan. "
        "Hakim memeriksa dua unsur utama. Pertama, unsur objektif atau actus reus, yaitu wujud perbuatan nyata yang melanggar undang-undang. "
        "Kedua, unsur subjektif atau mens rea, yaitu sikap batin pelaku, apakah dilakukan dengan kesengajaan atau karena kelalaian. "
        "K U H P juga mengenal alasan penghapus pidana, seperti pembelaan terpaksa yang seimbang saat melindungi nyawa dari serangan mendadak."
    ),
    "hukum-kuhp-3": (
        "Modul 1 K U H P, Bab 3: Ragam Tindak Pidana Umum di Masyarakat. "
        "Mari kenali beberapa tindak pidana yang sering ditemui sehari-hari. "
        "Pertama, pencurian, yaitu mengambil barang milik orang lain tanpa izin dengan maksud dimiliki secara melawan hukum. "
        "Kedua, penipuan, yaitu memakai nama palsu atau tipu muslihat agar korban menyerahkan uang atau barang. "
        "Ketiga, penganiayaan yang sengaja menimbulkan rasa sakit atau luka, serta perusakan barang dan fasilitas umum. "
        "Keempat, pencemaran nama baik atau fitnah, yakni menuduh orang lain tanpa bukti di muka umum. "
        "Semua kasus ini bisa kamu praktikkan langsung pada simulasi Sidang Kasus K U H P."
    ),
    "hukum-kuhp-4": (
        "Modul 1 K U H P, Bab 4: Alur Peradilan Pidana dan Jenis Sanksi. "
        "Proses peradilan pidana dimulai dari laporan ke Kepolisian untuk penyelidikan dan penyidikan guna mengumpulkan minimal dua alat bukti sah. "
        "Selanjutnya, Jaksa Penuntut Umum menyusun dakwaan dan membawa perkara ke Pengadilan Negeri. "
        "Di persidangan, Hakim memeriksa bukti, saksi, dakwaan, dan pembelaan terdakwa berdasarkan asas praduga tak bersalah sebelum mengetok palu vonis. "
        "Jenis sanksi pidana mencakup pidana pokok seperti penjara, denda, serta pidana pengawasan atau kerja sosial, dan mendorong keadilan restoratif bagi pemulihan korban."
    ),
    "hukum-kuhper-1": (
        "Selamat datang di Modul 2 K U H Perdata, Bab 1: Pengantar dan Sistematika K U H Perdata. "
        "Hukum perdata adalah hukum privat yang mengatur hak, kewajiban, harta benda, dan perjanjian antarindividu. "
        "Inisiatif gugatan perdata berada di tangan pihak yang dirugikan, yaitu Penggugat. "
        "K U H Perdata tersusun dalam empat buku utama: Buku Satu tentang Orang, Buku Dua tentang Benda dan waris, "
        "Buku Tiga tentang Perikatan dan perjanjian, serta Buku Empat tentang Pembuktian dan daluwarsa."
    ),
    "hukum-kuhper-2": (
        "Modul 2 K U H Perdata, Bab 2: Syarat Sah Perjanjian Pasal 1320 dan Asas Pacta Sunt Servanda. "
        "Agar suatu perjanjian sah secara hukum, harus terpenuhi empat syarat. "
        "Dua syarat subjektif adalah sepakat tanpa paksaan dan cakap hukum. Jika dilanggar, misalnya dilakukan anak di bawah umur tanpa izin wali, perjanjian dapat dibatalkan. "
        "Dua syarat objektif adalah objek yang jelas dan sebab yang halal. Jika dilanggar, perjanjian batal demi hukum. "
        "Saat keempat syarat terpenuhi, berlakulah asas Pacta Sunt Servanda di Pasal 1338: perjanjian sah mengikat kuat seperti undang-undang bagi kedua pihak."
    ),
    "hukum-kuhper-3": (
        "Modul 2 K U H Perdata, Bab 3: Wanprestasi dan Perbuatan Melawan Hukum. "
        "Ada dua sumber utama tuntutan ganti rugi perdata. "
        "Pertama, Wanprestasi pada Pasal 1243, terjadi saat sudah ada kontrak sah sebelumnya lalu salah satu pihak ingkar janji atau terlambat memenuhi kewajiban. "
        "Kedua, Perbuatan Melawan Hukum atau P M H pada Pasal 1365, tidak memerlukan kontrak sebelumnya. "
        "Siapa pun yang karena kelalaian atau perbuatannya merugikan orang lain, seperti lalai menabrak pagar tetangga, tetap wajib mengganti kerugian tersebut."
    ),
    "hukum-kuhper-4": (
        "Modul 2 K U H Perdata, Bab 4: Penyelesaian Sengketa Perdata dan Mediasi. "
        "Hukum perdata selalu mengutamakan penyelesaian damai melalui musyawarah atau teguran tertulis yang disebut somasi. "
        "Jika masuk ke Pengadilan Negeri, Hakim wajib memfasilitasi Mediasi terlebih dahulu sebelum memeriksa gugatan dan alat bukti tertulis seperti kontrak dan kuitansi. "
        "Ingat ya, dalam sengketa perdata seperti utang-piutang, kita dilarang main hakim sendiri atau menyita barang orang lain secara sepihak."
    ),
    "hukum-tata-1": (
        "Selamat datang di Modul 3 Ketatanegaraan, Bab 1: Konsep Negara Hukum dan Trias Politica. "
        "Pasal 1 ayat 3 Undang-Undang Dasar 1945 menegaskan bahwa Indonesia adalah negara hukum. "
        "Artinya, pemerintah maupun warga negara sama-sama tunduk pada aturan hukum. "
        "Untuk mencegah kekuasaan menumpuk di satu tangan, Montesquieu merumuskan ajaran Trias Politica yang membagi kekuasaan menjadi tiga cabang: "
        "Legislatif sebagai pembuat undang-undang, Eksekutif sebagai pelaksana, dan Yudikatif sebagai penegak keadilan dengan sistem saling mengawasi."
    ),
    "hukum-tata-2": (
        "Modul 3 Ketatanegaraan, Bab 2: Lembaga Legislatif, Eksekutif, dan Yudikatif di Indonesia. "
        "Cabang Legislatif dijalankan oleh D P R, D P D, dan M P R yang bertugas membuat undang-undang, menetapkan anggaran negara, dan mengawasi pemerintah. "
        "Cabang Eksekutif dipegang oleh Presiden, Wakil Presiden, dan para Menteri untuk menjalankan pemerintahan sehari-hari. "
        "Cabang Yudikatif dilaksanakan secara merdeka oleh Mahkamah Agung dan Mahkamah Konstitusi untuk menegakkan keadilan dan menjaga konstitusi, "
        "didampingi Komisi Yudisial yang menjaga kehormatan hakim."
    ),
    "hukum-tata-3": (
        "Modul 3 Ketatanegaraan, Bab 3: Hierarki Peraturan Perundang-undangan dari Undang-Undang Dasar sampai Perda. "
        "Menurut Pasal 7 ayat 1 Undang-Undang Nomor 12 Tahun 2011, struktur hukum Indonesia tersusun dalam tujuh tingkatan piramida. "
        "Pertama dan tertinggi adalah Undang-Undang Dasar Negara Republik Indonesia Tahun 1945. "
        "Kedua, Ketetapan M P R. Ketiga, Undang-Undang atau Perppu. "
        "Keempat, Peraturan Pemerintah atau P P. Kelima, Peraturan Presiden atau Perpres. "
        "Keenam, Peraturan Daerah Provinsi. Dan ketujuh atau terbawah adalah Peraturan Daerah Kabupaten atau Kota."
    ),
    "hukum-tata-4": (
        "Modul 3 Ketatanegaraan, Bab 4: Asas Hierarki Hukum dan Uji Materi. "
        "Dalam piramida hukum berlaku asas Lex Superior Derogat Legi Inferiori, artinya peraturan yang lebih tinggi mengesampingkan peraturan yang lebih rendah. "
        "Perda atau Perpres tidak boleh bertentangan dengan Undang-Undang maupun U U D 1945. "
        "Jika ada aturan yang bertentangan, warga dapat mengajukan Uji Materi atau Judicial Review. "
        "Pengujian Undang-Undang terhadap U U D 1945 dilakukan di Mahkamah Konstitusi, "
        "sedangkan pengujian aturan di bawah Undang-Undang seperti P P, Perpres, dan Perda dilakukan di Mahkamah Agung."
    ),
}

WELCOME_SCRIPT = (
    "Selamat datang di Ruang Literasi Hukum Bina Nusa! "
    "Klik palu hakim untuk memulai simulasi sidang K U H P pidana, "
    "klik timbangan keadilan untuk sidang K U H Perdata, "
    "atau buka buku materi di meja depan untuk mempelajari K U H P, K U H Perdata, Trias Politica, dan hierarki hukum Indonesia."
)


async def generate_all():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    for key, text in SCRIPTS.items():
        out_path = os.path.join(OUTPUT_DIR, f"{key}.mp3")
        comm = edge_tts.Communicate(text, VOICE, rate=RATE)
        await comm.save(out_path)
        print("OK:", out_path)

    welcome_path = os.path.join("public/audio", "welcome-literasi-hukum.mp3")
    if not os.path.exists(welcome_path):
        comm = edge_tts.Communicate(WELCOME_SCRIPT, VOICE, rate=RATE)
        await comm.save(welcome_path)
        print("OK:", welcome_path)


if __name__ == "__main__":
    asyncio.run(generate_all())
