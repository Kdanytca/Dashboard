import { useState } from "react";
import { RefreshCw, DollarSign, Users, ShoppingBag, TrendingUp } from "lucide-react";

import Header from "./components/Header";
import MetricCard from "./components/MetricCard";
import SalesChart from "./components/SalesChart";
import CategoryChart from "./components/CategoryChart";
import RecentSales from "./components/RecentSales";

import { mockData, generarDatosAleatorios } from "./data/mockData";
import { exportToCSV, exportToExcel, exportMetricsReport } from "./utils/exportUtils";

function App() {
  const [loading, setLoading] = useState(false);
  const [salesData, setSalesData] = useState(mockData);

  const metricas = [
    {
      titulo: "Ventas Totales",
      valor: `$${salesData.totalVentas.toLocaleString()}`,
      cambio: `+${salesData.crecimiento}%`,
      icono: DollarSign,
      color: "text-green-500"
    },
    {
      titulo: "Clientes Activos",
      valor: salesData.clientes.toLocaleString(),
      cambio: "+12%",
      icono: Users,
      color: "text-blue-500"
    },
    {
      titulo: "Pedidos Completados",
      valor: salesData.pedidos.toLocaleString(),
      cambio: "+8%",
      icono: ShoppingBag,
      color: "text-purple-500"
    },
    {
      titulo: "Ticket Promedio",
      valor: `$${Math.round(salesData.totalVentas / salesData.pedidos).toLocaleString()}`,
      cambio: "+5%",
      icono: TrendingUp,
      color: "text-orange-500"
    },
  ];

  const actualizarDatos = () => {
    setLoading(true);
    setTimeout(() => {
      const nuevosDatos = generarDatosAleatorios();
      setSalesData(prev => ({
        ...prev,
        totalVentas: nuevosDatos.totalVentas,
        crecimiento: nuevosDatos.crecimiento,
        clientes: nuevosDatos.clientes,
        pedidos: nuevosDatos.pedidos,
        ventasPorMes: prev.ventasPorMes.map(mes => mes * (0.95 + Math.random() * 0.1)),
        ventasPorCategoria: Object.fromEntries(
          Object.entries(prev.ventasPorCategoria).map(([key, value]) => [
            key,
            value * (0.9 + Math.random() * 0.2)
          ])
        )
      }));
      setLoading(false);
    }, 800);
  };

  const handleExportCSV = () => {
    exportToCSV(salesData.ventasRecientes, 'ventas_recientes');
  };

  const handleExportExcel = async () => {
    await exportToExcel(salesData.ventasRecientes, 'ventas_recientes');
  };

  const handleExportReport = () => {
    exportMetricsReport(metricas, salesData, 'reporte_completo');
  };

  const meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header
        onExportCSV={handleExportCSV}
        onExportExcel={handleExportExcel}
        onExportReport={handleExportReport}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
              Dashboard de Ventas
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Panel de control con gráficas dinámicas
            </p>
          </div>

          <button
            onClick={actualizarDatos}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
            {loading ? "Actualizando..." : "Actualizar datos"}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metricas.map((m, idx) => (
            <MetricCard key={idx} {...m} loading={loading} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <SalesChart data={salesData.ventasPorMes} meses={meses} loading={loading} />
          </div>
          <div>
            <CategoryChart data={salesData.ventasPorCategoria} loading={loading} />
          </div>
        </div>

        <RecentSales ventas={salesData.ventasRecientes} loading={loading} />
      </main>
    </div>
  );
}

import { ThemeProvider } from "./context/ThemeContext";

export default function AppWrapper() {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
}