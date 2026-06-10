import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useTheme } from '../context/ThemeContext';

ChartJS.register(ArcElement, Tooltip, Legend);

function CategoryChart({ data, loading }) {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const categories = Object.keys(data);
    const values = Object.values(data);
    const total = values.reduce((a, b) => a + b, 0);

    const colors = [
        '#3b82f6', // blue
        '#8b5cf6', // purple
        '#10b981', // green
        '#f59e0b', // orange
        '#ef4444', // red
    ];

    const chartData = {
        labels: categories,
        datasets: [
            {
                data: values,
                backgroundColor: colors,
                borderColor: isDark ? '#1f2937' : 'white',
                borderWidth: 2,
                hoverOffset: 15,
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    color: isDark ? '#e5e7eb' : '#374151',
                    usePointStyle: true,
                    boxWidth: 10,
                    font: { size: 12 }
                }
            },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        const label = context.label || '';
                        const value = context.parsed || 0;
                        const percentage = ((value / total) * 100).toFixed(1);
                        return `${label}: $${value.toLocaleString()} (${percentage}%)`;
                    }
                },
                backgroundColor: isDark ? 'rgba(0,0,0,0.9)' : 'rgba(0,0,0,0.8)',
                titleColor: '#e5e7eb',
                bodyColor: '#e5e7eb',
            }
        },
        cutout: '60%',
    };

    if (loading) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4">
                <div className="animate-pulse">
                    <div className="h-6 w-48 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
                    <div className="h-64 bg-gray-100 dark:bg-gray-700 rounded flex items-center justify-center">
                        <div className="text-gray-400 dark:text-gray-500">Cargando gráfico...</div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4">
                Ventas por Categoría
            </h3>
            <div className="h-64">
                <Doughnut data={chartData} options={options} />
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                    Total: <span className="font-bold text-gray-800 dark:text-white">${total.toLocaleString()}</span>
                </p>
            </div>
        </div>
    );
}

export default CategoryChart;