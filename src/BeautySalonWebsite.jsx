import React from "react";
import { Menu, X } from "lucide-react";

// Datos de servicios y precios
const servicesData = [
  {
    category: "Pestañas y Cejas",
    items: [
      { name: "Lifting de Pestañas (incluye tinte)", price: "30 €" },
      { name: "Laminado de Pestañas (incluye tinte, botox o keratina)", price: "40 €" },
      { name: "Tinte de Pestañas", price: "10 €" },
      { name: "Laminado de Cejas", price: "30 €" },
      { name: "Cejas con hilo", price: "10 €" },
      { name: "Cejas con cera/pinzas", price: "8 €" },
      { name: "Tinte de Cejas (extra)", price: "8 €" }
    ]
  },
  {
    category: "Extensiones de Pestañas",
    items: [
      { name: "Extensión Pelo a Pelo", price: "40 €" },
      { name: "Retoque Pelo a Pelo", price: "35 €" },
      { name: "Extensión Volumen", price: "45 €" },
      { name: "Retoque Volumen", price: "40 €" }
    ]
  },
  {
    category: "Depilación",
    items: [
      { name: "Depilación con Hilo – Cejas", price: "10 €" },
      { name: "Depilación con Cera/Pinzás – Cejas", price: "8 €" },
      { name: "Labio Superior con Hilo", price: "5 €" },
      { name: "Labio Superior con Cera", price: "3 €" }
    ]
  },
  {
    category: "Manicura",
    items: [
      { name: "Esmaltado Semipermanente", price: "18 €" },
      { name: "Esmaltado + Refuerzo/Nivelación", price: "22 €" },
      { name: "Retirada de Esmalte", price: "8 €" },
      { name: "Uña rota (alargar)", price: "1 €" },
      { name: "Acrílico – Primera Puesta", price: "32 €" },
      { name: "Relleno de Acrílico", price: "27 €" },
      { name: "Acrygel – Primera Puesta", price: "35 €" },
      { name: "Relleno de Acrygel", price: "28 €" }
    ]
  },
  {
    category: "Pedicura",
    items: [
      { name: "Pedicura Spa", price: "15 €" },
      { name: "Pedicura sin esmaltar", price: "35 €" },
      { name: "Pedicura solo esmaltar", price: "23 €" },
      { name: "Retirar esmalte", price: "6 €" }
    ]
  },
  {
    category: "Masajes y Spa",
    items: [
      { name: "Quiromasaje Descontracturante (60 min)", price: "25 €" },
      { name: "Masaje Relajante (30 min)", price: "30 €" },
      { name: "Masaje Relajante (45 min)", price: "35 €" },
      { name: "Presoterapia (30 min)", price: "40 €" },
      { name: "Baño Termal", price: "35 €" },
      { name: "Piedras Volcánicas", price: "60 €" },
      { name: "Pack Embarazadas (60 min)", price: "40 €" }
    ]
  },
  {
    category: "Tratamientos Faciales",
    items: [
      { name: "Limpieza Facial con Vapor (90 min)", price: "25 €" },
      { name: "Limpieza Facial con Vapor (60 min)", price: "45 €" },
      { name: "Purifying (90 min)", price: "40 €" },
      { name: "Purifying (60 min)", price: "55 €" },
      { name: "Rgnerin (60 min)", price: "55 €" },
      { name: "Dermapen (60 min)", price: "50 €" },
      { name: "Maderoterapia Facial (50 min)", price: "20 €" },
      { name: "Maderoterapia Facial (40 min)", price: "30 €" }
    ]
  },
  {
    category: "Peluquería",
    items: [
      { name: "Corte Señora", price: "10 €" },
      { name: "Corte Caballero", price: "12 €" },
      { name: "Marcado", price: "20 €" },
      { name: "Tinte", price: "20 €" },
      { name: "Tinte + Marcado", price: "38 €" },
      { name: "Tratamiento de Hidratación", price: "25 €" },
      { name: "Mechas Pelo Corto", price: "70 €" },
      { name: "Mechas Pelo Largo", price: "80 €" }
    ]
  }
];

// Imágenes de galería
const galleryImages = [
  "/images/gallery-1.jpg",
  "/images/gallery-2.jpg",
  "/images/gallery-3.jpg",
];


