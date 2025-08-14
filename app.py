import pandas as pd
from flask import Flask, request, render_template, jsonify
import os

app = Flask(__name__)

@app.route('/')
def index():
    """Menampilkan halaman utama."""
    return render_template('index.html')

@app.route('/upload', methods=['POST'])
def upload_file():
    """Menerima unggahan file dan memproses data."""
    if 'file' not in request.files:
        return jsonify({'error': 'Tidak ada bagian file dalam permintaan'}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'Tidak ada file yang dipilih'}), 400

    if file and file.filename.endswith('.xlsx'):
        try:
            # Membaca file Excel
            df = pd.read_excel(file, engine='openpyxl')

            # Validasi kolom yang diperlukan
            required_columns = ['Anak Perusahaan', 'Pendapatan', 'HPP', 'Biaya Operasional', 'Kontrak Didapat']
            if not all(col in df.columns for col in required_columns):
                 return jsonify({'error': f'File Excel harus memiliki kolom: {", ".join(required_columns)}'}), 400

            # Proses Data: Hitung Laba untuk setiap anak perusahaan
            df['Laba'] = df['Pendapatan'] - df['HPP'] - df['Biaya Operasional']

            # Konsolidasi: Jumlahkan semua kolom numerik
            consolidated = df.sum(numeric_only=True).to_dict()

            # Siapkan data untuk respons JSON
            subsidiary_data = df.to_dict(orient='records')

            return jsonify({
                'subsidiary_data': subsidiary_data,
                'consolidated_data': consolidated
            })

        except Exception as e:
            return jsonify({'error': f'Terjadi kesalahan saat memproses file: {str(e)}'}), 500
    else:
        return jsonify({'error': 'Format file tidak didukung. Harap unggah file .xlsx'}), 400

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080)
