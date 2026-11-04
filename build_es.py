#!/usr/bin/env python3
"""Generate the Spanish mirrors of the DFW Best Details pages (es/).
Original Spanish wording, same facts only: phone 214-207-0346, prices
Desde $159 / $225 / $125 / $599, maintenance quote-only, mobile-only
across DFW, fully insured, water & power included.
"""
import json
import os
import re

BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(BASE, "es")
os.makedirs(OUT, exist_ok=True)
PHONE = "214-207-0346"
PHONE_TEL = "tel:+12142070346"
FORM = "quote.html"
CANON = "https://dfwbestdetails.com"

HEADER = """<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title}</title>
  <meta name="description" content="{meta}" />
  <meta name="keywords" content="{keywords}" />
  <meta property="og:title" content="{title}" />
  <meta property="og:description" content="{meta}" />
  <meta property="og:type" content="website" />
  <link rel="canonical" href="{canonical}" />
  <link rel="alternate" hreflang="en" href="{en_url}" />
  <link rel="alternate" hreflang="es" href="{es_url}" />
  <link rel="alternate" hreflang="x-default" href="{en_url}" />
{schema}  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../styles.css" />
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html">
        <img src="../assets/logo-light.png" alt="DFW Best Details — Detallado profesional de autos a domicilio" class="brand-logo" />
      </a>
      <input class="nav-toggle-input" type="checkbox" id="nav-toggle" />
      <nav class="main-nav">
        <a href="services.html">Servicios</a>
        <a href="locations.html">Ubicaciones</a>
        <a href="about.html">Nosotros</a>
        <a href="contact.html">Contacto</a>
        <a class="btn btn-navy nav-cta" href="{form}">Solicitar cotización</a>
      </nav>
      <div class="header-actions">
        <nav class="lang-toggle" aria-label="Idioma">
          <span class="lang-current">ES</span>
          <span aria-hidden="true">|</span>
          <a href="{en_link}">EN</a>
        </nav>
        <a class="phone-link" href="{tel}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>{phone}</a>
        <a class="call-btn" href="{tel}" aria-label="Llamar a DFW Best Details"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg></a>
        <a class="btn btn-navy" href="{form}">Solicitar cotización</a>
        <label class="nav-toggle-btn" for="nav-toggle" aria-label="Menú"><span></span><span></span><span></span></label>
      </div>
    </div>
  </header>
  <main>
"""

FOOTER = """
    <section class="final-cta">
      <div class="container">
        <h2>¿Listo para un auto impecable?</h2>
        <p>Reserva tu detallado móvil hoy y experimenta el más alto estándar de cuidado de autos en DFW.</p>
        <a class="btn btn-primary btn-large" href="{form}">Solicitar cotización</a>
      </div>
    </section>
  </main>
  <footer class="site-footer" id="contact">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <span class="footer-logo-tile">
            <img src="../assets/logo-light.png" alt="DFW Best Details" class="footer-logo" />
          </span>
          <p>Detallado profesional de autos a domicilio en el área metropolitana de Dallas-Fort Worth.</p>
        </div>
        <nav class="footer-col">
          <h3>Servicios</h3>
          <a href="interior-detail.html">Detallado interior</a>
          <a href="full-detail.html">Detallado completo</a>
          <a href="exterior-detail.html">Detallado exterior</a>
          <a href="maintenance-wash.html">Lavado de mantenimiento</a>
          <a href="ceramic-coating.html">Recubrimiento cerámico</a>
        </nav>
        <nav class="footer-col">
          <h3>Ubicaciones</h3>
          <a href="locations.html">Fort Worth</a>
          <a href="locations.html">Dallas</a>
          <a href="locations.html">Arlington</a>
          <a href="locations.html">Plano</a>
        </nav>
        <nav class="footer-col">
          <h3>Empresa</h3>
          <a href="about.html">Nosotros</a>
          <a href="index.html#how-it-works">Cómo funciona</a>
          <a href="faq.html">Preguntas frecuentes</a>
        </nav>
        <nav class="footer-col">
          <h3>Contacto</h3>
          <a href="{tel}">{phone}</a>
          <a href="{form}">Solicitar cotización</a>
        </nav>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 DFW Best Details. Todos los derechos reservados.</p>
        <p>Política de privacidad &middot; Términos y condiciones</p>
      </div>
    </div>
  </footer>
</body>
</html>
"""

