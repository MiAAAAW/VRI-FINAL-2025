# Datos del Dashboard VRI-UNAP

## 📋 Descripción General

Este directorio contiene **todos los datos** extraídos de los reportes REPORTE1.MD y REPORTE2.MD, organizados en estructuras JSON optimizadas para visualización en un dashboard React.

**Fecha de generación:** 2025-10-20
**Periodo de datos:** 21 Abril 2016 - 13 Octubre 2025
**Total de archivos:** 7 archivos JSON

---

## 📁 Archivos Disponibles

### 1. **databases.json** (11 KB)
**Contenido:** Estructura completa de las 2 bases de datos del sistema VRI

- ✅ Resumen general (2 bases, 91 tablas, 4.9M registros)
- ✅ Detalles de `vriunap_absmain` (45 tablas, 37,149 registros)
- ✅ Detalles de `vriunap_pilar3` (46 tablas, 4,872,107 registros)
- ✅ Top 10 tablas por base de datos
- ✅ Entidades principales (Docentes, Tesistas, Trámites, Sustentaciones)
- ✅ Métricas del sistema (logs, auditoría, repositorio)
- ✅ Observaciones y alertas

**Uso:** Vista general del sistema, comparación de bases de datos, análisis de calidad de datos

---

### 2. **tramites.json** (17 KB)
**Contenido:** Análisis completo de los 34,129 trámites por tipo y año

- ✅ Resumen de trámites (periodo, total, tipos activos)
- ✅ Datos anuales (2016-2025) por todos los tipos
- ✅ **Tipo 3 (Sustentaci�n):** 9,837 tesis
  - Estados por año
  - Tasa de completitud: 94.95%
  - 290 tesis de 2018 en proceso
- ✅ **Tipo 1 (Proyectos):** 3,201 proyectos
  - Crecimiento 2023-2025
  - Tasa de aprobación: 74.6%
  - Adopción 2025: 94.7%
- ✅ **Tipo 2 (Borradores):** 1,371 borradores
  - Caída 92% en 2025
  - Posible descontinuación
- ✅ Análisis de transición entre sistemas
- ✅ Insights y hallazgos clave

**Uso:** Evolución temporal, comparación de sistemas, análisis de estados

---

### 3. **sustentaciones.json** (9.9 KB)
**Contenido:** Análisis de 9,310 sustentaciones exitosas

- ✅ Sustentaciones por año (2016-2025)
- ✅ Crecimiento anual
- ✅ **Patrón Registro vs Sustentación:**
  - Tiempo promedio: 1.6 años
  - 2024: 0.7 años (mejora 56%)
  - Distribución típica por años
- ✅ Tendencias por periodos históricos
- ✅ Métricas de eficiencia
- ✅ 2024: Año récord con 2,157 sustentaciones

**Uso:** Análisis temporal, patrones de tiempo, eficiencia del sistema

---

### 4. **kpis.json** (16 KB)
**Contenido:** 48 KPIs organizados en 10 categorías

**Categorías:**
- ✅ KPIs Generales (4 indicadores)
- ✅ KPIs de Personas (4 indicadores)
- ✅ KPIs de Trámites (4 indicadores)
- ✅ KPIs de Sustentaciones (5 indicadores)
- ✅ KPIs de Sistemas de Tesis (6 indicadores)
- ✅ KPIs de Auditoría (6 indicadores)
- ✅ KPIs de Repositorio (3 indicadores)
- ✅ KPIs de Eficiencia (4 indicadores)
- ✅ KPIs de Transición (4 indicadores)
- ✅ KPIs de Calidad de Datos (4 indicadores)
- ✅ Alertas importantes (4 alertas)
- ✅ Logros destacados (4 logros)

**Uso:** Dashboard principal, tarjetas de KPIs, resumen ejecutivo

---

### 5. **charts-data.json** (18 KB)
**Contenido:** 15 conjuntos de datos pre-procesados para gráficos

**Gráficos incluidos:**
1. ✅ Evolución de Trámites (línea)
2. ✅ Composición de Trámites (barras apiladas)
3. ✅ Sustentaciones por Año (barras)
4. ✅ Transición del Sistema (área apilada)
5. ✅ Estados Tipo 3 (circular)
6. ✅ Estados Tipo 1 (circular)
7. ✅ Tiempo de Sustentación (línea)
8. ✅ Top 10 Tablas (barras horizontales)
9. ✅ Comparación de Bases (barras agrupadas)
10. ✅ Calidad de Datos (barras 100%)
11. ✅ Evolución Tipo 1 (área apilada)
12. ✅ Distribución Trámites Activos (dona)
13. ✅ Patrón de Sustentación (barras agrupadas)

