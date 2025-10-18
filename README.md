Setiap bagian dikelompokkan ke dalam folder terpisah agar mudah dibaca dan dijalankan.

---

## Struktur Repositori

```
parking-management-system/
│
├── java/               # Soal Java (struktur data & teori)
│   ├── Node.java
│   ├── SingleLinkedList.java
│   ├── PairSum.java
│   └── answers_java.md
│
├── shell/              # Tugas Shell Script (Linux)
│   ├── file_search.sh
│   ├── system_update.sh
│   ├── ssh_keygen.sh
│   ├── service_control.sh
│   ├── copy_scp.sh
│   ├── copy_rsync.sh
│   └── README_shell.md
│
├── python/             # Tugas Data Scripting menggunakan Python + Pandas
│   ├── branch_a.csv
│   ├── branch_b.csv
│   ├── branch_c.csv
│   ├── merge_sales.py
│   └── answers_python.md
│
├── coordination/       # Jawaban koordinasi dengan Support & Engineer
│   └── coordination_answer.md
│
└── pos_app/            # Aplikasi Parking POS (Frontend + Backend)
    ├── backend/        # Backend Java Spring Boot
    │   ├── src/
    │   └── db/init.sql
    └── frontend/       # Frontend ReactJS
```

---

## Ringkasan Setiap Bagian

### Java — Struktur Data & Manajemen Memori
Lokasi: `/java`

Berisi:
- Implementasi `SingleLinkedList` dan `Node` tanpa menggunakan library `List`
- Kode `PairSum` untuk menghitung pasangan angka dengan jumlah tertentu
- File `answers_java.md` berisi penjelasan konsep alokasi dan manajemen memori di Java

Cara menjalankan:
```bash
javac SingleLinkedList.java
java SingleLinkedList
```

---

### Shell — Automasi Sistem Linux
Lokasi: `/shell`

Berisi script untuk:
1. Pencarian file berdasarkan ekstensi (`file_search.sh`)
2. Pembaruan sistem otomatis dan pencatatan log (`system_update.sh`)
3. Pembuatan SSH key (`ssh_keygen.sh`)
4. Manajemen service (start, stop, status) (`service_control.sh`)
5. Transfer file menggunakan SCP dan Rsync (`copy_scp.sh`, `copy_rsync.sh`)

Detail penggunaan dan contoh ada di [`README_shell.md`](./shell/README_shell.md)

---

### Python — Pembersihan dan Analisis Data CSV
Lokasi: `/python`

Tugas:
1. Menggabungkan file `branch_a.csv`, `branch_b.csv`, dan `branch_c.csv`
2. Membersihkan data (hapus baris kosong, ubah format tanggal)
3. Menghapus duplikat berdasarkan `transaction_id`
4. Menghitung total penjualan per cabang
5. Menyimpan hasil ke file baru `total_sales_per_branch.csv`

Menjalankan script:
```bash
python3 merge_sales.py
```

Hasil dan penjelasan lengkap ada di [`answers_python.md`](./python/answers_python.md)

---

### Coordination — Koordinasi Isu Kritis di Production
Lokasi: `/coordination`

File: `coordination_answer.md`

Berisi langkah-langkah komunikasi dan penanganan insiden kritis di production, termasuk:
- Identifikasi masalah
- Koordinasi antar tim (Support, Backend, DevOps, QA)
- Proses investigasi & eskalasi
- Review dan pencegahan agar tidak terulang

---

### POS_APP — Parking POS Fullstack Application
Lokasi: `/pos_app`

Aplikasi ini memiliki dua halaman utama:
- **Check-In Page**: Input nomor plat kendaraan, membuat tiket parkir
- **Check-Out Page**: Menghitung durasi & total biaya parkir (Rp 3.000/jam)

Terdiri dari:
- **Backend (Spring Boot)** — API untuk check-in, check-out, dan manajemen tiket  
- **Frontend (ReactJS)** — Antarmuka pengguna untuk proses parkir

#### Cara Menjalankan Backend
Masuk ke folder `/pos_app/backend`:
```bash
mvn clean package
java -jar target/parking-backend-0.0.1-SNAPSHOT.jar
```
Database schema berada di:
```
db/init.sql
```

#### Cara Menjalankan Frontend
Masuk ke folder `/pos_app/frontend`:
```bash
npm install
npm run dev
```

Setelah dijalankan, aplikasi dapat diakses melalui browser (biasanya di `http://localhost:5173` atau port yang ditampilkan oleh Vite).

---

## Catatan Tambahan

- Semua script shell telah diuji di Linux (Ubuntu/Debian based).
- Kode Python menggunakan library `pandas`, pastikan sudah terinstal:
  ```bash
  pip install pandas
  ```
- Project Java menggunakan versi minimal **Java 11**.
- POS App sudah dipisahkan antara backend dan frontend agar mudah dikembangkan dan diuji.

---

## Penutup

Semua hasil sudah direpokan sesuai instruksi:
- Source code
- Executable (jika diperlukan)
- DDL database

Silakan cek setiap folder untuk detail implementasi dan dokumentasi tambahan.  
Terima kasih
