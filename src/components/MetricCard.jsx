function MetricCard({ titulo, valor, cambio, icono: Icono, color, loading }) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 sm:p-6 hover:shadow-md transition-all">
            <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-1 truncate">
                        {titulo}
                    </p>
                    {loading ? (
                        <div className="h-6 sm:h-8 w-20 sm:w-28 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                    ) : (
                        <p className="text-lg sm:text-2xl font-bold text-gray-800 dark:text-white truncate">
                            {valor}
                        </p>
                    )}
                    {cambio && !loading && (
                        <p className="text-xs text-green-600 dark:text-green-400 mt-1 sm:mt-2">
                            <span className="font-medium">{cambio}</span>
                            <span className="hidden sm:inline"> vs mes anterior</span>
                        </p>
                    )}
                </div>
                <div className={`p-2 sm:p-3 rounded-full bg-gray-50 dark:bg-gray-700 flex-shrink-0 ml-2 ${color}`}>
                    <Icono size={20} className="sm:w-6 sm:h-6" />
                </div>
            </div>
        </div>
    );
}

export default MetricCard;