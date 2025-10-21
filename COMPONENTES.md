# Documentación de Componentes VRI Dashboard

## Componentes Creados

Todos los componentes han sido creados exitosamente y compilados sin errores. A continuación se detalla cada componente con sus props y ejemplos de uso.

---

## 1. COMPONENTES BASE UI

### Card.jsx
**Ubicación:** `src/components/ui/Card.jsx`

**Descripción:** Tarjeta base reutilizable con variantes de estilo y efectos hover.

**Props:**
- `title` (string, opcional): Título de la tarjeta
- `children` (ReactNode, requerido): Contenido de la tarjeta
- `className` (string, opcional): Clases CSS adicionales
- `variant` ('default' | 'accent' | 'danger' | 'success', default: 'default'): Variante de estilo
- `onClick` (function, opcional): Handler para hacer la card clickeable

**Ejemplo de uso:**
```jsx
import { Card } from '@/components';

<Card title="Estadísticas" variant="accent">
  <p>Contenido de la tarjeta</p>
</Card>
```

---

### KPICard.jsx
**Ubicación:** `src/components/ui/KPICard.jsx`

**Descripción:** Tarjeta especializada para mostrar KPIs con icono, valor destacado y tendencia.

**Props:**
- `title` (string, requerido): Título del KPI
- `value` (string | number, requerido): Valor principal del KPI
- `description` (string, opcional): Descripción o contexto
- `trend` ('up' | 'down' | 'stable', opcional): Tendencia del indicador
- `icon` (string, default: 'activity'): Nombre del icono de lucide-react
- `color` (string hex, default: '#6366f1'): Color del indicador
- `className` (string, opcional): Clases CSS adicionales

**Iconos disponibles:** database, users, file-text, activity, award, check-circle, calendar, trending-up, trending-down

**Ejemplo de uso:**
```jsx
import { KPICard } from '@/components';

<KPICard
  title="Total de Trámites"
  value="34,129"
  description="Trámites totales en el sistema (2016-2025)"
  icon="file-text"
  color="#10b981"
  trend="up"
/>
```

---

### Badge.jsx
**Ubicación:** `src/components/ui/Badge.jsx`

**Descripción:** Insignia/etiqueta para mostrar estados, categorías o información breve.

**Props:**
- `children` (ReactNode, requerido): Contenido del badge
- `variant` ('success' | 'warning' | 'error' | 'info' | 'neutral', default: 'neutral'): Variante de color
- `className` (string, opcional): Clases CSS adicionales

**Ejemplo de uso:**
```jsx
import { Badge } from '@/components';

<Badge variant="success">Activo</Badge>
<Badge variant="warning">En Revisión</Badge>
<Badge variant="error">Descontinuado</Badge>
```

---

### Table.jsx
**Ubicación:** `src/components/ui/Table.jsx`

**Descripción:** Tabla profesional responsive con hover effects.

**Props:**
- `headers` (string[], requerido): Array de encabezados de columna
- `data` (Object[], requerido): Array de objetos con los datos
- `className` (string, opcional): Clases CSS adicionales
- `striped` (boolean, default: false): Alternar colores de fila

**Ejemplo de uso:**
```jsx
import { Table } from '@/components';

const headers = ['Año', 'Trámites', 'Sustentaciones'];
const data = [
  { año: '2024', trámites: 6497, sustentaciones: 2157 },
  { año: '2023', trámites: 4608, sustentaciones: 1076 }
];

<Table headers={headers} data={data} striped />
```

---

## 2. COMPONENTES DE GRÁFICOS

### LineChart.jsx
**Ubicación:** `src/components/charts/LineChart.jsx`

**Descripción:** Gráfico de líneas responsive con Recharts para tendencias temporales.

**Props:**
- `data` (Object[], requerido): Array de objetos con los datos
- `xKey` (string, requerido): Key para el eje X
- `yKeys` (string[], requerido): Array de keys para las líneas del eje Y
- `colors` (Object, opcional): Objeto con colores por yKey (hex)
- `title` (string, opcional): Título del gráfico
- `height` (number, default: 400): Altura en píxeles
- `className` (string, opcional): Clases CSS adicionales

**Ejemplo de uso:**
```jsx
import { LineChart } from '@/components';
import chartsData from '@/data/charts-data.json';

<LineChart
  data={chartsData.graficos.tramitesPorAnoLinea.datos}
  xKey="year"
  yKeys={['Tipo 3', 'Tipo 1', 'Tipo 2']}
  colors={{
    'Tipo 3': '#ef4444',
    'Tipo 1': '#3b82f6',
    'Tipo 2': '#f59e0b'
  }}
  title="Evolución de Trámites por Tipo"
  height={400}
/>
```

