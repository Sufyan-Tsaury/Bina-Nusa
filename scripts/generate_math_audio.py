import asyncio
import os
import edge_tts

# Pilihan suara bahasa Indonesia:
# - "id-ID-GadisNeural" (perempuan)
# - "id-ID-ArdiNeural" (laki-laki)
VOICE = "id-ID-GadisNeural"
RATE = "-4%"
OUTPUT_DIR = "public/audio/materi"

SCRIPTS: dict[str, str] = {
    # =========================================================
    # MODUL 1: ALJABAR (BAB 1–8)
    # =========================================================
    "matematika-aljabar-bab-1": (
        "Selamat datang di Modul 1 Aljabar, Bab 1: Mengenal Unsur dan Anatomi Bentuk Aljabar. "
        "Aljabar adalah cabang matematika yang menggunakan simbol atau huruf seperti x, y, a, dan b "
        "untuk mewakili bilangan yang belum diketahui nilainya. "
        "Dengan aljabar, masalah nyata seperti menghitung harga barang atau anggaran bisa diringkas ke kalimat matematika. "
        "Perhatikan contoh bentuk aljabar: tiga x kuadrat, ditambah lima y, dikurang tujuh. "
        "Bentuk ini memiliki tiga suku, yaitu tiga x kuadrat, lima y, dan negatif tujuh. "
        "Ingat ya, tanda negatif selalu melekat pada suku di belakangnya. "
        "Mari kenali enam unsur pentingnya. "
        "Pertama, variabel atau peubah, yaitu huruf x dan y yang mewakili bilangan belum diketahui. "
        "Kedua, koefisien, yaitu angka di depan variabel: koefisien x kuadrat adalah tiga, dan koefisien y adalah lima. "
        "Ketiga, konstanta, yaitu bilangan tetap tanpa variabel, di sini nilainya negatif tujuh. "
        "Keempat, pangkat atau eksponen, yaitu angka dua pada x kuadrat yang berarti x dikali x. "
        "Kelima, suku, bagian yang dipisahkan tanda tambah atau kurang. "
        "Keenam, suku sejenis, yaitu suku dengan variabel dan pangkat persis sama, seperti empat x kuadrat dan negatif dua x kuadrat. "
        "Hati-hati, tiga x dan tiga x kuadrat bukan suku sejenis karena pangkatnya berbeda. "
        "Berdasarkan jumlah sukunya, ada monomial atau suku satu, binomial atau suku dua, trinomial atau suku tiga, dan polinomial untuk suku banyak."
    ),
    "matematika-aljabar-bab-2": (
        "Aljabar, Bab 2: Operasi Hitung, Sifat, dan Identitas Istimewa. "
        "Kunci utama operasi aljabar adalah teliti pada tanda negatif dan hanya menjumlahkan atau mengurangkan suku yang sejenis. "
        "Pada sifat distributif, a dikali dalam kurung b tambah c hasilnya a b ditambah a c. Pastikan angka di depan dikalikan ke semua suku di dalam kurung. "
        "Untuk perkalian dua binomial, gunakan urutan FOIL: depan, luar, dalam, lalu belakang. "
        "Ada tiga identitas istimewa yang wajib dihafal. "
        "Pertama, kuadrat jumlah: dalam kurung a tambah b dikuadratkan sama dengan a kuadrat, ditambah dua a b, ditambah b kuadrat. "
        "Kedua, kuadrat selisih: dalam kurung a kurang b dikuadratkan sama dengan a kuadrat, dikurang dua a b, ditambah b kuadrat. "
        "Ketiga, selisih dua kuadrat: dalam kurung a tambah b, dikali dalam kurung a kurang b, sama dengan a kuadrat dikurang b kuadrat. "
        "Untuk eksponen dasar dengan bilangan pokok sama, perkalian pangkatnya dijumlahkan, pembagian pangkatnya dikurangkan, pangkat dipangkatkan maka pangkatnya dikalikan, dan bilangan selain nol pangkat nol hasilnya satu. "
        "Contoh cepat: sederhanakan tiga x kuadrat tambah lima x kurang tujuh, ditambah dua x kuadrat kurang delapan x tambah empat. "
        "Kelompokkan suku sejenis sehingga hasilnya lima x kuadrat, dikurang tiga x, dikurang tiga. "
        "Lalu untuk kuadrat dari dua x tambah tiga, hasilnya empat x kuadrat, ditambah dua belas x, ditambah sembilan."
    ),
    "matematika-aljabar-bab-3": (
        "Aljabar, Bab 3: Pemfaktoran Bentuk Aljabar. "
        "Pemfaktoran adalah kebalikan dari perkalian atau penjabaran. Kita mengubah bentuk penjumlahan atau pengurangan menjadi perkalian faktor-faktornya. "
        "Kemampuan ini sangat penting untuk menyederhanakan pecahan aljabar dan mencari akar persamaan kuadrat. "
        "Ada empat pola pemfaktoran utama. "
        "Pertama, faktor persekutuan atau FPB. Contohnya, enam x kuadrat ditambah sembilan x bisa dikeluarkan tiga x, menjadi tiga x dikali dalam kurung dua x tambah tiga. "
        "Kedua, selisih dua kuadrat. Contohnya, x kuadrat dikurang dua puluh lima difaktorkan menjadi dalam kurung x tambah lima, dikali dalam kurung x kurang lima. "
        "Ketiga, trinomial dengan koefisien a sama dengan satu. Cari dua bilangan yang jumlahnya sama dengan b dan hasil kalinya sama dengan c. "
        "Contoh: x kuadrat tambah tujuh x tambah dua belas. Pilih tiga dan empat, karena tiga tambah empat sama dengan tujuh dan tiga kali empat sama dengan dua belas. Faktornya adalah dalam kurung x tambah tiga, dikali dalam kurung x tambah empat. "
        "Keempat, trinomial dengan a tidak sama dengan satu. Cari dua bilangan yang jumlahnya b dan hasil kalinya a kali c, lalu pecah suku tengah dan kelompokkan. "
        "Contoh: dua x kuadrat tambah lima x kurang tiga memiliki hasil kali a c sebesar negatif enam. Pilih enam dan negatif satu, sehingga faktor akhirnya adalah dalam kurung dua x kurang satu, dikali dalam kurung x tambah tiga."
    ),
    "matematika-aljabar-bab-4": (
        "Aljabar, Bab 4: Persamaan dan Pertidaksamaan Linear Satu Variabel, disingkat PLSV dan PtLSV. "
        "PLSV adalah kalimat terbuka satu variabel berpangkat satu yang memakai tanda sama dengan, dengan bentuk umum a x ditambah b sama dengan c. "
        "Sedangkan PtLSV memakai tanda ketaksamaan: kurang dari, lebih dari, kurang dari atau sama dengan, atau lebih dari atau sama dengan. "
        "Ingat dua aturan emas berikut. "
        "Pertama, prinsip timbangan seimbang: operasi apa pun yang dilakukan di ruas kiri, wajib dilakukan sama persis di ruas kanan. "
        "Kedua, aturan kritis PtLSV: jika kedua ruas dikalikan atau dibagi dengan bilangan negatif, arah tanda ketaksamaan wajib dibalik. Kurang dari berubah jadi lebih dari, dan sebaliknya. "
        "Mari cek contoh pertama: tiga dikali dalam kurung x kurang dua, ditambah empat, sama dengan dua x tambah lima. "
        "Jabarkan kurung menjadi tiga x kurang dua sama dengan dua x tambah lima, lalu pindahkan suku sejenis sehingga ketemu x sama dengan tujuh. "
        "Contoh kedua: negatif dua x ditambah enam, kurang dari atau sama dengan empat belas. "
        "Kurangi kedua ruas dengan enam menjadi negatif dua x kurang dari atau sama dengan delapan. "
        "Bagi kedua ruas dengan negatif dua dan balik tandanya, sehingga hasil akhirnya x lebih dari atau sama dengan negatif empat."
    ),
    "matematika-aljabar-bab-5": (
        "Aljabar, Bab 5: Sistem Persamaan Linear Dua Variabel, atau SPLDV. "
        "SPLDV terdiri dari dua persamaan linear dengan dua variabel berbeda, biasanya x dan y, yang harus dipenuhi bersamaan. "
        "Ada empat metode penyelesaian: grafik dengan mencari titik potong kedua garis, substitusi dengan memasukkan satu persamaan ke persamaan lain, eliminasi dengan menghilangkan salah satu variabel, dan metode campuran yaitu eliminasi lalu substitusi. "
        "Contohnya pada grafik x tambah y sama dengan enam dan x kurang y sama dengan dua, kedua garis berpotongan tepat di titik empat koma dua. "
        "Sekarang simak studi kasus koperasi sekolah menggunakan metode campuran. "
        "Harga tiga buku tulis dan dua pena adalah sembilan belas ribu rupiah. Harga dua buku tulis dan empat pena adalah delapan belas ribu rupiah. "
        "Misalkan b harga buku dan p harga pena. Persamaan satu dikalikan dua menjadi enam b tambah empat p sama dengan tiga puluh delapan ribu. "
        "Kurangi dengan persamaan dua, yaitu dua b tambah empat p sama dengan delapan belas ribu. "
        "Diperoleh empat b sama dengan dua puluh ribu, maka harga satu buku adalah lima ribu rupiah. "
        "Substitusikan ke persamaan satu, diperoleh dua p sama dengan empat ribu, sehingga harga satu pena dua ribu rupiah. "
        "Jadi harga lima buku dan tiga pena adalah dua puluh lima ribu ditambah enam ribu, sama dengan tiga puluh satu ribu rupiah."
    ),
    "matematika-aljabar-bab-6": (
        "Aljabar, Bab 6: Persamaan dan Fungsi Kuadrat. "
        "Persamaan kuadrat memiliki pangkat tertinggi dua, bentuk umumnya a x kuadrat tambah b x tambah c sama dengan nol, dengan a tidak sama dengan nol. "
        "Jika digambar sebagai fungsi, kurvanya membentuk parabola simetris. Bila a positif, kurva terbuka ke atas dan punya titik minimum. Bila a negatif, kurva terbuka ke bawah dan punya titik maksimum. "
        "Catat rumus kuncinya. "
        "Pertama, rumus kuadratik atau ABC: x sama dengan negatif b, plus minus akar dari b kuadrat kurang empat a c, dibagi dua a. "
        "Kedua, diskriminan D sama dengan b kuadrat kurang empat a c. "
        "Nilai D menentukan banyak akar: jika D lebih dari nol, ada dua akar nyata berbeda dan kurva memotong sumbu x di dua titik. "
        "Jika D sama dengan nol, ada satu akar kembar dan kurva menyinggung sumbu x di titik puncak. "
        "Jika D kurang dari nol, tidak ada akar nyata sehingga kurva tidak menyentuh sumbu x. "
        "Ketiga, rumus Vieta: jumlah akar sama dengan negatif b per a, dan hasil kali akar sama dengan c per a. "
        "Keempat, sumbu simetri berada di x puncak sama dengan negatif b per dua a, dan nilai y puncak sama dengan negatif D per empat a. "
        "Pada contoh f x sama dengan x kuadrat kurang dua x kurang tiga, diskriminannya enam belas, akarnya negatif satu dan tiga, sumbu simetrinya x sama dengan satu, dan titik puncak minimumnya satu koma negatif empat."
    ),
    "matematika-aljabar-bab-7": (
        "Aljabar, Bab 7: Miskonsepsi dan Kesalahan Umum yang Harus Dihindari. "
        "Sebelum mengerjakan evaluasi, waspadai empat jebakan klasik yang paling sering bikin salah hitung. "
        "Pertama, menganggap kuadrat dari a tambah b sama dengan a kuadrat tambah b kuadrat. Ini keliru, karena selalu ada suku tengah dua a b. Contohnya, dalam kurung tiga tambah dua dikuadratkan hasilnya dua puluh lima, bukan sembilan tambah empat sama dengan tiga belas. "
        "Kedua, salah mendistribusikan tanda negatif di depan kurung. Negatif dari dalam kurung dua x kurang lima hasilnya negatif dua x ditambah lima, bukan dikurang lima. Ingat, negatif kali negatif hasilnya positif. "
        "Ketiga, menggabungkan suku yang tidak sejenis. Bentuk dua x ditambah tiga y tidak boleh digabung menjadi lima x y. Biarkan tetap dua x ditambah tiga y. "
        "Keempat, lupa membalik tanda pada pertidaksamaan linear saat membagi bilangan negatif. Pada negatif tiga x lebih dari dua belas, hasilnya x kurang dari negatif empat, bukan lebih dari negatif empat."
    ),
    "matematika-aljabar-bab-8": (
        "Selamat, kamu sudah sampai di Modul 1 Aljabar, Bab 8: Evaluasi Pemahaman dan Latihan Soal. "
        "Di halaman ini ada lima soal pilihan ganda dan dua soal uraian kontekstual untuk menguji pemahamanmu dari Bab 1 sampai Bab 7. "
        "Baca tiap soal dengan tenang, perhatikan tanda positif dan negatifnya, lalu coba kerjakan sendiri dulu di kertas coretan sebelum memilih jawaban atau membuka pembahasan. "
        "Setelah selesai, tekan tombol Tandai Modul Selesai untuk mendapatkan enam puluh XP. "
        "Jangan lupa lanjutkan latihan seru di Labirin Aljabar. Semangat belajar!"
    ),

    # =========================================================
    # MODUL 2: GEOMETRI (BAB 1–8)
    # =========================================================
    "matematika-geometri-bab-1": (
        "Selamat datang di Modul 2 Geometri, Bab 1: Dasar Titik, Garis, dan Hubungan Sudut. "
        "Geometri mempelajari bentuk, ukuran, posisi gambar, dan sifat ruang. Unsur dasarnya adalah titik, garis, ruas garis, dan sudut. "
        "Berdasarkan besarnya, ada enam jenis sudut: sudut lancip antara nol sampai sembilan puluh derajat, sudut siku-siku tepat sembilan puluh derajat, sudut tumpul antara sembilan puluh sampai seratus delapan puluh derajat, sudut lurus tepat seratus delapan puluh derajat, sudut refleks antara seratus delapan puluh sampai tiga ratus enam puluh derajat, dan sudut penuh tiga ratus enam puluh derajat. "
        "Hubungan dua sudut penting adalah berpenyiku yang berjumlah sembilan puluh derajat, berpelurus yang berjumlah seratus delapan puluh derajat, dan bertolak belakang yang selalu sama besar. "
        "Ketika dua garis sejajar dipotong garis transversal, terbentuk delapan sudut simetris: sudut sehadap sama besar, sudut dalam berseberangan sama besar, dan sudut dalam sepihak berjumlah seratus delapan puluh derajat. "
        "Contohnya, jika sudut satu bernilai tiga x tambah dua puluh derajat dan sudut lima yang sehadap bernilai x tambah delapan puluh derajat, maka samakan keduanya. "
        "Diperoleh dua x sama dengan enam puluh, sehingga x tiga puluh derajat, sudut satu bernilai seratus sepuluh derajat, dan sudut dua yang berpelurus dengannya bernilai tujuh puluh derajat."
    ),
    "matematika-geometri-bab-2": (
        "Geometri, Bab 2: Bangun Datar, yaitu Segitiga dan Segi Empat. "
        "Ingat aturan dasarnya: jumlah sudut dalam setiap segitiga selalu seratus delapan puluh derajat, sedangkan pada setiap segi empat selalu tiga ratus enam puluh derajat. "
        "Ini rangkuman rumus luas tujuh bangun datar utama. "
        "Persegi: sisi dikali sisi, dengan keliling empat kali sisi. "
        "Persegi panjang: panjang kali lebar, dengan keliling dua kali dalam kurung panjang tambah lebar. "
        "Segitiga: setengah kali alas kali tinggi. Ingat, tinggi wajib tegak lurus terhadap alas. "
        "Jajar genjang: alas kali tinggi. "
        "Belah ketupat dan layang-layang: sama-sama setengah kali diagonal satu kali diagonal dua. "
        "Trapesium: setengah kali jumlah dua sisi sejajar, lalu dikalikan tinggi. "
        "Contoh kasus bangun gabungan: sebuah taman persegi panjang berukuran dua puluh meter kali dua belas meter, sehingga luasnya dua ratus empat puluh meter persegi. "
        "Di tengahnya dibuat kolam belah ketupat dengan diagonal enam meter dan empat meter, luasnya setengah kali enam kali empat yaitu dua belas meter persegi. "
        "Maka sisa area rumput adalah dua ratus empat puluh dikurang dua belas, sama dengan dua ratus dua puluh delapan meter persegi."
    ),
    "matematika-geometri-bab-3": (
        "Geometri, Bab 3: Teorema Pythagoras dan Tripel Pythagoras. "
        "Pada setiap segitiga siku-siku, kuadrat sisi miring atau hipotenusa selalu sama dengan jumlah kuadrat kedua sisi siku-sikunya: c kuadrat sama dengan a kuadrat ditambah b kuadrat. "
        "Sisi miring c adalah sisi terpanjang yang letaknya tepat di depan sudut siku-siku. "
        "Rumus ini juga bisa dipakai untuk menguji jenis segitiga: jika c kuadrat sama dengan a kuadrat tambah b kuadrat maka siku-siku, jika lebih kecil maka lancip, dan jika lebih besar maka tumpul. "
        "Supaya cepat saat ujian, hafalkan lima Tripel Pythagoras dasar beserta kelipatannya: tiga empat lima, lima dua belas tiga belas, tujuh dua puluh empat dua puluh lima, delapan lima belas tujuh belas, dan sembilan empat puluh empat puluh satu. "
        "Contoh soal: sebuah tangga sepanjang sepuluh meter disandarkan ke dinding. Jarak bawah tangga ke dinding enam meter. "
        "Berapa tinggi dinding yang dicapai? Gunakan rumus akar dari sepuluh kuadrat dikurang enam kuadrat, yaitu akar dari seratus dikurang tiga puluh enam, sama dengan akar enam puluh empat, hasilnya delapan meter. "
        "Dengan trik cepat, enam delapan sepuluh adalah kelipatan dua dari tripel tiga empat lima."
    ),
    "matematika-geometri-bab-4": (
        "Geometri, Bab 4: Lingkaran dan Unsur-Unsurnya. "
        "Lingkaran adalah kumpulan titik yang berjarak sama terhadap titik pusat O. Gunakan nilai pi dua puluh dua per tujuh jika jari-jari atau diameter kelipatan tujuh, dan gunakan sekitar tiga koma satu empat bila bukan kelipatan tujuh. "
        "Delapan unsur pentingnya adalah titik pusat, jari-jari, diameter yang panjangnya dua kali jari-jari, busur pada tepi lengkung, tali busur penghubung dua titik tepi, juring seperti potongan kue, tembereng di antara tali busur dan busur, serta apotema yang tegak lurus dari pusat ke tali busur. "
        "Rumus keliling lingkaran adalah dua kali pi kali r, atau pi kali diameter. Rumus luasnya adalah pi kali r kuadrat. "
        "Untuk mencari panjang busur atau luas juring, cukup kalikan sudut pusat per tiga ratus enam puluh derajat dengan keliling atau luas penuh. Sedangkan luas tembereng adalah luas juring dikurang luas segitiga. "
        "Ingat juga hubungan sudut: sudut pusat selalu dua kali besar sudut keliling jika menghadap busur yang sama. "
        "Contoh untuk jari-jari empat belas sentimeter dan sudut pusat sembilan puluh derajat: keliling penuh delapan puluh delapan sentimeter dan luas enam ratus enam belas sentimeter persegi. "
        "Karena sembilan puluh derajat adalah seperempat lingkaran, maka panjang busur dua puluh dua sentimeter, luas juring seratus lima puluh empat sentimeter persegi, dan setelah dikurangi segitiga sembilan puluh delapan, luas temberengnya lima puluh enam sentimeter persegi."
    ),
    "matematika-geometri-bab-5": (
        "Geometri, Bab 5: Bangun Ruang Sisi Datar dan Sisi Lengkung. "
        "Pola cepat menghafal volume adalah: bangun berpenampang rata seperti kubus, balok, prisma, dan tabung memakai rumus luas alas dikali tinggi. "
        "Sedangkan bangun meruncing seperti limas dan kerucut memakai sepertiga dikali luas alas dikali tinggi. "
        "Untuk kubus, volume s pangkat tiga dan luas permukaan enam s kuadrat. "
        "Untuk balok, volume panjang kali lebar kali tinggi, dan luas permukaan dua kali jumlah perkalian pasangan sisinya. "
        "Untuk tabung, volume pi r kuadrat t, dengan luas selimut dua pi r t dan luas permukaan dua pi r dalam kurung r tambah t. "
        "Untuk kerucut, volume sepertiga pi r kuadrat t, dengan garis pelukis s sama dengan akar r kuadrat tambah t kuadrat. "
        "Untuk bola, volume empat per tiga pi r pangkat tiga, dan luas permukaan empat pi r kuadrat. "
        "Contoh pertama: akuarium balok berukuran delapan puluh, empat puluh, dan lima puluh sentimeter memiliki volume seratus enam puluh ribu sentimeter kubik, atau setara seratus enam puluh liter. Jika diisi tiga perempat bagian, volumenya seratus dua puluh liter. "
        "Contoh kedua: tabung tertutup berjari-jari tujuh dan tinggi dua puluh sentimeter memiliki volume tiga ribu delapan puluh sentimeter kubik, dan luas permukaan seribu seratus delapan puluh delapan sentimeter persegi."
    ),
    "matematika-geometri-bab-6": (
        "Geometri, Bab 6: Pengantar Kesebangunan dan Transformasi Geometri. "
        "Dua bangun disebut kongruen bila bentuk dan ukurannya persis sama. Sedangkan sebangun berarti bentuk dan sudutnya sama, namun ukurannya berbeda dengan perbandingan skala yang tetap. "
        "Sementara itu, transformasi geometri memindahkan atau mengubah ukuran titik pada bidang Kartesius. Ada empat jenis utama. "
        "Pertama, translasi atau pergeseran oleh T sebesar a dan b: koordinat x tambah a, dan y tambah b. Contohnya, titik A di dua koma tiga digeser empat ke kanan dan satu ke bawah menjadi enam koma dua. "
        "Kedua, refleksi atau pencerminan. Terhadap sumbu x, hasilnya menjadi x koma negatif y, sehingga A menjadi dua koma negatif tiga. Terhadap sumbu y, hasilnya negatif x koma y, sehingga A menjadi negatif dua koma tiga. "
        "Ketiga, rotasi sembilan puluh derajat berlawanan arah jarum jam berpusat di titik nol: x koma y berubah menjadi negatif y koma x. Titik A berpindah ke negatif tiga koma dua. "
        "Keempat, dilatasi atau perbesaran dengan skala k berpusat di titik nol: kalikan kedua koordinat dengan k. Dengan skala tiga, titik A menjadi enam koma sembilan."
    ),
    "matematika-geometri-bab-7": (
        "Geometri, Bab 7: Tips Menghafal dan Kesalahan Umum yang Harus Dihindari. "
        "Gunakan empat checklist anti-salah berikut setiap kali menyelesaikan soal geometri. "
        "Pertama, periksa satuan akhir. Keliling dan panjang memakai sentimeter atau meter, luas memakai satuan persegi, dan volume memakai satuan kubik atau liter. Ingat, satu liter sama dengan satu desimeter kubik atau seribu sentimeter kubik. "
        "Kedua, jangan tertukar antara diameter dan jari-jari. Jika soal menyebut diameter empat belas sentimeter, segera catat jari-jarinya tujuh sentimeter sebelum menghitung rumus. "
        "Ketiga, selalu pakai tinggi yang tegak lurus. Pada segitiga, jajar genjang, trapesium, limas, dan kerucut, jangan pernah memakai panjang sisi miring sebagai tinggi. "
        "Keempat, baca kalimat soal dengan teliti. Pastikan apakah bangun ruang seperti tabung disebutkan tertutup atau tanpa tutup, karena luas permukaannya berbeda."
    ),
    "matematika-geometri-bab-8": (
        "Selamat, kamu sudah sampai di Modul 2 Geometri, Bab 8: Evaluasi Pemahaman dan Latihan Soal. "
        "Di halaman ini ada lima soal pilihan ganda dan dua soal uraian kontekstual untuk menguji pemahamanmu seputar sudut, bangun datar, Pythagoras, lingkaran, dan bangun ruang. "
        "Siapkan kertas coretan, gambar sketsa bila perlu, dan cek lagi satuan akhirnya sebelum menekan jawaban atau membuka pembahasan. "
        "Kalau sudah beres, tekan tombol Tandai Modul Selesai untuk mengambil enam puluh XP, lalu uji ketangkasanmu di simulasi Arsitek dan Geometri. Selamat mengerjakan!"
    ),
}


async def generate_one(filename: str, text: str) -> None:
    out_path = os.path.join(OUTPUT_DIR, f"{filename}.mp3")
    communicate = edge_tts.Communicate(text=text, voice=VOICE, rate=RATE)
    await communicate.save(out_path)
    print(f"OK -> {out_path}")


async def main() -> None:
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    for filename, text in SCRIPTS.items():
        await generate_one(filename, text)
    print(f"\nSelesai! Total {len(SCRIPTS)} file MP3 tersimpan di {OUTPUT_DIR}")


if __name__ == "__main__":
    asyncio.run(main())