**Tablas incluidas:**
- ✅ Comparación de Sistemas
- ✅ Evolución Anual

**Uso:** Implementación directa de gráficos con Recharts/Chart.js

---

### 6. **metadata.json** (19 KB)
**Contenido:** Glosario completo y metadatos del sistema

- ✅ **Glosario:** 18 términos definidos
  - Tipo 3, Tipo 1, Tipo 2
  - Estados (14, 0, 6, 4, 12, 10, etc.)
  - Conceptos clave (Registro vs Sustentación, Backlog)
  - Roles (Tesista, Asesor, Jurado)
  - Bases de datos
- ✅ **Estados Detallados:** Flujos completos para Tipo 1, 2 y 3
- ✅ **Periodos Históricos:** 5 etapas principales
  - Arranque del Sistema (2016-2017)
  - Estabilización (2018-2019)
  - Impacto COVID-19 (2020-2021)
  - Recuperación y Transición (2022-2023)
  - Era del Nuevo Sistema (2024-2025)
- ✅ **Métricas:** Definiciones y fórmulas de cálculo
- ✅ **Códigos de Colores:** Paleta de colores consistente
- ✅ **Fuentes de Datos:** Información de origen
- ✅ **Notas Importantes:** Alertas críticas

**Uso:** Tooltips, ayuda contextual, documentación de usuario

---

### 7. **index.json** (12 KB)
**Contenido:** Índice maestro de todos los archivos

- ✅ Descripción de cada archivo JSON
- ✅ Contenido detallado de cada archivo
- ✅ Uso principal recomendado
- ✅ Componentes React sugeridos
- ✅ Estadísticas generales
- ✅ Estructura recomendada de componentes
- ✅ Ejemplo de uso en React
- ✅ Recomendaciones técnicas

**Uso:** Referencia rápida, guía de implementación

---

## 📊 Datos Clave Extraídos

### Sistema General
- **Total Registros:** 4,909,256
- **Bases de Datos:** 2 (vriunap_absmain, vriunap_pilar3)
- **Tablas Totales:** 91
- **Periodo:** 2016-04-21 a 2025-10-13

### Entidades Principales
- **Docentes:** 1,704 (sin duplicados ✅)
- **Tesistas:** 26,275 únicos (519 duplicados ⚠️)
- **Trámites:** 34,122 únicos (7 duplicados)
- **Sustentaciones:** 9,581 (sin duplicados ✅)

### Sistemas de Tesis
- **Tipo 3 (Sustentaci�n):** 9,837 tesis | Completitud 94.95%
- **Tipo 1 (Proyectos):** 3,201 proyectos | Aprobación 74.6%
- **Tipo 2 (Borradores):** 1,371 borradores | En revisión

### Métricas de Eficiencia
- **Tiempo Promedio Sustentación:** 1.6 años
- **Mejor Tiempo (2024):** 0.7 años (-56%)
- **Año Récord Sustentaciones:** 2024 (2,157)
- **Adopción Nuevo Sistema (2025):** 94.7%

### Auditoría y Logs
- **Total Logins:** 3,047,807
- **Correos Enviados:** 456,171
- **Acciones en Trámites:** 371,767
- **Correcciones:** 366,662

---

## 🎨 Visualizaciones Sugeridas

### Dashboard Principal
1. **Tarjetas KPI** → `kpis.json`
   - Total Trámites, Sustentaciones, Docentes, Tesistas
   - Tasas de completitud y eficiencia
   - Alertas importantes

2. **Gráfico de Línea** → `charts-data.json` → `tramitesPorAnoLinea`
   - Evolución de trámites 2016-2025 por tipo

3. **Gráfico de Barras** → `charts-data.json` → `sustentacionesPorAno`
   - Sustentaciones anuales con crecimiento

4. **Gráfico de Área Apilada** → `charts-data.json` → `transicionSistema`
   - Transición de Tipo 3 → Tipo 1

### Análisis de Trámites
1. **Barras Apiladas** → `tramites.json` → `byYear`
   - Composición de trámites por tipo

