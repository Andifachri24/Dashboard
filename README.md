# Dasbor Laba Rugi Konsolidasi

Aplikasi web sederhana untuk menampilkan dasbor laba rugi anak perusahaan dan laporan konsolidasinya dari unggahan file Excel.

## Prasyarat

- Python 3.6 atau yang lebih baru
- pip

## Instalasi & Penyiapan

1.  **(Opsional, tapi direkomendasikan) Buat dan aktifkan _virtual environment_:**
    ```bash
    # Untuk macOS/Linux
    python3 -m venv venv
    source venv/bin/activate

    # Untuk Windows
    python -m venv venv
    venv\Scripts\activate
    ```

2.  **Instal dependensi yang diperlukan:**
    Pastikan Anda berada di direktori proyek (folder yang sama dengan file `requirements.txt`), lalu jalankan:
    ```bash
    pip install -r requirements.txt
    ```

## Menjalankan Aplikasi

1.  **Jalankan server Flask:**
    ```bash
    python app.py
    ```
    Aplikasi akan berjalan di `http://127.0.0.1:8080`.

2.  **Buka browser Anda dan akses alamat tersebut.**

## Cara Penggunaan

1.  Pada halaman web, klik tombol **"Pilih File"** untuk memilih file Excel (`.xlsx`) dari komputer Anda.
2.  Klik tombol **"Proses File"**.
3.  Dasbor akan secara otomatis menampilkan grafik perbandingan laba, tabel rincian per anak perusahaan, dan tabel laporan konsolidasi.

### Format File Excel

Pastikan file Excel yang Anda unggah memiliki format yang sesuai agar dapat diproses dengan benar.
- Harus berupa file dengan ekstensi `.xlsx`.
- Data harus berada di *sheet* (lembar kerja) pertama.
- *Sheet* tersebut harus mengandung kolom-kolom dengan nama persis seperti di bawah ini:
    - `Anak Perusahaan`
    - `Pendapatan`
    - `HPP`
    - `Biaya Operasional`
    - `Kontrak Didapat`

Anda dapat menggunakan file `data_contoh.xlsx` yang ada di repositori ini sebagai acuan format.
