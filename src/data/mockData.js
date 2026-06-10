export const mockData = {
    totalVentas: 48750,
    crecimiento: 23.5,
    clientes: 342,
    pedidos: 1256,
    ventasPorMes: [32500, 34200, 36800, 39500, 42100, 44800, 46700, 47800, 48500, 49200, 49800, 48750],
    ventasPorCategoria: {
        Electronica: 18500,
        Ropa: 12200,
        Hogar: 9800,
        Deportes: 5250,
        Libros: 3000
    },
    ventasRecientes: [
        { id: 1, cliente: "María García", producto: "Laptop Pro", monto: 1299, fecha: "2026-01-15" },
        { id: 2, cliente: "Juan Pérez", producto: "Auriculares Wireless", monto: 89, fecha: "2026-01-14" },
        { id: 3, cliente: "Ana López", producto: "Smartwatch", monto: 249, fecha: "2026-01-14" },
        { id: 4, cliente: "Carlos Ruiz", producto: "Teclado Mecánico", monto: 120, fecha: "2026-01-13" },
        { id: 5, cliente: "Laura Fernández", producto: "Monitor 24\"", monto: 320, fecha: "2026-01-13" },
    ],
};

// Función para generar datos aleatorios (simula API)
export const generarDatosAleatorios = () => ({
    totalVentas: Math.floor(45000 + Math.random() * 8000),
    crecimiento: +(18 + Math.random() * 12).toFixed(1),
    clientes: Math.floor(300 + Math.random() * 80),
    pedidos: Math.floor(1100 + Math.random() * 300),
});