PAGE_HERO = """
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">{eyebrow}</p>
        <h1>{h1}</h1>
        <p class="hero-sub">{intro}</p>
        {price_html}
        <div class="hero-ctas">
          <a class="btn btn-primary btn-large" href="{form_link}">Solicitar cotización &rarr;</a>
          <a class="btn btn-phone btn-large" href="{tel}">{phone}</a>
        </div>
      </div>
    </section>
"""

CONTENT = """
    <section class="page-content">
      <div class="container">
{sections}
      </div>
    </section>
"""

# locations.html renders the Areas We Serve card grid, not the standard hero + sections.
AREAS = """
    <section class="areas">
      <div class="container">
        <h1>Áreas que atendemos</h1>
        <p class="areas-sub">Brindamos nuestros servicios premium de detallado a domicilio en toda el área metropolitana de Dallas-Fort Worth.</p>
        <div class="areas-grid">
          <div class="area-card">Dallas, TX</div>
          <div class="area-card">Fort Worth, TX</div>
          <div class="area-card">Plano, TX</div>
          <div class="area-card">Frisco, TX</div>
          <div class="area-card">McKinney, TX</div>
          <div class="area-card">Arlington, TX</div>
        </div>
        <p class="areas-note">¿No ves tu ciudad? Contáctanos para ver si atendemos tu área.</p>
        <a class="btn btn-navy" href="contact.html">Contáctanos</a>
      </div>
    </section>
"""

KEYWORDS = "detallado de autos a domicilio DFW, detallado de autos Fort Worth, detallado móvil DFW, detallado de autos a domicilio Fort Worth TX, detallado de lujo a domicilio DFW"

