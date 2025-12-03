# 🚀 Portfolio Personal - David

Un portfolio personal moderno, vibrante y con estilo juvenil construido con React, Vite, Tailwind CSS y Framer Motion.

## ✨ Características

- 🎨 Diseño moderno con gradientes neón y efectos glassmorphism
- 📱 Totalmente responsive (se ve genial en móvil, tablet y desktop)
- ✨ Animaciones suaves con Framer Motion
- 🎯 Fácil de personalizar - solo edita los datos en `App.jsx`
- ⚡ Rápido y optimizado con Vite

## 🛠️ Stack Tecnológico

- **React** - Biblioteca de UI
- **Vite** - Build tool ultra rápido
- **Tailwind CSS** - Framework de estilos utility-first
- **Framer Motion** - Animaciones fluidas
- **Lucide React** - Iconos modernos

## 📦 Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. Abre tu navegador en `http://localhost:5173`

## 🎨 Personalización

Todo lo que necesitas personalizar está al principio del archivo `src/App.jsx`:

### 1. Foto de Perfil
```javascript
const PROFILE_IMAGE = '/profile.jpg' // Cambia por la ruta de tu foto
```

### 2. Información Personal
```javascript
const PERSONAL_INFO = {
  name: 'David',
  title: 'Frontend Developer & UI/UX Designer',
  description: 'Tu descripción...',
  about: 'Tu texto sobre ti...',
}
```

### 3. Enlaces de Redes Sociales
```javascript
const SOCIAL_LINKS = {
  github: 'https://github.com/tu-usuario',
  linkedin: 'https://linkedin.com/in/tu-perfil',
  // ... etc
}
```

### 4. Experiencia Laboral
Edita el array `experienceData` - solo cambia el texto, no necesitas tocar el HTML:
```javascript
const experienceData = [
  {
    id: 1,
    title: 'Tu puesto',
    company: 'Tu empresa',
    period: '2023 - Presente',
    description: 'Tu descripción...',
    technologies: ['React', 'TypeScript', ...],
  },
  // Añade más experiencias aquí
]
```

### 5. Video de YouTube
```javascript
const YOUTUBE_VIDEO_ID = 'dQw4w9WgXcQ' // Solo el ID del video
```

## 📁 Estructura del Proyecto

```
david_portfolio/
├── src/
│   ├── App.jsx          # Componente principal (edita aquí)
│   ├── main.jsx         # Punto de entrada
│   └── index.css        # Estilos globales
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🚀 Build para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`.

## 📝 Notas

- La foto de perfil debe estar en la carpeta `public/` si usas una ruta relativa
- Si la imagen no carga, se mostrará un placeholder automáticamente
- Todos los estilos están optimizados para móvil primero (mobile-first)

## 🎨 Colores y Estilo

El diseño usa:
- Fondo oscuro con gradientes púrpura/azul
- Efectos glassmorphism (vidrio esmerilado)
- Bordes y sombras neón
- Tipografía Inter (sans-serif moderna)

¡Disfruta creando tu portfolio! 🎉

