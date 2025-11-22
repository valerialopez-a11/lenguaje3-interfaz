# CineHub - Plataforma de Gestión de Películas

## Descripción del Proyecto
CineHub es una aplicación web moderna y cinematográfica para gestionar películas, usuarios y favoritos. Inspirada en plataformas como Netflix e IMDb, ofrece una experiencia visual excepcional con diseño oscuro teatral y tipografía elegante.

## Fecha de Actualización
22 de noviembre de 2025

## Stack Tecnológico

### Frontend
- **Framework**: React con TypeScript
- **Routing**: Wouter
- **Componentes UI**: Shadcn UI + Radix UI
- **Estilos**: Tailwind CSS con diseño cinematográfico
- **Tipografía**: Inter (UI) + Playfair Display (Headers)
- **Iconos**: Lucide React
- **Data Fetching**: TanStack Query v5
- **Formularios**: React Hook Form + Zod
- **Animaciones**: Framer Motion

### Backend
- **Server**: Express.js (proxy a API externa)
- **HTTP Client**: Axios
- **Validación**: Zod
- **Storage**: API externa del usuario

### Configuración
- **Variable de entorno**: `API_BASE_URL` - URL base de la API externa (ej: http://localhost:8000)
- La aplicación funciona como proxy/wrapper de la API externa del usuario

### API Externa
La aplicación se conecta a una API RESTful externa de películas con los siguientes endpoints:
- Usuarios: CRUD completo
- Películas: Listado, búsqueda, filtros
- Favoritos: Agregar/eliminar por usuario
- Estadísticas: Géneros preferidos, calificaciones promedio

## Estructura del Proyecto

```
client/
├── src/
│   ├── components/
│   │   ├── ui/ (Shadcn components)
│   │   ├── navbar.tsx
│   │   ├── hero-section.tsx
│   │   ├── movie-card.tsx
│   │   ├── movie-detail-modal.tsx
│   │   ├── search-bar.tsx
│   │   ├── genre-filter.tsx
│   │   ├── stat-card.tsx
│   │   └── empty-state.tsx
│   ├── pages/
│   │   ├── home.tsx (Catálogo con búsqueda y filtros)
│   │   ├── favoritos.tsx (Películas favoritas del usuario)
│   │   ├── estadisticas.tsx (Dashboard de estadísticas)
│   │   └── usuarios.tsx (Gestión CRUD de usuarios)
│   ├── App.tsx
│   └── index.css
├── index.html
server/
├── routes.ts (Rutas API proxy)
├── storage.ts (Interfaz de almacenamiento)
shared/
├── schema.ts (Schemas Zod y tipos TypeScript)
attached_assets/
└── generated_images/ (Imágenes cinematográficas generadas)
```

## Características Principales

### 1. Catálogo de Películas (/)
- Hero cinematográfico con imagen de teatro
- Búsqueda en tiempo real por título, director, género
- Filtros por género y año
- Ordenamiento: A-Z, año, calificación
- Grid responsivo (2-5 columnas según viewport)
- Tarjetas con hover animado y gradiente
- Botón de favoritos con animación de corazón
- Modal de detalle con información completa

### 2. Favoritos (/favoritos)
- Listado de películas favoritas del usuario actual
- Mismo sistema de tarjetas que catálogo
- Estado vacío con ilustración personalizada
- Opción para quitar de favoritos

### 3. Estadísticas (/estadisticas)
- Cards con métricas clave:
  - Total de favoritos
  - Género favorito
  - Calificación promedio
- Gráficos de barras horizontales:
  - Géneros preferidos (top 5)
  - Películas por año
- Diseño responsivo con visualizaciones interactivas

### 4. Gestión de Usuarios (/usuarios)
- Grid de cards de usuarios con avatar
- Crear nuevo usuario (formulario validado)
- Editar usuario existente
- Eliminar usuario con confirmación
- Toast notifications para acciones

## Sistema de Diseño

### Colores
- **Primary**: Purple vibrante (#8B5CF6) para acciones principales
- **Background**: Oscuro teatral para modo oscuro por defecto
- **Cards**: Sutilmente elevadas del fondo
- **Text**: Jerarquía de 3 niveles (foreground, muted, tertiary)

### Tipografía
- **Sans (Inter)**: UI, body text, navigation
- **Serif (Playfair Display)**: Headers, títulos destacados

### Espaciado
- Consistente: 2, 4, 6, 8, 12, 16, 20, 24 (Tailwind units)
- Cards: padding de 4-6
- Secciones: padding y gaps de 6-8

### Componentes
- Todos usan Shadcn UI con sistema hover-elevate
- Bordes redondeados: rounded-lg (cards), rounded-full (search)
- Animaciones: transition-all duration-300
- Skeletons para estados de carga

## Data Flow

### Usuario Actual
- Seleccionado desde dropdown en navbar
- Estado global manejado en App.tsx
- Primer usuario auto-seleccionado al cargar

### Favoritos
- Toggle optimista con invalidación de queries
- Actualiza estadísticas automáticamente
- Feedback visual inmediato (corazón lleno/vacío)

### Queries TanStack
- `/api/usuarios` - Lista de usuarios
- `/api/peliculas` - Catálogo completo
- `/api/usuarios/:id/favoritos` - Favoritos del usuario
- `/api/usuarios/:id/estadisticas` - Estadísticas del usuario

## Imágenes Generadas
- **Hero Backdrop**: Teatro cinematográfico con iluminación dramática
- **Featured Spotlight**: Concepto artístico de cine con luces doradas
- **Empty State**: Ilustración minimalista para favoritos vacíos

## Responsive Design
- **Mobile** (base): Grid 2 columnas, stack vertical
- **Tablet** (md: 768px): Grid 3 columnas, layouts lado a lado
- **Desktop** (lg: 1024px): Grid 4 columnas, experiencia completa
- **Large** (xl: 1280px): Grid 5 columnas, densidad máxima

## Estados de UI
- **Loading**: Skeletons animados con pulse
- **Empty**: Ilustraciones + CTAs
- **Error**: Toast notifications destructivas
- **Success**: Toast confirmaciones

## Notas de Implementación
- Usar `apiRequest` de queryClient para mutations (POST/PUT/DELETE)
- Invalidar queries después de mutaciones
- Test IDs en elementos interactivos y de datos
- SEO: Title, meta description, Open Graph tags
- Accesibilidad: ARIA labels, keyboard navigation, focus states