---

### BarChart.jsx
**Ubicación:** `src/components/charts/BarChart.jsx`

**Descripción:** Gráfico de barras responsive (apilado o agrupado).

**Props:**
- `data` (Object[], requerido): Array de objetos con los datos
- `xKey` (string, requerido): Key para el eje X
- `yKeys` (string[], requerido): Array de keys para las barras del eje Y
- `colors` (Object, opcional): Objeto con colores por yKey (hex)
- `title` (string, opcional): Título del gráfico
- `height` (number, default: 400): Altura en píxeles
- `stacked` (boolean, default: false): Si true, barras apiladas
- `className` (string, opcional): Clases CSS adicionales

**Ejemplo de uso:**
```jsx
import { BarChart } from '@/components';

<BarChart
  data={chartsData.graficos.sustentacionesPorAno.datos}
  xKey="year"
  yKeys={['sustentaciones']}
  colors={{ sustentaciones: '#8b5cf6' }}
  title="Sustentaciones de Tesis por Año"
  height={400}
/>

// Barras apiladas
<BarChart
  data={chartsData.graficos.tramitesPorAnoBarrasApiladas.datos}
  xKey="year"
  yKeys={['Tipo 3', 'Tipo 1', 'Tipo 2', 'Tipo 0']}
  stacked={true}
  title="Composición de Trámites por Año"
/>
```

---

### PieChart.jsx
**Ubicación:** `src/components/charts/PieChart.jsx`

**Descripción:** Gráfico circular con labels y porcentajes.

**Props:**
- `data` (Object[], requerido): Array de objetos con los datos
- `nameKey` (string, requerido): Key para el nombre de cada segmento
- `valueKey` (string, requerido): Key para el valor de cada segmento
- `colors` (string[], opcional): Array de colores (hex) para cada segmento
- `title` (string, opcional): Título del gráfico
- `height` (number, default: 400): Altura en píxeles
- `className` (string, opcional): Clases CSS adicionales

**Ejemplo de uso:**
```jsx
import { PieChart } from '@/components';

<PieChart
  data={chartsData.graficos.estadosTipo3.datos}
  nameKey="name"
  valueKey="value"
  title="Distribución de Estados - Tesis Tipo 3"
  height={400}
/>
```

---

### AreaChart.jsx
**Ubicación:** `src/components/charts/AreaChart.jsx`

**Descripción:** Gráfico de área para evolución temporal (apilado o no).

**Props:**
- `data` (Object[], requerido): Array de objetos con los datos
- `xKey` (string, requerido): Key para el eje X
- `yKeys` (string[], requerido): Array de keys para las áreas del eje Y
- `colors` (Object, opcional): Objeto con colores por yKey (hex)
- `title` (string, opcional): Título del gráfico
- `height` (number, default: 400): Altura en píxeles
- `stacked` (boolean, default: false): Si true, áreas apiladas
- `className` (string, opcional): Clases CSS adicionales

**Ejemplo de uso:**
```jsx
import { AreaChart } from '@/components';

<AreaChart
  data={chartsData.graficos.transicionSistema.datos}
  xKey="year"
  yKeys={['Tipo 3', 'Tipo 1', 'Tipo 2']}
  colors={{
    'Tipo 3': '#ef4444',
    'Tipo 1': '#3b82f6',
    'Tipo 2': '#f59e0b'
  }}
  title="Transición del Sistema Tradicional al Nuevo"
  stacked={true}
  height={400}
/>
```

---

## 3. COMPONENTES DE LAYOUT

### Sidebar.jsx
**Ubicación:** `src/components/layout/Sidebar.jsx`

**Descripción:** Navegación lateral del dashboard con items de menú y responsive collapse.

**Items de Navegación:**
- Dashboard (/) - Icono: LayoutDashboard
- Bases de Datos (/databases) - Icono: Database
- Trámites (/tramites) - Icono: FileText
- Timeline (/timeline) - Icono: Clock

**Features:**
- Responsive: Colapsable en móvil
- Overlay para móvil
- Active state con react-router-dom

**Ejemplo de uso:**
```jsx
import { Sidebar } from '@/components';

<Sidebar />
```

---

