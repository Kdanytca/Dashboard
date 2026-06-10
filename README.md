# Dashboard de Ventas

Panel de control analítico con gráficas dinámicas para visualización de ventas mensuales y métricas de rendimiento comercial.

## Descripcion

Aplicacion web desarrollada en React que permite visualizar metricas clave de ventas a traves de graficas interactivas. El dashboard incluye indicadores de rendimiento, evolucion de ventas mensuales, distribucion por categorias y registro de ventas recientes.

## Tecnologias

- React 18
- Chart.js para graficas interactivas
- Tailwind CSS para estilos y diseño responsive
- Vite como herramienta de construccion
- Lucide React para iconos
- SheetJS para exportacion de datos a Excel

## Caracteristicas

- Visualizacion de metricas clave: ventas totales, clientes activos, pedidos completados y ticket promedio
- Grafica de linea con evolucion de ventas mensuales
- Grafica de dona con distribucion de ventas por categoria
- Tabla con ventas recientes
- Actualizacion dinamica de datos simulando llamada a API
- Modo oscuro con persistencia en localStorage
- Exportacion de datos a CSV y Excel
- Diseño completamente responsive para movil, tablet y desktop
- Skeleton loaders durante la carga de datos

## Instalacion

PASO 1: Clonar el repositorio

git clone https://github.com/Kdanytca/Dashboard

PASO 2: Navegar al directorio

cd tu-repositorio

PASO 3: Instalar dependencias

npm install

PASO 4: Iniciar servidor de desarrollo

npm run dev

La aplicacion estara disponible en http://localhost:5173

## Estructura del proyecto

src/
├── components/
│   ├── Header.jsx
│   ├── MetricCard.jsx
│   ├── SalesChart.jsx
│   ├── CategoryChart.jsx
│   └── RecentSales.jsx
├── context/
│   └── ThemeContext.jsx
├── data/
│   └── mockData.js
├── utils/
│   └── exportUtils.js
├── App.jsx
└── main.jsx

## Scripts disponibles

npm run dev - Inicia servidor de desarrollo
npm run build - Genera build de produccion
npm run preview - Previsualiza build localmente
npm run deploy - Despliega a GitHub Pages

## Despliegue en GitHub Pages

PASO 1: Instalar gh-pages

npm install --save-dev gh-pages

PASO 2: Configurar package.json

{
  "homepage": "https://github.com/Kdanytca/Dashboard",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}

PASO 3: Configurar vite.config.js

export default defineConfig({
  base: '/tu-repositorio/',
  plugins: [react()]
})

PASO 4: Desplegar

npm run deploy

PASO 5: Activar GitHub Pages
- Ir a Settings > Pages
- Seleccionar rama gh-pages
- Guardar

## Responsividad

El dashboard se adapta a diferentes tamaños de pantalla:

- Movil: una columna, tarjetas apiladas verticalmente
- Tablet: dos columnas en metricas, tabla horizontal
- Desktop: cuatro columnas en metricas, layout completo

## Modo oscuro

El dashboard incluye modo oscuro que:
- Se activa mediante boton en el header
- Persiste en localStorage
- Detecta preferencia del sistema operativo
- Aplica colores a todos los componentes y graficas

## Exportacion de datos

Opciones disponibles:
- CSV: Exporta las ventas recientes a archivo CSV
- Excel: Exporta las ventas recientes a archivo XLSX
- Reporte completo: Exporta metricas resumidas y ventas por categoria

## Datos simulados

El sistema incluye datos de ejemplo:
- Ventas mensuales para 12 meses
- Ventas por categoria con 5 categorias
- 5 ventas recientes con cliente, producto, monto y fecha
- Funcion de actualizacion que genera datos aleatorios

## Navegadores soportados

- Chrome (version 90 y superiores)
- Firefox (version 88 y superiores)
- Safari (version 14 y superiores)
- Edge (version 90 y superiores)

## Licencia

Distribuido bajo licencia MIT. Ver archivo LICENSE para mas informacion.

## Contacto

Nombre - kevinvasquezalegria@gmail.com

Link del proyecto: https://github.com/Kdanytca/Dashboard