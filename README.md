# VRI Dashboard 2025

Dashboard profesional para el Vicerrectorado de Investigación de la UNSAAC - Reporte PILAR-PGI.

## Stack Tecnológico

### Core
- **React 19.1.1** - Framework UI moderno
- **Vite 7.1.7** - Build tool ultra-rápido
- **React Router DOM 7.9.4** - Enrutamiento SPA

### Styling
- **Tailwind CSS 4.1.15** - Framework CSS utility-first
- **PostCSS 8.5.6** + **Autoprefixer 10.4.21** - Procesamiento CSS

### Visualización de Datos
- **Recharts 3.3.0** - Librería de gráficos para React

### Utilities
- **Lucide React 0.546.0** - Iconos modernos
- **clsx 2.1.1** - Utilidad para classNames condicionales
- **tailwind-merge 3.3.1** - Merge inteligente de clases Tailwind

## Comandos

### Instalación
```bash
npm install
```

### Desarrollo
```bash
npm run dev
```
El servidor se abrirá automáticamente en `http://localhost:3000`

### Build para Producción
```bash
npm run build
```
Output: carpeta `dist/`

### Preview de Producción
```bash
npm run preview
```

## Estructura de Carpetas

```
vri-dashboard/
├── public/                 # Archivos estáticos
├── src/
│   ├── components/
│   │   ├── ui/            # Componentes base reutilizables
│   │   ├── charts/        # Componentes de gráficos
│   │   └── layout/        # Layout (header, sidebar, etc)
│   ├── pages/             # Páginas/vistas principales
│   ├── data/              # Archivos JSON con datos
│   │   ├── charts-data.json
│   │   ├── databases.json
│   │   ├── kpis.json
│   │   ├── metadata.json
│   │   ├── sustentaciones.json
│   │   ├── tramites.json
│   │   └── index.json
│   ├── lib/               # Utilidades
│   │   └── utils.js       # Función cn() para merge de classes
│   ├── App.jsx            # Componente principal con Router
│   ├── main.jsx           # Entry point
│   └── index.css          # Estilos globales + Tailwind
├── index.html             # Template HTML
├── vite.config.js         # Configuración Vite
├── tailwind.config.js     # Configuración Tailwind
├── postcss.config.js      # Configuración PostCSS
├── jsconfig.json          # Path aliases (@/)
├── vercel.json            # Config para deploy en Vercel
└── package.json           # Dependencias y scripts
```

## Features Configuradas

- Path aliases (`@/` apunta a `src/`)
- Hot Module Replacement (HMR)
- Code splitting automático (vendor, charts)
- Optimización para producción
- Deploy-ready para Vercel
- Responsive design con Tailwind
- Iconos con Lucide React

## Despliegue

### Vercel (Recomendado)
1. Conecta tu repositorio a Vercel
2. Vercel detectará automáticamente Vite
3. Deploy automático en cada push

El archivo `vercel.json` ya está configurado.

## Próximos Pasos

El stack está 100% configurado y listo. Los siguientes agentes pueden:

1. **Agente 3**: Crear componentes UI y sistema de diseño
2. **Agente 4**: Implementar páginas y vistas
3. **Agente 5**: Integrar gráficos con Recharts
4. **Agente 6**: Optimizar y preparar para producción

---

Configurado por **AGENTE 2: Tech Stack Architect** - Enero 2025
