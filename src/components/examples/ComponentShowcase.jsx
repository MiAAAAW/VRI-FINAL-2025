/**
 * ComponentShowcase - Ejemplo de uso de todos los componentes
 *
 * Este archivo demuestra cómo usar cada componente del sistema.
 * Útil para testing y documentación.
 */

import {
  Card,
  KPICard,
  Badge,
  Table,
  LineChart,
  BarChart,
  PieChart,
  AreaChart,
  StatsGrid,
  ComparisonTable
} from '../index';

export default function ComponentShowcase() {
  // Datos de ejemplo
  const kpisExample = [
    {
      title: 'Total Trámites',
      value: '34,129',
      description: 'Trámites en el sistema',
      icon: 'file-text',
      color: '#10b981',
      trend: 'up'
    },
    {
      title: 'Sustentaciones',
      value: '9,581',
      description: 'Total sustentaciones',
      icon: 'award',
      color: '#8b5cf6',
      trend: 'up'
    },
    {
      title: 'Docentes',
      value: '1,704',
      description: 'Docentes registrados',
      icon: 'users',
      color: '#3b82f6',
      trend: 'stable'
    },
    {
      title: 'Tiempo Promedio',
      value: '1.6',
      description: 'Años de sustentación',
      icon: 'clock',
      color: '#f59e0b',
      trend: 'down'
    }
  ];

  const lineChartData = [
    { year: '2023', 'Tipo 1': 218, 'Tipo 2': 435, 'Tipo 3': 1289 },
    { year: '2024', 'Tipo 1': 1443, 'Tipo 2': 856, 'Tipo 3': 877 },
    { year: '2025', 'Tipo 1': 1540, 'Tipo 2': 71, 'Tipo 3': 14 }
  ];

  const barChartData = [
    { year: '2023', sustentaciones: 1076 },
    { year: '2024', sustentaciones: 2157 },
    { year: '2025', sustentaciones: 1004 }
  ];

  const pieChartData = [
    { name: 'Tipo 1', value: 3201, color: '#3b82f6' },
    { name: 'Tipo 2', value: 1371, color: '#f59e0b' },
    { name: 'Tipo 3', value: 9837, color: '#ef4444' }
  ];

  const tableHeaders = ['Año', 'Trámites', 'Sustentaciones'];
  const tableData = [
    { año: '2024', trámites: '6,497', sustentaciones: '2,157' },
    { año: '2023', trámites: '4,608', sustentaciones: '1,076' },
    { año: '2022', trámites: '4,568', sustentaciones: '1,012' }
  ];

  const comparisonData = [
    {
      metrica: 'Total Registradas',
      tipo3: '9,837',
      tipo1: '3,201',
      tipo2: '1,371'
    },
    {
      metrica: 'Tasa de Completitud',
      tipo3: '94.95%',
      tipo1: '74.6%',
      tipo2: '97.9%'
    }
  ];

  return (
    <div className="space-y-8 p-8">
      <h1 className="text-3xl font-bold text-gray-900">Showcase de Componentes</h1>

      {/* Badges */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Badges</h2>
        <div className="flex flex-wrap gap-2">
          <Badge variant="success">Activo</Badge>
          <Badge variant="warning">En Revisión</Badge>
          <Badge variant="error">Descontinuado</Badge>
          <Badge variant="info">Información</Badge>
          <Badge variant="neutral">Neutral</Badge>
        </div>
      </section>

      {/* Cards */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card title="Card Default">
            Contenido de ejemplo
          </Card>
          <Card title="Card Accent" variant="accent">
            Variante accent
          </Card>
          <Card title="Card Success" variant="success">
            Variante success
          </Card>
          <Card title="Card Danger" variant="danger">
            Variante danger
          </Card>
        </div>
      </section>

      {/* KPI Cards via StatsGrid */}
      <section>
        <h2 className="text-xl font-semibold mb-4">KPI Cards (via StatsGrid)</h2>
        <StatsGrid kpis={kpisExample} columns={4} />
      </section>

      {/* Charts */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold mb-4">Gráficos</h2>

        <Card>
          <LineChart
            data={lineChartData}
            xKey="year"
            yKeys={['Tipo 1', 'Tipo 2', 'Tipo 3']}
            colors={{
              'Tipo 1': '#3b82f6',
              'Tipo 2': '#f59e0b',
              'Tipo 3': '#ef4444'
            }}
            title="Line Chart - Evolución por Tipo"
            height={300}
          />
        </Card>

        <Card>
          <BarChart
            data={barChartData}
            xKey="year"
            yKeys={['sustentaciones']}
            colors={{ sustentaciones: '#8b5cf6' }}
            title="Bar Chart - Sustentaciones por Año"
            height={300}
          />
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <PieChart
              data={pieChartData}
              nameKey="name"
              valueKey="value"
              title="Pie Chart - Distribución por Tipo"
              height={300}
            />
          </Card>

          <Card>
            <AreaChart
              data={lineChartData}
              xKey="year"
              yKeys={['Tipo 1', 'Tipo 2', 'Tipo 3']}
              colors={{
                'Tipo 1': '#3b82f6',
                'Tipo 2': '#f59e0b',
                'Tipo 3': '#ef4444'
              }}
              title="Area Chart - Evolución Apilada"
              stacked={true}
              height={300}
            />
          </Card>
        </div>
      </section>

      {/* Tables */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold mb-4">Tablas</h2>

        <Card title="Tabla Simple">
          <Table headers={tableHeaders} data={tableData} striped />
        </Card>

        <Card title="Tabla de Comparación">
          <ComparisonTable data={comparisonData} />
        </Card>
      </section>
    </div>
  );
}
