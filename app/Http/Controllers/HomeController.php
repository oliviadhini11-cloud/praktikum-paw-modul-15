<?php

namespace App\Http\Controllers;

use App\Models\Position;
use Illuminate\Http\Request;

use App\Models\Employee;

class HomeController extends Controller
{
    function index()
    {
        $pageTitle = 'Home';

        $positions = Position::withCount('employees')->get();

        $ageLabels = ['20-29 Tahun', '30-39 Tahun', '40-50 Tahun'];

        $ageCounts = [
            Employee::whereBetween('age', [20, 29])->count(),
            Employee::whereBetween('age', [30, 39])->count(),
            Employee::whereBetween('age', [40, 50])->count(),
        ];

        return view('home', [
            'pageTitle' => $pageTitle,
            'labels' => $positions->pluck('name'),
            'counts' => $positions->pluck('employees_count'),
            'ageLabels' => $ageLabels,
            'ageCounts' => $ageCounts,
        ]);
    }

    public function chartData()
    {
        $positions = Position::withCount('employees')->get();

        return response()->json([
            'labels' => $positions->pluck('name'),
            'data' => $positions->pluck('employees_count'),
        ]);
    }
}