### Header.jsx
**Ubicación:** `src/components/layout/Header.jsx`

**Descripción:** Encabezado principal del dashboard con título, periodo y logo.

**Muestra:**
- Título: "Sistema VRI UNAP - Dashboard Analítico"
- Periodo: "2016-2025"
- Última actualización

**Ejemplo de uso:**
```jsx
import { Header } from '@/components';

<Header />
```

---

### Layout.jsx
**Ubicación:** `src/components/layout/Layout.jsx`

**Descripción:** Componente wrapper principal que combina Sidebar, Header y contenido.

**Props:**
- `children` (ReactNode, requerido): Contenido de la página

**Ejemplo de uso:**
```jsx
import { Layout } from '@/components';

function App() {
  return (
    <Layout>
      {/* Contenido de tu página */}
      <h1>Dashboard</h1>
    </Layout>
  );
}
```

---

## 4. COMPONENTES ESPECIALES

### StatsGrid.jsx
**Ubicación:** `src/components/StatsGrid.jsx`

**Descripción:** Grid responsive de KPI Cards.

**Props:**
- `kpis` (Object[], requerido): Array de objetos KPI
- `className` (string, opcional): Clases CSS adicionales
- `columns` (2 | 3 | 4, default: 4): Número de columnas en desktop

**Estructura de objeto KPI:**
- `title` o `nombre` (string, requerido)
- `value` o `valor` (string | number, requerido)
- `description` o `descripcion` (string, opcional)
- `icon` o `icono` (string, opcional)
- `color` (string hex, opcional)
- `trend` o `tendencia` ('up' | 'down' | 'stable', opcional)

**Ejemplo de uso:**
```jsx
import { StatsGrid } from '@/components';
import kpisData from '@/data/kpis.json';

<StatsGrid
  kpis={kpisData.kpisGenerales}
  columns={4}
/>
```

---

### ComparisonTable.jsx
**Ubicación:** `src/components/ComparisonTable.jsx`

**Descripción:** Tabla comparativa especializada para tipos de trámites con colores según metadata.json.

**Props:**
- `data` (Object[], requerido): Array de objetos de comparación
- `className` (string, opcional): Clases CSS adicionales

**Estructura de objeto de comparación:**
- `metrica` (string, requerido): Nombre de la métrica
- `tipo3` (string | number, requerido): Valor para Tipo 3
- `tipo1` (string | number, requerido): Valor para Tipo 1
- `tipo2` (string | number, requerido): Valor para Tipo 2

**Ejemplo de uso:**
```jsx
import { ComparisonTable } from '@/components';
import chartsData from '@/data/charts-data.json';

<ComparisonTable
  data={chartsData.tablasComparativas.comparacionSistemas.filas}
/>
```

---

## Importación Global

Todos los componentes se pueden importar desde un solo archivo:

```jsx
import {
  // UI
  Card,
  KPICard,
  Badge,
  Table,

  // Charts
  LineChart,
  BarChart,
  PieChart,
  AreaChart,

  // Layout
  Layout,
  Header,
  Sidebar,

  // Special
  StatsGrid,
  ComparisonTable
} from '@/components';
```

---

## Colores del Sistema (metadata.json)

### Sistemas de Tesis:
- **Tipo 3 (Tradicional):** `#ef4444` (rojo) - Descontinuado
- **Tipo 1 (Nuevo Principal):** `#3b82f6` (azul) - Activo
- **Tipo 2 (Nuevo Secundario):** `#f59e0b` (ámbar) - En Revisión

### Estados:
- **Success:** `#10b981` (verde)
- **Warning:** `#f59e0b` (ámbar)
- **Error:** `#ef4444` (rojo)
- **Info:** `#3b82f6` (azul)
- **Process:** `#8b5cf6` (violeta)

---

## Estado de Compilación

✅ **Todos los componentes compilados exitosamente**

- 13 componentes creados
- 0 errores de compilación
- Build exitoso (5.16s)
- Todas las dependencias instaladas

---

## Próximos Pasos (Agente 4)

Los componentes están listos para ser utilizados en las páginas del dashboard. El Agente 4 debe:

1. Crear páginas en `src/pages/`
2. Configurar rutas en `src/App.jsx`
3. Importar y usar estos componentes
4. Cargar datos desde `src/data/*.json`

---

**Generado por:** AGENTE 3 - UI/UX Designer
**Fecha:** 2025-10-20
**Proyecto:** VRI Dashboard UNAP
