
# Diosa de la Belleza

Sitio web profesional para el centro de estética "Diosa de la Belleza". Permite mostrar servicios, precios, galería de trabajos y un formulario de contacto para reservas, todo con una experiencia visual moderna y adaptable a dispositivos móviles.

## ✨ Características principales

- Página de presentación con imagen destacada y llamada a la acción.
- Sección "Sobre Nosotras" con información del equipo y filosofía.
- Listado de servicios y precios, organizado por categorías.
- Galería de imágenes de trabajos realizados.
- Formulario de contacto integrado (compatible con Netlify Forms).
- Mapa de ubicación incrustado (Google Maps).
- Diseño responsive y visual atractivo con Tailwind CSS.

## 🚀 Tecnologías utilizadas

- [React](https://react.dev/) — Librería principal para la interfaz.
- [Vite](https://vitejs.dev/) — Empaquetador y servidor de desarrollo rápido.
- [Tailwind CSS](https://tailwindcss.com/) — Utilidades para estilos modernos y responsivos.
- [Lucide React](https://lucide.dev/) — Iconos SVG.

## 📁 Estructura del proyecto

```
├── public/
│   └── images/           # Imágenes de galería y portada
├── src/
│   ├── App.jsx           # Punto de entrada de la app
│   ├── BeautySalonWebsite.jsx # Componente principal con toda la web
│   └── assets/           # Recursos adicionales
├── index.html            # HTML principal
├── tailwind.config.js    # Configuración de Tailwind
├── vite.config.js        # Configuración de Vite
└── package.json          # Dependencias y scripts
```

## ⚡ Instalación y uso local

1. Clona el repositorio:
	```sh
	git clone https://github.com/Jorgerzm/Diosadelabelleza.git
	cd Diosadelabelleza
	```
2. Instala las dependencias:
	```sh
	npm install
	```
3. Inicia el servidor de desarrollo:
	```sh
	npm run dev
	```
4. Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## 📝 Personalización

- Modifica los servicios, precios o imágenes en `src/BeautySalonWebsite.jsx` y en la carpeta `public/images/`.
- Cambia los colores principales en `tailwind.config.js`.

## 📬 Contacto y despliegue

El formulario de contacto está listo para funcionar con [Netlify Forms](https://docs.netlify.com/forms/setup/). Puedes desplegar fácilmente el sitio en [Netlify](https://netlify.com/) u otras plataformas compatibles con Vite.

---

© 2025 Diosa de la Belleza. Todos los derechos reservados.
