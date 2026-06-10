export function exportToCSV(data, filename = 'dashboard_ventas') {
  if (!data || data.length === 0) {
    alert('No hay datos para exportar');
    return;
  }

  const headers = Object.keys(data[0]);
  const rows = data.map(item =>
    headers.map(header => {
      let value = item[header];
      if (typeof value === 'number') {
        value = value.toString();
      }
      if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
        value = `"${value.replace(/"/g, '""')}"`;
      }
      return value;
    }).join(',')
  );

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  alert('✅ Exportación completada');
}

export async function exportToExcel(data, filename = 'dashboard_ventas') {
  try {
    const XLSX = await import('xlsx');
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Ventas');
    XLSX.writeFile(wb, `${filename}_${new Date().toISOString().split('T')[0]}.xlsx`);
    alert('✅ Exportación a Excel completada');
  } catch (error) {
    console.error('Error:', error);
    alert('❌ Error: Instala xlsx con: npm install xlsx');
  }
}

export function exportMetricsReport(metrics, salesData, filename = 'reporte_metricas') {
  const reportData = [
    { Métrica: 'Ventas Totales', Valor: metrics[0]?.valor || '' },
    { Métrica: 'Crecimiento', Valor: metrics[0]?.cambio || '' },
    { Métrica: 'Clientes Activos', Valor: metrics[1]?.valor || '' },
    { Métrica: 'Pedidos', Valor: metrics[2]?.valor || '' },
    { Métrica: 'Ticket Promedio', Valor: metrics[3]?.valor || '' },
    { Métrica: '', Valor: '' },
    { Métrica: 'RESUMEN POR CATEGORÍA', Valor: '' },
    ...Object.entries(salesData?.ventasPorCategoria || {}).map(([cat, val]) => ({
      Métrica: `  ${cat}`,
      Valor: `$${val?.toLocaleString() || 0}`
    })),
  ];

  exportToCSV(reportData, filename);
}