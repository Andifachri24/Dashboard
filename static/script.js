document.addEventListener('DOMContentLoaded', () => {
    const uploadForm = document.getElementById('upload-form');
    const fileInput = document.getElementById('file-input');
    const statusMessage = document.getElementById('status-message');
    const dashboardContent = document.getElementById('dashboard-content');
    const subsidiaryTableContainer = document.getElementById('subsidiary-table-container');
    const consolidatedTableContainer = document.getElementById('consolidated-table-container');
    const profitChartCanvas = document.getElementById('profit-chart').getContext('2d');

    let profitChart = null;

    // Fungsi bantuan untuk memformat angka ke format mata uang Rupiah
    const formatCurrency = (value) => new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);

    uploadForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!fileInput.files.length) {
            statusMessage.textContent = 'Silakan pilih file untuk diunggah.';
            statusMessage.className = 'status error';
            return;
        }

        const formData = new FormData();
        formData.append('file', fileInput.files[0]);

        statusMessage.textContent = 'Memproses file...';
        statusMessage.className = 'status';
        dashboardContent.classList.add('hidden');

        try {
            const response = await fetch('/upload', {
                method: 'POST',
                body: formData,
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Gagal mengunggah file.');
            }

            statusMessage.textContent = 'File berhasil diproses!';
            statusMessage.className = 'status';

            renderDashboard(result);

        } catch (error) {
            statusMessage.textContent = `Error: ${error.message}`;
            statusMessage.className = 'status error';
        }
    });

    function renderDashboard(data) {
        renderSubsidiaryTable(data.subsidiary_data);
        renderConsolidatedTable(data.consolidated_data);
        renderProfitChart(data.subsidiary_data);
        dashboardContent.classList.remove('hidden');
    }

    function createTable(headers, rows) {
        const table = document.createElement('table');
        const thead = table.createTHead();
        const tbody = table.createTBody();

        const headerRow = thead.insertRow();
        headers.forEach(text => {
            const th = document.createElement('th');
            th.textContent = text;
            headerRow.appendChild(th);
        });

        rows.forEach(rowData => {
            const row = tbody.insertRow();
            rowData.forEach(cellData => {
                const cell = row.insertCell();
                cell.textContent = cellData;
            });
        });

        return table;
    }

    function renderSubsidiaryTable(subsidiaries) {
        subsidiaryTableContainer.innerHTML = '';
        const headers = ['Anak Perusahaan', 'Pendapatan', 'HPP', 'Biaya Operasional', 'Laba'];
        const rows = subsidiaries.map(s => [
            s['Anak Perusahaan'],
            formatCurrency(s.Pendapatan),
            formatCurrency(s.HPP),
            formatCurrency(s['Biaya Operasional']),
            formatCurrency(s.Laba)
        ]);
        subsidiaryTableContainer.appendChild(createTable(headers, rows));
    }

    function renderConsolidatedTable(consolidated) {
        consolidatedTableContainer.innerHTML = '';
        const headers = ['Deskripsi', 'Jumlah'];
        const rows = [
            ['Total Pendapatan', formatCurrency(consolidated.Pendapatan)],
            ['Total HPP', formatCurrency(consolidated.HPP)],
            ['Total Biaya Operasional', formatCurrency(consolidated['Biaya Operasional'])],
            ['Total Laba', formatCurrency(consolidated.Laba)],
            ['Total Kontrak Didapat', consolidated['Kontrak Didapat']]
        ];
        consolidatedTableContainer.appendChild(createTable(headers, rows));
    }

    function renderProfitChart(subsidiaries) {
        if (profitChart) {
            profitChart.destroy();
        }

        const labels = subsidiaries.map(s => s['Anak Perusahaan']);
        const data = subsidiaries.map(s => s.Laba);

        profitChart = new Chart(profitChartCanvas, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Laba Bersih',
                    data: data,
                    backgroundColor: 'rgba(57, 73, 171, 0.8)',
                    borderColor: 'rgba(57, 73, 171, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: value => new Intl.NumberFormat('id-ID').format(value)
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: context => `${context.dataset.label}: ${formatCurrency(context.raw)}`
                        }
                    }
                }
            }
        });
    }
});