PAGES = [
    {
        "slug": "services.html",
        "title": "Servicios de detallado móvil en DFW y Fort Worth | DFW Best Details",
        "meta": "Servicios de detallado de autos a domicilio en Dallas-Fort Worth: lavados de mantenimiento, detallado interior y exterior, detallado completo y recubrimiento cerámico por varios años — en tu casa u oficina.",
        "eyebrow": "Nuestros servicios",
        "h1": "Servicios de detallado móvil en DFW",
        "intro": "Desde lavados de mantenimiento hasta recubrimientos cerámicos por varios años, tenemos un paquete para cada vehículo — todo en tu casa u oficina.",
        "sections": [
            ("Qué hacemos", "<p>DFW Best Details es un equipo de detallado totalmente móvil. Nuestra camioneta llega a cualquier lugar del área metropolitana de Dallas-Fort Worth con todo lo necesario, incluyendo agua y electricidad. Cada servicio se cotiza según tu vehículo específico.</p>"),
            ("Servicios", "<ul class=\"content-list\"><li><a href=\"maintenance-wash.html\">Lavado de mantenimiento</a> — mantenimiento regular entre detallados completos.</li><li><a href=\"interior-detail.html\">Detallado interior</a> — una renovación completa de la cabina. Desde $159. <a href=\"quote.html?service=interior\">Solicitar cotización &rarr;</a></li><li><a href=\"exterior-detail.html\">Detallado exterior</a> — un lavado a mano cuidadoso y un acabado. Desde $125. <a href=\"quote.html?service=exterior\">Solicitar cotización &rarr;</a></li><li><a href=\"full-detail.html\">Detallado completo</a> — interior y exterior en una sola visita. Desde $225. <a href=\"quote.html?service=full\">Solicitar cotización &rarr;</a></li><li><a href=\"ceramic-coating.html\">Recubrimiento cerámico</a> — protección de pintura por varios años. Desde $599.</li><li><a href=\"add-ons.html\">Complementos</a> — extras para personalizar tu detallado.</li></ul>"),
        ],
    },
    {
        "slug": "maintenance-wash.html",
        "quote_link": "quote.html",
        "title": "Lavado de autos a domicilio y mantenimiento en DFW | DFW Best Details",
        "meta": "Lavados de mantenimiento a domicilio en Dallas-Fort Worth. Mantén tu vehículo limpio entre detallados completos, en tu casa u oficina.",
        "eyebrow": "Lavado de mantenimiento",
        "h1": "Lavados de mantenimiento a domicilio en DFW",
        "intro": "Mantenimiento regular que mantiene tu vehículo limpio entre detallados completos, en tu casa u oficina en cualquier lugar del área metropolitana de DFW.",
        "sections": [
            ("Qué es", "<p>Un lavado de mantenimiento es la limpieza regular que evita que la suciedad, el polvo y la película del camino se acumulen entre detallados más profundos. Es la forma más sencilla de mantener un auto recién detallado luciendo así.</p>"),
            ("En tu ubicación", "<p>Nuestra camioneta totalmente equipada llega a tu casa u oficina con todo lo necesario, incluyendo agua y electricidad. No necesitas proporcionar nada ni manejar a ningún lado.</p>"),
            ("Obtén una cotización personalizada", "<p>Cada servicio se cotiza según tu vehículo específico. Llena nuestro formulario rápido para obtener una cotización personalizada y programar tu lavado de mantenimiento.</p>"),
        ],
    },
    {
        "slug": "interior-detail.html",
        "quote_link": "quote.html?service=interior",
        "title": "Detallado interior de autos a domicilio en Fort Worth y DFW | DFW Best Details",
        "meta": "Detallado interior de autos a domicilio en Fort Worth y en todo DFW. Una renovación completa de la cabina en tu casa u oficina, por un equipo móvil totalmente asegurado.",
        "eyebrow": "Detallado interior",
        "h1": "Detallado interior a domicilio en Fort Worth y DFW",
        "intro": "Una renovación completa de la cabina — cada superficie limpia y terminada para que el interior de tu vehículo se sienta como nuevo, en tu casa u oficina.",
        "price": "Desde $159",
        "sections": [
            ("Qué cubre un detallado interior", "<p>Un detallado interior es una limpieza profunda de la cabina en la que realmente vives: asientos, alfombras, tapetes, tablero, paneles de las puertas, consola y los lugares difíciles de alcanzar donde se acumulan el polvo y las migajas. Las superficies se limpian y se terminan para que el interior luzca y se sienta renovado.</p>"),
            ("En tu ubicación", "<p>Nuestra camioneta totalmente equipada llega a tu casa u oficina con todo lo necesario, incluyendo agua y electricidad. Estamos totalmente asegurados.</p>"),
            ("Obtén una cotización personalizada", "<p>Cada servicio se cotiza según tu vehículo específico. Llena nuestro formulario rápido para obtener una cotización personalizada y programar tu detallado interior.</p>"),
        ],
    },
    {
        "slug": "exterior-detail.html",
        "quote_link": "quote.html?service=exterior",
        "title": "Detallado exterior de autos a domicilio en DFW y Fort Worth | DFW Best Details",
        "meta": "Detallado exterior de autos a domicilio en DFW y Fort Worth. Un lavado a mano cuidadoso y un acabado que devuelve el brillo, en tu casa u oficina.",
        "eyebrow": "Detallado exterior",
        "h1": "Detallado exterior a domicilio en DFW y Fort Worth",
        "intro": "Un lavado a mano cuidadoso y un acabado que devuelve el brillo y protege tu pintura — llevado a tu casa u oficina, no a un túnel de lavado.",
        "price": "Desde $125",
        "sections": [
            ("Qué cubre un detallado exterior", "<p>Un detallado exterior comienza con un lavado a mano cuidadoso que retira la suciedad sin rayar la pintura, luego pasa por las ruedas, llantas, vidrios y molduras, y termina con una protección que devuelve el brillo.</p>"),
            ("En tu ubicación", "<p>Nuestra camioneta totalmente equipada llega a tu casa u oficina con todo lo necesario, incluyendo agua y electricidad. Estamos totalmente asegurados.</p>"),
            ("Obtén una cotización personalizada", "<p>Cada servicio se cotiza según tu vehículo específico. Llena nuestro formulario rápido para obtener una cotización personalizada y programar tu detallado exterior.</p>"),
        ],
    },
    {
        "slug": "full-detail.html",
        "quote_link": "quote.html?service=full",
        "title": "Detallado completo de autos a domicilio en Fort Worth y DFW | DFW Best Details",
        "meta": "Un detallado completo de autos a domicilio en Fort Worth y en todo DFW: interior y exterior, de arriba a abajo, en una sola visita en tu casa u oficina.",
        "eyebrow": "Detallado completo",
        "h1": "Detallado completo de autos a domicilio en Fort Worth y DFW",
        "intro": "Interior y exterior, de arriba a abajo — la renovación total de tu vehículo en una sola visita, en tu casa u oficina.",
        "price": "Desde $225",
        "sections": [
            ("Qué cubre un detallado completo", "<p>Un detallado completo combina una limpieza interior profunda con un lavado exterior cuidadoso y un acabado. Es la renovación en una sola visita para un vehículo que necesita todo a la vez — la cabina renovada y la pintura lavada y protegida.</p>"),
            ("En tu ubicación", "<p>Nuestra camioneta totalmente equipada llega a tu casa u oficina con todo lo necesario, incluyendo agua y electricidad. Estamos totalmente asegurados.</p>"),
            ("Obtén una cotización personalizada", "<p>Cada servicio se cotiza según tu vehículo específico. Llena nuestro formulario rápido para obtener una cotización personalizada y programar tu detallado completo.</p>"),
        ],
    },
    {
        "slug": "ceramic-coating.html",
        "quote_link": "quote.html",
        "title": "Recubrimiento cerámico a domicilio en DFW y Fort Worth | DFW Best Details",
        "meta": "Recubrimiento cerámico a domicilio en Dallas-Fort Worth: protección de pintura por varios años con un brillo profundo, aplicado en tu casa u oficina.",
        "eyebrow": "Recubrimiento cerámico",
        "h1": "Recubrimiento cerámico a domicilio en DFW y Fort Worth",
        "intro": "Protección de pintura por varios años con un brillo profundo, aplicada por nuestros profesionales en tu ubicación.",
        "price": "Desde $599",
        "sections": [
            ("Qué hace el recubrimiento cerámico", "<p>Un recubrimiento cerámico es una capa de grado profesional que se adhiere a tu pintura, dándole un brillo profundo y protección duradera contra los elementos. A diferencia de una cera que se desgasta en semanas, un recubrimiento se mide en años.</p>"),
            ("Comienza con una consulta", "<p>Nuestro formulario de cotización comienza con una consulta de recubrimiento cerámico: un profesional revisa tu vehículo y te da una consulta detallada y un precio competitivo antes de que comience cualquier trabajo.</p>"),
            ("En tu ubicación", "<p>Nuestra camioneta totalmente equipada llega a tu casa u oficina con todo lo necesario, incluyendo agua y electricidad. Estamos totalmente asegurados.</p>"),
        ],
    },
    {
        "slug": "add-ons.html",
        "title": "Complementos de detallado a domicilio en DFW | DFW Best Details",
        "meta": "Personaliza tu detallado a domicilio en DFW con complementos. Pregunta por los extras cuando solicites tu cotización personalizada de DFW Best Details.",
        "eyebrow": "Complementos",
        "h1": "Complementos de detallado en DFW",
        "intro": "Adapta cualquier detallado exactamente a lo que tu vehículo necesita. Pregunta por los extras cuando solicites tu cotización personalizada.",
        "sections": [
            ("Extras a solicitud", "<p>Algunos vehículos necesitan más que un paquete estándar — manchas difíciles, olores persistentes, pelo de mascotas, faros opacos o un compartimento del motor que nunca se ha limpiado. Menciona lo que tu vehículo necesita cuando solicites tu cotización y lo incluiremos en tu precio personalizado.</p><p>Nota: la disponibilidad de los complementos se confirma en tu cotización, así que siempre sabes el precio exacto antes de comenzar.</p>"),
            ("Combínalo con cualquier paquete", "<p>Los complementos se pueden combinar con un lavado de mantenimiento, un detallado interior o exterior, o un detallado completo, para que todo se haga en una sola visita en tu casa u oficina.</p>"),
        ],
    },
    {
        "slug": "locations.html",
        "title": "Detallado de autos a domicilio en Dallas, Fort Worth, Plano, Frisco, McKinney y Arlington | DFW Best Details",
        "meta": "Detallado de autos a domicilio en Dallas-Fort Worth, incluyendo Dallas, Fort Worth, Plano, Frisco, McKinney y Arlington. Vamos a tu casa u oficina.",
        "eyebrow": "Área de servicio",
        "h1": "Detallado a domicilio en todo Dallas-Fort Worth",
        "intro": "Somos un servicio totalmente móvil — no hay un taller al que tengas que manejar. Nuestra camioneta llega a tu casa u oficina en cualquier lugar del área metropolitana de DFW.",
        "sections": [
            ("Dónde vamos", "<ul class=\"content-list\"><li><strong>Fort Worth</strong> — detallado a domicilio en tu casa u oficina.</li><li><strong>Dallas</strong> — detallado a domicilio en tu casa u oficina.</li><li><strong>Arlington</strong> — detallado a domicilio en tu casa u oficina.</li><li><strong>Plano</strong> — detallado a domicilio en tu casa u oficina.</li><li><strong>Otras ciudades de DFW</strong> — si estás en otro lugar del área metropolitana, solicita una cotización y confirmaremos la cobertura.</li></ul>"),
            ("Cómo funciona", "<p>Solicita una cotización personalizada, dinos tu dirección y el servicio, y nuestra camioneta totalmente equipada llega con todo lo necesario, incluyendo agua y electricidad. Estamos totalmente asegurados.</p>"),
        ],
    },
    {
        "slug": "about.html",
        "title": "Nosotros — DFW Best Details, detallado a domicilio en DFW | DFW Best Details",
        "meta": "Sobre DFW Best Details: un equipo de detallado totalmente móvil que lleva la experiencia de detallado de lujo a casas y oficinas en Dallas-Fort Worth.",
        "eyebrow": "Nosotros",
        "h1": "Sobre DFW Best Details",
        "intro": "La experiencia de detallado de lujo, llevada a tu casa u oficina en cualquier lugar del área metropolitana de Dallas-Fort Worth.",
        "sections": [
            ("Quiénes somos", "<p>DFW Best Details es un equipo profesional de detallado de autos a domicilio que sirve al área metropolitana de Dallas-Fort Worth. En lugar de pedirte que manejes a un taller y esperes, llevamos el detallado hasta ti.</p>"),
            ("Cómo trabajamos", "<p>Nuestra camioneta totalmente equipada llega a tu casa u oficina con todo lo necesario. El agua y la electricidad están incluidas, y estamos totalmente asegurados — así que tu vehículo está en buenas manos de principio a fin.</p>"),
            ("Qué hacemos", "<p>Desde lavados de mantenimiento hasta recubrimientos cerámicos por varios años, tenemos un paquete para cada vehículo. Cada servicio se cotiza según tu vehículo específico.</p>"),
        ],
    },
    {
        "slug": "faq.html",
        "title": "Preguntas frecuentes de detallado a domicilio en DFW | DFW Best Details",
        "meta": "Respuestas sobre el detallado de autos a domicilio en DFW: dónde detallamos, agua y electricidad, seguro, reservas y cotizaciones personalizadas de DFW Best Details.",
        "eyebrow": "Preguntas frecuentes",
        "h1": "Preguntas frecuentes de detallado a domicilio",
        "intro": "Preguntas comunes sobre el detallado de autos a domicilio con DFW Best Details en Dallas-Fort Worth.",
        "sections": [
            ("¿Dónde detallan mi auto?", "<p>En tu casa u oficina, en cualquier lugar del área metropolitana de Dallas-Fort Worth. Nuestra camioneta totalmente equipada llega con todo lo necesario.</p>"),
            ("¿Necesito proporcionar agua o electricidad?", "<p>No. El agua y la electricidad están incluidas — llevamos todo lo necesario para el detallado.</p>"),
            ("¿Están asegurados?", "<p>Sí, DFW Best Details está totalmente asegurado.</p>"),
            ("¿Cómo reservo y cuánto cuesta?", "<p>Llena nuestro formulario rápido para obtener una cotización personalizada para tu vehículo y programar tu detallado, o llámanos. Cada servicio se cotiza según tu vehículo específico, así que el precio se confirma antes de comenzar el trabajo.</p>"),
            ("¿Qué servicio debo elegir?", "<p>Para mantenimiento regular, un lavado de mantenimiento. Para la cabina, un detallado interior. Para brillo y protección de pintura, un detallado exterior. Para todo a la vez, un detallado completo. Para años de protección, un recubrimiento cerámico. Si no estás seguro, solicita una cotización y describe tu vehículo — te indicaremos el paquete adecuado.</p>"),
            ("¿Atienden mi ciudad?", "<p>Servimos al área metropolitana de Dallas-Fort Worth, incluyendo Fort Worth, Dallas, Arlington y Plano. Si estás en otro lugar del área metropolitana, solicita una cotización y confirmaremos la cobertura.</p>"),
        ],
    },
    {
        "slug": "contact.html",
        "title": "Contacto — DFW Best Details, detallado a domicilio en DFW | DFW Best Details",
        "meta": "Contacta a DFW Best Details para detallado de autos a domicilio en Dallas-Fort Worth. Solicita una cotización personalizada o llámanos.",
        "eyebrow": "Contacto",
        "h1": "Contacta a DFW Best Details",
        "intro": "Solicita una cotización personalizada o llámanos para programar tu detallado a domicilio en cualquier lugar del área metropolitana de Dallas-Fort Worth.",
        "sections": [
            ("Llámanos", "<p>Teléfono: <a href=\"{tel}\">{phone}</a></p>"),
            ("Solicita una cotización", "<p>Llena nuestro formulario rápido para obtener una cotización personalizada y programar tu detallado: <a href=\"{form}\">Solicitar cotización</a>.</p>"),
            ("Área de servicio", "<p>Somos un servicio totalmente móvil en el área metropolitana de Dallas-Fort Worth, incluyendo Fort Worth, Dallas, Arlington y Plano. No hay un taller al que tengas que manejar — vamos hasta ti.</p>"),
        ],
    },
]

