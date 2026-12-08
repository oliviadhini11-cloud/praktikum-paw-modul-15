import DataTable from 'datatables.net-bs5';
import Chart from 'chart.js/auto';

// Kode grafik
const chartElement = document.getElementById('employeeChart');

if (chartElement) {
    fetch('/chart-data')
        .then(response => response.json())
        .then(result => {
            new Chart(chartElement, {
                type: 'bar',
                data: {
                    labels: result.labels,
                    datasets: [{
                        label: 'Jumlah Karyawan',
                        data: result.data,
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true
                }
            });
        })
        .catch(error => {
            console.error('Gagal mengambil data grafik:', error);
        });
}
