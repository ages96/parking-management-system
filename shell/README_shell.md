# Shell Task Solutions (Linux Section)

---

## 1. file_search.sh
**Deskripsi:**  
Mencari semua file berdasarkan ekstensi di direktori tertentu.  
**Penggunaan:**  
```bash
./file_search.sh <directory> <extension>
```
**Contoh:**  
```bash
./file_search.sh /home/ages txt
```

---

## 2. system_update.sh
**Deskripsi:**  
Melakukan pembaruan sistem otomatis berdasarkan package manager (`apt`, `yum`, `dnf`).  
**Log file:** `/var/log/system_update.log`

**Penggunaan:**
```bash
sudo ./system_update.sh
```

---

## 3. ssh_keygen.sh
**Deskripsi:**  
Membuat sepasang SSH key (private & public) ke direktori yang diberikan.  
Jika direktori belum ada, script akan membuatnya otomatis.

**Penggunaan:**
```bash
./ssh_keygen.sh /home/ages/.ssh_keys
```

---

## 4. service_control.sh
**Deskripsi:**  
Mengontrol service Linux (start, stop, status) menggunakan `systemctl`.

**Penggunaan:**
```bash
./service_control.sh <start|stop|status> <service_name>
```
**Contoh:**
```bash
./service_control.sh status nginx
```

---

## 5. copy_scp.sh & copy_rsync.sh
**Deskripsi:**  
Menyalin file dari lokal ke server remote menggunakan dua metode berbeda:
- `scp` → salin langsung
- `rsync` → salin dengan sinkronisasi efisien

**Penggunaan:**
```bash
./copy_scp.sh <file_source> <username> <ip_address>
./copy_rsync.sh <file_source> <username> <ip_address>
```
**Contoh:**
```bash
./copy_scp.sh report.csv ubuntu 192.168.1.10
./copy_rsync.sh report.csv ubuntu 192.168.1.10
```

---

## Catatan Umum
- Semua script sudah menggunakan validasi parameter.
- Tambahkan permission eksekusi sebelum menjalankan:
  ```bash
  chmod +x *.sh
  ```
- Script kompatibel dengan distribusi Linux berbasis Debian, RedHat, dan Fedora.