for page in PAGES:
    if page["slug"] == "locations.html":
        slug = page["slug"]
        html = HEADER.format(title=page["title"], meta=page["meta"], keywords=KEYWORDS, form=FORM, tel=PHONE_TEL, phone=PHONE, canonical=CANON + "/es/" + slug, en_url=CANON + "/" + slug, es_url=CANON + "/es/" + slug, en_link="../" + slug, schema="")
        html += AREAS
        html += FOOTER.format(form=FORM, tel=PHONE_TEL, phone=PHONE)
        with open(os.path.join(OUT, page["slug"]), "w") as f:
            f.write(html)
        print("wrote es/" + page["slug"])
        continue
    hero = PAGE_HERO.format(eyebrow=page["eyebrow"], h1=page["h1"], intro=page["intro"], form=FORM, form_link=page.get("quote_link", FORM), tel=PHONE_TEL, phone=PHONE, price_html=('<p class="price">' + page["price"] + '</p>') if page.get("price") else "")
    sections = ""
    for heading, body in page["sections"]:
        body = body.format(tel=PHONE_TEL, phone=PHONE, form=FORM)
        sections += f"        <h2>{heading}</h2>\n        {body}\n"
    content = CONTENT.format(sections=sections)
    schema = ""
    if page["slug"] == "faq.html":
        qa = []
        for heading, body in page["sections"]:
            qa.append({"@type": "Question", "name": heading, "acceptedAnswer": {"@type": "Answer", "text": re.sub("<[^>]+>", "", body).strip()}})
        schema = '  <script type="application/ld+json">\n' + json.dumps({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": qa}, indent=2, ensure_ascii=False) + '\n  </script>\n'
    elif page.get("price"):
        price_num = page["price"].replace("Desde $", "").strip()
        schema = '  <script type="application/ld+json">\n' + json.dumps({"@context": "https://schema.org", "@type": "Service", "name": page["eyebrow"], "description": page["meta"], "provider": {"@type": "AutomotiveBusiness", "name": "DFW Best Details", "telephone": "+1-214-207-0346", "url": CANON + "/"}, "areaServed": ["Dallas-Fort Worth", "Fort Worth", "Dallas", "Arlington", "Plano"], "offers": {"@type": "Offer", "price": price_num, "priceCurrency": "USD", "description": "Precio inicial; la cotización final depende del vehículo."}}, indent=2, ensure_ascii=False) + '\n  </script>\n'
    slug = page["slug"]
    html = HEADER.format(title=page["title"], meta=page["meta"], keywords=KEYWORDS, form=FORM, tel=PHONE_TEL, phone=PHONE, canonical=CANON + "/es/" + slug, en_url=CANON + "/" + slug, es_url=CANON + "/es/" + slug, en_link="../" + slug, schema=schema)
    html += hero + content
    html += FOOTER.format(form=FORM, tel=PHONE_TEL, phone=PHONE)
    with open(os.path.join(OUT, page["slug"]), "w") as f:
        f.write(html)
    print("wrote es/" + page["slug"])
