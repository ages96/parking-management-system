# Python Pandas Data Scripting

---

## Deskripsi
Menggabungkan beberapa file CSV (branch_a, branch_b, branch_c), membersihkan data, menghapus duplikat, dan menghitung total penjualan per cabang.

---

## Langkah-langkah Penyelesaian

### 1️Gabungkan Semua File CSV
Menggunakan `pd.concat()` untuk menggabungkan ketiga file CSV ke dalam satu DataFrame:
```python
dataframes = [pd.read_csv(f) for f in files]
df = pd.concat(dataframes, ignore_index=True)
```

### 2️Bersihkan Data
Hapus baris yang memiliki nilai kosong pada kolom `transaction_id`, `date`, atau `customer_id`:
```python
df.dropna(subset=["transaction_id", "date", "customer_id"], inplace=True)
```

### 3️Konversi Kolom `date`
Agar bisa disortir dengan benar:
```python
df["date"] = pd.to_datetime(df["date"], errors="coerce")
```

### 4️Hilangkan Duplikat
Ambil transaksi dengan `transaction_id` yang sama berdasarkan tanggal terbaru:
```python
df.sort_values("date", ascending=False, inplace=True)
df = df.drop_duplicates(subset="transaction_id", keep="first")
```

### 5️Hitung Total Penjualan
Tambahkan kolom `total = quantity * price`, lalu hitung total per cabang:
```python
df["total"] = df["quantity"] * df["price"]
total_sales = df.groupby("branch")["total"].sum().reset_index()
```

### 6️Simpan Hasil ke File Baru
```python
total_sales.to_csv("total_sales_per_branch.csv", index=False)
```

---

## Hasil Akhir (`total_sales_per_branch.csv`)
| branch | total  |
|--------|---------|
| A | 245.0 |
| B | 405.0 |
| C | 430.0 |

*(Angka di atas hanya contoh; hasil asli tergantung dataset akhir setelah cleaning dan dedup.)*

---

## Penjelasan Tambahan
- `dropna()` memastikan hanya data valid yang diproses.
- `drop_duplicates()` memastikan tidak ada transaksi ganda.
- Menggunakan `datetime` membantu memvalidasi format tanggal.
- Hasil akhir mudah digunakan untuk laporan atau visualisasi.

---

## Kesimpulan
Script `merge_sales.py`:
- Menggabungkan semua file cabang
- Membersihkan data
- Menghapus duplikat
- Menghitung total penjualan per cabang
- Menyimpan hasil ke file CSV baru
