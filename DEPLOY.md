# 🚀 Guía de Deploy en Netlify

## Opción 1: Deploy desde GitHub (Recomendado)

### Paso 1: Sube tu código a GitHub

1. Si aún no tienes un repositorio, créalo en GitHub
2. En tu terminal, ejecuta:

```bash
git init
git add .
git commit -m "Initial commit - Portfolio ready for deploy"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```

### Paso 2: Conecta con Netlify

1. Ve a [netlify.com](https://www.netlify.com) y crea una cuenta (o inicia sesión)
2. Haz clic en **"Add new site"** → **"Import an existing project"**
3. Conecta con GitHub y autoriza a Netlify
4. Selecciona tu repositorio `david_portfolio`
5. Netlify detectará automáticamente la configuración:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Haz clic en **"Deploy site"**

### Paso 3: ¡Listo!

Netlify te dará una URL temporal (ej: `david-portfolio-123.netlify.app`). Puedes cambiarla en **Site settings** → **Change site name**.

---

## Opción 2: Deploy Manual (Drag & Drop)

### Paso 1: Construye el proyecto

```bash
npm install
npm run build
```

### Paso 2: Sube la carpeta `dist`

1. Ve a [app.netlify.com/drop](https://app.netlify.com/drop)
2. Arrastra la carpeta `dist` que se generó después del build
3. ¡Listo! Tu sitio estará en línea

---

## Opción 3: Usando Netlify CLI

### Paso 1: Instala Netlify CLI

```bash
npm install -g netlify-cli
```

### Paso 2: Login y Deploy

```bash
netlify login
netlify deploy --prod
```

Sigue las instrucciones en la terminal.

---

## ⚙️ Configuración Adicional

### Cambiar el nombre del sitio

1. Ve a **Site settings** → **General**
2. Haz clic en **Change site name**
3. Elige un nombre único (ej: `david-ramirez-portfolio`)

### Dominio personalizado

1. Ve a **Domain settings**
2. Haz clic en **Add custom domain**
3. Sigue las instrucciones para conectar tu dominio

### Variables de entorno (si las necesitas)

1. Ve a **Site settings** → **Environment variables**
2. Añade las variables que necesites

---

## 🔄 Deploy Automático

Si usas la **Opción 1 (GitHub)**, cada vez que hagas `git push` a tu repositorio, Netlify automáticamente:
- Detectará los cambios
- Ejecutará el build
- Desplegará la nueva versión

---

## ✅ Verificación

Después del deploy, verifica que:
- ✅ La página carga correctamente
- ✅ Las imágenes se ven bien
- ✅ Los enlaces funcionan
- ✅ El diseño es responsive en móvil

---

## 🐛 Solución de Problemas

### El build falla
- Verifica que todas las dependencias estén en `package.json`
- Revisa los logs de build en Netlify

### Las imágenes no cargan
- Asegúrate de que las imágenes estén en la carpeta `public/`
- Verifica las rutas en el código (deben empezar con `/`)

### Error 404 en rutas
- El archivo `netlify.toml` ya está configurado con redirects
- Si persiste, verifica la configuración en Netlify

---

¡Tu portfolio estará en línea en minutos! 🎉

