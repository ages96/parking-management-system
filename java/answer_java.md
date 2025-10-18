# Java Section Answers

## 1️Bagaimana memori untuk list dialokasikan dan dikelola dalam metode `createList`?

Setiap kali objek `Node` dibuat menggunakan `new Node(data)`, Java akan:
- Mengalokasikan memori di **heap** untuk objek baru.
- Menyimpan referensinya di variabel (`head`, `next`, atau `current`).
- Menetapkan referensi `next` untuk menghubungkan antar node.

Garbage Collector (GC) Java akan otomatis menangani penghapusan objek yang **tidak lagi direferensikan**, jadi developer tidak perlu mengelola memori secara manual seperti di C/C++.

---

## 2️Apa yang akan terjadi pada memori yang dialokasikan untuk list setelah metode `createList` selesai dieksekusi?

Jika referensi `head` masih dipegang oleh variabel lain di luar metode (misalnya di instance objek), maka seluruh list masih aktif di memori.  
Namun, jika referensi `head` keluar dari scope dan tidak ada variabel lain yang menyimpannya, semua `Node` yang tidak direferensikan lagi akan dianggap **eligible for Garbage Collection** — artinya memori akan dilepaskan otomatis oleh GC.

---

## 3️Apakah ada potensi kebocoran memori dalam kode di atas? Jelaskan.

Secara umum **tidak ada memory leak eksplisit**, karena Java memiliki GC.  
Namun, *potensi kebocoran memori logis* bisa terjadi jika:
- Kita masih menyimpan referensi ke `Node` lama yang tidak digunakan lagi.
- Terdapat *circular reference* (misalnya `node.next = node` atau dua node yang saling mereferensikan) **dan** masih ada referensi aktif ke salah satu node, sehingga GC tidak bisa menghapusnya.

Dalam kode `PairSum`, tidak ada referensi siklik, jadi **tidak ada memory leak.**
Frekuensi map (`HashMap`) akan otomatis dibersihkan ketika keluar dari scope, selama tidak ada referensi global.

---

## 4️Penjelasan tambahan tentang Garbage Collection (GC)

- GC bekerja di background untuk mendeteksi objek yang tidak lagi direferensikan.
- Ketika ditemukan, memori tersebut akan dilepaskan untuk digunakan kembali.
- Developer dapat memaksa GC dengan `System.gc()`, tetapi umumnya tidak disarankan karena GC dikelola otomatis oleh JVM.

---

## Kesimpulan
- Memori dialokasikan di heap untuk setiap `Node`.
- GC membebaskan memori otomatis ketika objek tidak direferensikan lagi.
- Tidak ada memory leak nyata pada kode yang diberikan.