2. **Gráficos Circulares** → `charts-data.json`
   - `estadosTipo3`: Distribución estados Tipo 3
   - `estadosTipo1`: Distribución estados Tipo 1

3. **Tabla Comparativa** → `charts-data.json` → `comparacionSistemas`
   - Comparación de Tipo 1, 2 y 3

### Análisis de Sustentaciones
1. **Gráfico de Línea** → `charts-data.json` → `tiempoSustentacion`
   - Evolución del tiempo promedio

2. **Barras Agrupadas** → `charts-data.json` → `patronSustentacion`
   - Patrón de tiempo registro vs sustentación

### Calidad de Datos
1. **Barras 100%** → `charts-data.json` → `calidadDatos`
   - Duplicados por entidad

2. **Tarjetas de Alerta** → `kpis.json` → `alertas`
   - 290 tesis de 2018 en proceso
   - 519 tesistas duplicados

---

## 🔧 Implementación en React

### Instalación de Dependencias
```bash
npm install recharts
npm install react-icons
npm install tailwindcss
```

### Ejemplo de Uso

```jsx
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import chartsData from './data/charts-data.json';
import kpisData from './data/kpis.json';

function Dashboard() {
  const tramitesData = chartsData.graficos.tramitesPorAnoLinea.datos;
  const kpisTramites = kpisData.kpisTramites;

  return (
    <div>
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {kpisTramites.map(kpi => (
          <div key={kpi.id} className="bg-white p-6 rounded-lg shadow">
            <h3>{kpi.nombre}</h3>
            <p className="text-3xl font-bold">{kpi.valor.toLocaleString()}</p>
            <p className="text-sm text-gray-600">{kpi.descripcion}</p>
          </div>
        ))}
      </div>

      {/* Line Chart */}
      <LineChart width={800} height={400} data={tramitesData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="year" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="Tipo 3" stroke="#ef4444" />
        <Line type="monotone" dataKey="Tipo 1" stroke="#3b82f6" />
        <Line type="monotone" dataKey="Tipo 2" stroke="#f59e0b" />
      </LineChart>
    </div>
  );
}
```

---

## 🎨 Códigos de Colores

### Sistemas
- **Tipo 3:** `#ef4444` (Rojo - Descontinuado)
- **Tipo 1:** `#3b82f6` (Azul - Activo)
- **Tipo 2:** `#f59e0b` (Ámbar - En revisión)

### Estados
- **Éxito:** `#10b981` (Verde)
- **Advertencia:** `#f59e0b` (Ámbar)
- **Error:** `#ef4444` (Rojo)
- **Información:** `#3b82f6` (Azul)
- **Proceso:** `#8b5cf6` (Violeta)

### Categorías
- **Auditoría:** `#06b6d4`
- **Gestión:** `#10b981`
- **Documentos:** `#8b5cf6`
- **Principal:** `#3b82f6`
- **Backups:** `#6b7280`

---

## ⚠️ Notas Importantes

1. **Datos Parciales 2025**
   - Los datos de 2025 son hasta octubre
   - Proyecciones anuales son estimadas

2. **Registro vs Sustentación**
   - El año de registro ≠ año de sustentación
   - Típicamente hay 1-3 años de diferencia

3. **290 Tesis de 2018 en Proceso**
   - Único año con tesis pendientes
   - Requiere seguimiento especial

4. **Duplicados en Tesistas**
   - 519 duplicados (1.94%)
   - Probable registro múltiple

5. **Tipo 2 en Descontinuación**
   - Caída del 92% en 2025
   - Solo 71 registros vs 856 en 2024

---

## 📚 Recursos Adicionales

- **REPORTE1.MD:** Análisis original de bases de datos
- **REPORTE2.MD:** Análisis original de trámites y sustentaciones
- **index.json:** Guía completa de implementación
- **metadata.json:** Glosario y documentación técnica

---

## 🎯 Siguientes Pasos

1. ✅ **Datos JSON creados** (Completado)
2. ⏳ **Implementar componentes React** (Siguiente fase)
3. ⏳ **Crear dashboard interactivo** (Siguiente fase)
4. ⏳ **Añadir filtros y búsqueda** (Siguiente fase)
5. ⏳ **Deploy en producción** (Siguiente fase)

---

**Generado por:** Claude Code - AGENTE 1: Data Architect
**Fecha:** 2025-10-20
**Versión:** 1.0.0
**Total Archivos:** 7 JSON (103 KB)
