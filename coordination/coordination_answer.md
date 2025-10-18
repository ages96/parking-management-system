# Coordination: Handling Critical Issue in Production

---

## ✅ Langkah-Langkah Koordinasi

### 1️Identifikasi dan Klasifikasi Masalah
- Segera **verifikasi laporan** dari tim support atau monitoring system (misalnya dari Grafana, Sentry, Datadog, atau alert email).
- Tentukan **tingkat keparahan (severity)** dan **dampaknya** pada pengguna (misal: High - service down, Medium - delay, Low - minor bug).
- Catat waktu kejadian dan area sistem yang terpengaruh.

---

### 2️Komunikasi Awal ke Tim Terkait
- Kirim pemberitahuan awal di kanal komunikasi resmi (Slack, WhatsApp group, atau Incident Room).
- Gunakan format standar:
  ```
  [INCIDENT ALERT]
  Issue: User gagal check-out di POS Parkir
  Detected: 2025-10-19 08:45
  Impact: 30% transaksi gagal
  Team involved: Backend, DevOps, Support
  Status: Investigating
  ```
- Pastikan **semua stakeholder penting** (Support, Backend, Frontend, DevOps, QA) mendapat notifikasi.

---

### 3️Koordinasi Investigasi Teknis
- Buat satu **person in charge (PIC)** dari tim engineering untuk memimpin investigasi.
- Gunakan channel komunikasi terpusat untuk pembaruan cepat.
- Arahkan tim untuk:
  - Mengecek **log error**, **API response**, dan **database health**.
  - Melakukan rollback sementara jika deployment terakhir dicurigai menjadi penyebab.
  - Mengaktifkan **read-only mode** bila diperlukan untuk mencegah kerusakan data.

---

### 4️Eskalasi dan Update Berkala
- Jika butuh resource tambahan (misalnya akses server, rollback DB), segera **escalate ke DevOps atau System Admin**.
- Berikan update periodik setiap 15–30 menit kepada stakeholder:
  ```
  [UPDATE #1]
  Root cause: database connection pool exhausted
  Action: restarted connection pool and scaling DB instance
  ETA resolution: 15 minutes
  ```

---

### 5️Solusi dan Validasi
- Setelah tindakan perbaikan dilakukan:
  - Validasi fungsi sistem di environment production.
  - Jalankan smoke test untuk memastikan tidak ada efek samping.
  - Minta tim QA atau Support untuk melakukan verifikasi end-to-end.

---

### 6️Postmortem dan Preventive Action
- Setelah sistem stabil, lakukan **post-incident review**.
- Dokumentasikan:
  - Root cause
  - Timeline kejadian
  - Tindakan yang diambil
  - Rencana pencegahan ke depan (misalnya: perbaikan konfigurasi, penambahan alert, optimasi query)
- Simpan laporan di **incident log repository** agar bisa dipelajari di masa depan.

---

## Contoh Ringkas Alur Koordinasi

| Tahap | Tindakan | Tim Terlibat |
|--------|-----------|---------------|
| 1. Deteksi | Menerima laporan error dari monitoring | Support |
| 2. Notifikasi | Kirim alert ke grup incident | Support Lead |
| 3. Investigasi | Analisis log dan DB | Backend + DevOps |
| 4. Fix | Deploy patch / rollback | Engineer |
| 5. Validasi | QA testing di production | QA |
| 6. Review | Postmortem dan documentation | Semua tim |

---

## Kesimpulan
- **Transparansi komunikasi dan dokumentasi real-time** adalah kunci.
- Fokus pertama: **minimalkan dampak ke user**.
- Setelah itu, **temukan akar masalah dan cegah terulang.**
- Koordinasi efektif berarti semua pihak tahu:
  - Apa yang terjadi
  - Siapa yang bertanggung jawab
  - Apa status terkini

---

**Output akhir:**  
- Isu terselesaikan cepat  
- Tim memiliki dokumentasi incident  
- Sistem lebih tangguh di masa depan
