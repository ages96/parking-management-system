import pandas as pd
from datetime import datetime

# List file CSV yang akan digabung
files = ["branch_a.csv", "branch_b.csv", "branch_c.csv"]

# Gabungkan semua CSV menjadi satu DataFrame
dataframes = [pd.read_csv(f) for f in files]
df = pd.concat(dataframes, ignore_index=True)

# 1️⃣ Hapus baris dengan nilai NaN pada kolom penting
df.dropna(subset=["transaction_id", "date", "customer_id"], inplace=True)

# 2️⃣ Ubah format kolom date menjadi datetime
df["date"] = pd.to_datetime(df["date"], errors="coerce")

# 3️⃣ Hilangkan duplikat berdasarkan transaction_id (ambil data dengan tanggal terbaru)
df.sort_values("date", ascending=False, inplace=True)
df = df.drop_duplicates(subset="transaction_id", keep="first")

# 4️⃣ Hitung total penjualan per cabang
df["total"] = df["quantity"] * df["price"]
total_sales = df.groupby("branch")["total"].sum().reset_index()

# 5️⃣ Simpan hasil ke file baru
output_file = "total_sales_per_branch.csv"
total_sales.to_csv(output_file, index=False)

print("Data berhasil digabung dan disimpan ke:", output_file)
print(total_sales)
