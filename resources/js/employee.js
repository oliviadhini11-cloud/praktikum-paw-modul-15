import DataTable from 'datatables.net-bs5';
import Chart from 'chart.js/auto';

const employeeTable = document.getElementById('employeeTable');

if (employeeTable) {
    new DataTable(employeeTable, {
        serverSide: true,
        processing: true,
        ajax: '/getEmployees',
        columns: [
            { data: 'id', name: 'id', visible: false },
            { data: 'DT_RowIndex', name: 'DT_RowIndex', orderable: false, searchable: false },
            { data: 'firstname', name: 'firstname' },
            { data: 'lastname', name: 'lastname' },
            { data: 'email', name: 'email' },
            { data: 'age', name: 'age' },
            { data: 'position.name', name: 'position.name' },
            { data: 'actions', name: 'actions', orderable: false, searchable: false },
        ],
        order: [[0, 'desc']],
        lengthMenu: [10, 25, 50, 100, { label: 'All', value: -1 }],
    });
}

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
                        data: result.data
                    }]
                }
            });
        });
}