export default function BeautySalonWebsite() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const toggleMenu = () => setMobileOpen(!mobileOpen);

  return (
    <div className="font-sans antialiased text-gray-800 scroll-smooth">
      {/* Cabecera */}
      <header className="bg-white/90 backdrop-blur-lg sticky top-0 z-50 shadow-md">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <a href="#hero" className="text-xl font-bold text-primary">
            Diosa&nbsp;de&nbsp;la&nbsp;Belleza
          </a>
          <ul className="hidden md:flex gap-6">
            <li><a href="#about" className="hover:text-primary">Sobre&nbsp;Nosotras</a></li>
            <li><a href="#services" className="hover:text-primary">Servicios&nbsp;y&nbsp;Precios</a></li>
            <li><a href="#gallery" className="hover:text-primary">Galería</a></li>
            <li><a href="#contact" className="hover:text-primary">Contacto</a></li>
          </ul>
          <button className="md:hidden" onClick={toggleMenu} aria-label="Abrir menú">
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </nav>
        {mobileOpen && (
          <ul className="md:hidden flex flex-col gap-4 px-6 pb-6">
            <li><a onClick={toggleMenu} href="#about">Sobre Nosotras</a></li>
            <li><a onClick={toggleMenu} href="#services">Servicios y Precios</a></li>
            <li><a onClick={toggleMenu} href="#gallery">Galería</a></li>
            <li><a onClick={toggleMenu} href="#contact">Contacto</a></li>
          </ul>
        )}
      </header>

      {/* Hero */}
      <section
        id="hero"
        className="min-h-[70vh] bg-[url('/images/beauty-hero.jpg')] bg-cover bg-center flex flex-col items-center justify-center text-white text-center px-4"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
          Resalta tu belleza interior y exterior
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl">
          Experiencias de bienestar, estética y cuidado personal de la mano de profesionales apasionadas.
        </p>
        <a
          href="#contact"
          className="mt-8 inline-block bg-primary hover:bg-primary/80 text-white font-semibold py-3 px-6 rounded-2xl shadow-lg transition"
        >
          Reserva tu cita
        </a>
      </section>

      {/* Sobre Nosotras */}
      <section id="about" className="max-w-5xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-3xl font-bold mb-4">Sobre Nosotras</h2>
          <p>
            En <strong>Diosa de la Belleza</strong> creemos que cada persona merece sentirse única.
            Nuestro equipo combina técnicas avanzadas y tratamientos personalizados para ofrecerte resultados visibles
            mientras disfrutas de un ambiente relajante.
          </p>
          <p className="mt-4">
            Desde la estilización de pestañas hasta masajes terapéuticos, nos encargamos de que cada detalle de tu visita sea inolvidable.
          </p>
        </div>
        <img
          src="/images/team-beauty.jpg"
          alt="Rocío López – fundadora"
          className="w-full max-h-80 object-contain mx-auto rounded-2xl shadow-lg"
        />

      </section>

      {/* Servicios y precios */}
      <section id="services" className="bg-pink-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Servicios y Precios</h2>
          <div className="space-y-6">
            {servicesData.map((section) => (
              <details key={section.category} className="group border border-pink-200 rounded-xl bg-white shadow-sm">
                <summary className="cursor-pointer select-none flex items-center justify-between px-6 py-4 text-lg font-semibold">
                  {section.category}
                  <span className="transition-transform group-open:rotate-180">▼</span>
                </summary>
                <ul className="px-6 pb-6 divide-y divide-pink-100">
                  {section.items.map((item) => (
                    <li key={item.name} className="flex justify-between py-2">
                      <span>{item.name}</span>
                      <span className="font-semibold text-primary">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Galería */}
      <section id="gallery" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Nuestros Trabajos</h2>
        <p className="text-center mb-8">Próximamente podrás ver las transformaciones y resultados de nuestras clientas.</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryImages.map((src) => (
            <img
              key={src}
              src={src}
              alt="Trabajo realizado en Diosa de la Belleza"
              className="rounded-xl shadow-md object-cover h-64 w-full hover:scale-105 transition"
            />
        ))}
      </div>

      </section>

      {/* Contacto */}
<section id="contact" className="bg-primary/5 py-16">
  <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12">
    <div>
      <h2 className="text-3xl font-bold mb-6">Solicita tu cita</h2>

      {/* Netlify Forms-ready */}
      <form
        name="contacto"
        method="POST"
        action="/gracias.html"
        data-netlify="true"
        netlify-honeypot="bot-field"
        className="grid gap-4"
      >
        {/*  */}
        <input type="hidden" name="form-name" value="contacto" />
        {/* */}
        <p className="hidden">
          <label>No rellenar: <input name="bot-field" /></label>
        </p>

        <label className="grid gap-2">
          <span className="font-semibold">Nombre</span>
          <input
            type="text"
            name="name"
            required
            className="rounded-xl border-gray-300 p-3 focus:outline-primary"
          />
        </label>

        <label className="grid gap-2">
          <span className="font-semibold">Correo electrónico</span>
          <input
            type="email"
            name="email"
            required
            className="rounded-xl border-gray-300 p-3 focus:outline-primary"
          />
        </label>

        <label className="grid gap-2">
          <span className="font-semibold">Teléfono</span>
          <input
            type="tel"
            name="phone"
            className="rounded-xl border-gray-300 p-3 focus:outline-primary"
          />
        </label>

        <label className="grid gap-2">
          <span className="font-semibold">Mensaje</span>
          <textarea
            name="message"
            rows={5}
            required
            className="rounded-xl border-gray-300 p-3 focus:outline-primary"
          />
        </label>

        <button
          type="submit"
          className="bg-primary hover:bg-primary/80 text-white font-semibold py-3 px-6 rounded-2xl shadow-lg transition w-max"
        >
          Enviar
        </button>
      </form>
    </div>

    {/* Mapa */}
    <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white">
      <iframe
        title="Ubicación de Diosa de la Belleza"
        src="https://maps.google.com/maps?q=36.838487,-6.316981&z=15&output=embed"
        width="100%"
        height="100%"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="min-h-[300px]"
      ></iframe>
    </div>
  </div>
</section>

{/* Footer */}
<footer className="bg-gray-900 text-gray-200 py-10 text-center">
  <p>© {new Date().getFullYear()} Diosa de la Belleza. Todos los derechos reservados.</p>
</footer>

    </div>
  );
}