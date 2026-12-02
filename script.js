function cekTanggal() {
    let tanggal = Number(document.getElementById("tanggal").value);
    let bulan = Number(document.getElementById("bulan").value);
    let tahun = Number(document.getElementById("tahun").value);
    let hasil = document.getElementById("hasil");

    if (
        document.getElementById("tanggal").value === "" ||
        document.getElementById("bulan").value === "" ||
        document.getElementById("tahun").value === ""
    ) {
        hasil.innerHTML = "Silakan isi semua data terlebih dahulu.";
        return;
    }

    if (
        !Number.isInteger(tanggal) ||
        !Number.isInteger(bulan) ||
        !Number.isInteger(tahun) ||
        tahun < 1
    ) {
        hasil.innerHTML = "Masukkan tanggal dan tahun yang valid.";
        return;
    }

    // Mengecek tahun kabisat
    let kabisat = false;

    if (tahun % 400 === 0) {
        kabisat = true;
    } else if (tahun % 100 === 0) {
        kabisat = false;
    } else if (tahun % 4 === 0) {
        kabisat = true;
    }

    // Menentukan jumlah hari dalam bulan
    let jumlahHari;

    if (bulan === 2) {
        jumlahHari = kabisat ? 29 : 28;
    } else if ([4, 6, 9, 11].includes(bulan)) {
        jumlahHari = 30;
    } else if (bulan >= 1 && bulan <= 12) {
        jumlahHari = 31;
    } else {
        hasil.innerHTML = "Bulan tidak valid.";
        return;
    }

    if (tanggal < 1 || tanggal > jumlahHari) {
        hasil.innerHTML = "Tanggal tidak valid.";
        return;
    }

    // Menghitung nama hari menggunakan modulo 7
    let t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
    let y = tahun;

    if (bulan < 3) y--;

    let angkaHari = (
        y + Math.floor(y / 4) -
        Math.floor(y / 100) +
        Math.floor(y / 400) +
        t[bulan - 1] + tanggal
    ) % 7;

    let namaHari = [
        "Minggu", "Senin", "Selasa", "Rabu",
        "Kamis", "Jumat", "Sabtu"
    ];

    let hari = namaHari[angkaHari];

    // Mengecek hari kerja atau akhir pekan
    let statusHari;

    if (angkaHari === 0 || angkaHari === 6) {
        statusHari = "Akhir pekan";
    } else {
        statusHari = "Hari kerja";
    }

    // Daftar hari peringatan
    let peringatan = {
        "1-1": "Tahun Baru Masehi",
        "10-1": "Hari Gerakan Satu Juta Pohon",
        "8-3": "Hari Perempuan Internasional",
        "21-4": "Hari Kartini",
        "22-4": "Hari Bumi",
        "1-5": "Hari Buruh Internasional",
        "2-5": "Hari Pendidikan Nasional",
        "20-5": "Hari Kebangkitan Nasional",
        "1-6": "Hari Lahir Pancasila",
        "5-6": "Hari Lingkungan Hidup Sedunia",
        "17-8": "Hari Kemerdekaan Republik Indonesia",
        "1-10": "Hari Kesaktian Pancasila",
        "2-10": "Hari Batik Nasional",
        "28-10": "Hari Sumpah Pemuda",
        "10-11": "Hari Pahlawan",
        "25-11": "Hari Guru Nasional",
        "22-12": "Hari Ibu",
        "25-12": "Hari Natal"
    };

    let kunci = tanggal + "-" + bulan;
    let namaPeringatan = peringatan[kunci];

    if (namaPeringatan === undefined) {
        namaPeringatan = "Tidak ada hari peringatan khusus";
    }

    // Menampilkan hasil
    hasil.innerHTML = `
        <h3>Hasil Pengecekan</h3>
        <p><b>Tanggal:</b> ${tanggal}-${bulan}-${tahun}</p>
        <p><b>Nama Hari:</b> ${hari}</p>
        <p><b>Status:</b> ${statusHari}</p>
        <p><b>Tahun Kabisat:</b> ${kabisat ? "Ya" : "Tidak"}</p>
        <p><b>Jumlah Hari dalam Bulan:</b> ${jumlahHari} hari</p>
        <p><b>Peringatan:</b> ${namaPeringatan}</p>
    `;
}