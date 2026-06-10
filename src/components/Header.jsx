import { TrendingUp, Moon, Sun, Download, FileSpreadsheet, FileText } from "lucide-react";
import { useState, useEffect, useRef } from "react";

function Header({ onExportCSV, onExportExcel, onExportReport }) {
    const [showExportMenu, setShowExportMenu] = useState(false);
    const [theme, setTheme] = useState('light');
    const menuRef = useRef(null);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setTheme(savedTheme);
            if (savedTheme === 'dark') {
                document.documentElement.classList.add('dark');
            }
        }
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowExportMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        if (newTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    return (
        <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                            <TrendingUp className="text-white" size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-800 dark:text-white">SalesDashboard</h1>
                            <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">Panel de control analítico</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {/* Botón Exportar */}
                        <div className="relative" ref={menuRef}>
                            <button
                                onClick={() => setShowExportMenu(!showExportMenu)}
                                className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 rounded-lg transition-colors"
                            >
                                <Download size={18} />
                                <span className="text-sm hidden sm:inline">Exportar</span>
                            </button>

                            {showExportMenu && (
                                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border z-10">
                                    <button onClick={() => { onExportCSV?.(); setShowExportMenu(false); }} className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2 rounded-t-lg">
                                        <FileText size={16} /> CSV
                                    </button>
                                    <button onClick={() => { onExportExcel?.(); setShowExportMenu(false); }} className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2">
                                        <FileSpreadsheet size={16} /> Excel
                                    </button>
                                    <button onClick={() => { onExportReport?.(); setShowExportMenu(false); }} className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2 rounded-b-lg border-t">
                                        <Download size={16} /> Reporte completo
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Botón Modo Oscuro */}
                        <button onClick={toggleTheme} className="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 rounded-lg">
                            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} className="text-yellow-500" />}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;