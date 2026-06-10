function RecentSales({ ventas, loading }) {
    if (loading) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="px-4 sm:px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                    <div className="h-6 w-40 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                </div>
                <div className="p-4 sm:p-6 space-y-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="animate-pulse">
                            <div className="flex justify-between">
                                <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
                                <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                <h3 className="font-semibold text-gray-800 dark:text-white">Ventas Recientes</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 sm:hidden">
                    Desliza para ver más →
                </p>
            </div>

            {/* Versión desktop: tabla */}
            <div className="hidden sm:block overflow-x-auto">
                <table className="min-w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                                Cliente
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                                Producto
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                                Monto
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                                Fecha
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {ventas.map((venta) => (
                            <tr key={venta.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                <td className="px-6 py-3 text-sm text-gray-800 dark:text-white">{venta.cliente}</td>
                                <td className="px-6 py-3 text-sm text-gray-600 dark:text-gray-300">{venta.producto}</td>
                                <td className="px-6 py-3 text-sm font-medium text-green-600 dark:text-green-400">
                                    ${venta.monto.toLocaleString()}
                                </td>
                                <td className="px-6 py-3 text-sm text-gray-500 dark:text-gray-400">{venta.fecha}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Versión móvil: tarjetas */}
            <div className="sm:hidden divide-y divide-gray-100 dark:divide-gray-700">
                {ventas.map((venta) => (
                    <div key={venta.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <p className="font-medium text-gray-800 dark:text-white">{venta.cliente}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{venta.producto}</p>
                            </div>
                            <p className="text-lg font-bold text-green-600 dark:text-green-400">
                                ${venta.monto.toLocaleString()}
                            </p>
                        </div>
                        <p className="text-xs text-gray-400 dark:text-gray-500">{venta.fecha}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default RecentSales;