#!/usr/bin/env python3
"""Generate the deeper DFW Best Details pages.
Original copy only, DFW / Fort Worth / mobile keyword lane, original light style.
No prices, durations, or claims beyond what the business itself states.
"""
import os

BASE = os.path.dirname(os.path.abspath(__file__))
PHONE = "214-207-0346"
PHONE_TEL = "tel:+12142070346"
FORM = "quote.html"

HEADER = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title}</title>
  <meta name="description" content="{meta}" />
  <meta property="og:title" content="{title}" />
  <meta property="og:description" content="{meta}" />
  <meta property="og:type" content="website" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html">
        <img src="assets/logo-light.png" alt="DFW Best Details — Professional Mobile Car Detailing" class="brand-logo" />
      </a>
      <nav class="main-nav">
        <a href="services.html">Services</a>
        <a href="locations.html">Locations</a>
        <a href="about.html">About</a>
        <a href="contact.html">Contact</a>
      </nav>
      <div class="header-actions">
        <a class="phone-link" href="{tel}">{phone}</a>
        <a class="btn btn-navy" href="{form}">Request Quote</a>
      </div>
    </div>
  </header>
  <main>
"""

FOOTER = """
    <section class="final-cta">
      <div class="container">
        <h2>Ready for a spotless car?</h2>
        <p>Book your mobile detail today and experience the highest standard of car care in DFW.</p>
        <a class="btn btn-primary btn-large" href="{form}">Request Quote</a>
      </div>
    </section>
  </main>
  <footer class="site-footer" id="contact">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <span class="footer-logo-tile">
            <img src="assets/logo-light.png" alt="DFW Best Details" class="footer-logo" />
          </span>
          <p>Professional mobile car detailing across the Dallas-Fort Worth metroplex.</p>
        </div>
        <nav class="footer-col">
          <h3>Services</h3>
          <a href="maintenance-wash.html">Maintenance Wash</a>
          <a href="interior-detail.html">Interior Detail</a>
          <a href="exterior-detail.html">Exterior Detail</a>
          <a href="full-detail.html">Full Detail</a>
          <a href="ceramic-coating.html">Ceramic Coating</a>
        </nav>
        <nav class="footer-col">
          <h3>Locations</h3>
          <a href="locations.html">Fort Worth</a>
          <a href="locations.html">Dallas</a>
          <a href="locations.html">Arlington</a>
          <a href="locations.html">Plano</a>
        </nav>
        <nav class="footer-col">
          <h3>Company</h3>
          <a href="about.html">About</a>
          <a href="index.html#how-it-works">How It Works</a>
          <a href="faq.html">FAQ</a>
        </nav>
        <nav class="footer-col">
          <h3>Contact</h3>
          <a href="{tel}">{phone}</a>
          <a href="{form}">Request Quote</a>
        </nav>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 DFW Best Details. All rights reserved.</p>
        <p>Privacy Policy &middot; Terms &amp; Conditions</p>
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
          <a class="btn btn-primary btn-large" href="{form_link}">Request Quote &rarr;</a>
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

PAGES = [
    {
        "slug": "services.html",
        "title": "Mobile Detailing Services in DFW & Fort Worth | DFW Best Details",
        "meta": "Mobile car detailing services across Dallas-Fort Worth: maintenance washes, interior and exterior details, full details, and multi-year ceramic coatings — all at your home or office.",
        "eyebrow": "Our Services",
        "h1": "Mobile Detailing Services in DFW",
        "intro": "From routine maintenance washes to multi-year ceramic coatings, we have a package for every vehicle's needs — all done at your home or office.",
        "sections": [
            ("What we do", "<p>DFW Best Details is a fully mobile detailing team. Our van comes to you anywhere in the Dallas-Fort Worth metroplex with everything needed, including water and power. Every service is quoted for your specific vehicle.</p>"),
            ("Services", "<ul class=\"content-list\"><li><a href=\"maintenance-wash.html\">Maintenance Wash</a> — routine upkeep between full details.</li><li><a href=\"interior-detail.html\">Interior Detail</a> — a thorough cabin refresh. From $149.</li><li><a href=\"exterior-detail.html\">Exterior Detail</a> — a careful hand wash and finish.</li><li><a href=\"full-detail.html\">Full Detail</a> — inside and out in a single visit. From $249.</li><li><a href=\"ceramic-coating.html\">Ceramic Coating</a> — multi-year paint protection. From $599.</li><li><a href=\"add-ons.html\">Add-Ons</a> — extras to tailor your detail.</li></ul>"),
        ],
    },
    {
        "slug": "maintenance-wash.html",
        "quote_link": "quote.html?service=maintenance",
        "title": "Mobile Car Wash & Maintenance Detailing in DFW | DFW Best Details",
        "meta": "Routine mobile maintenance washes in Dallas-Fort Worth. Keep your vehicle clean between full details, at your driveway or office.",
        "eyebrow": "Maintenance Wash",
        "h1": "Mobile Maintenance Washes in DFW",
        "intro": "Routine upkeep that keeps your vehicle clean between full details, done at your driveway or office anywhere in the DFW metroplex.",
        "sections": [
            ("What it is", "<p>A maintenance wash is the regular clean that keeps dirt, dust, and road film from building up between deeper details. It is the simplest way to keep a freshly detailed car looking that way.</p>"),
            ("Done at your location", "<p>Our fully-equipped van arrives at your home or office with everything needed, including water and power. You do not need to provide anything or drive anywhere.</p>"),
            ("Get a custom quote", "<p>Every service is quoted for your specific vehicle. Fill out our quick form to get a custom quote and schedule your maintenance wash.</p>"),
        ],
    },
    {
        "slug": "interior-detail.html",
        "quote_link": "quote.html?service=interior",
        "title": "Mobile Interior Car Detailing in Fort Worth & DFW | DFW Best Details",
        "meta": "Mobile interior car detailing in Fort Worth and across DFW. A thorough cabin refresh at your home or office, from a fully insured mobile team.",
        "eyebrow": "Interior Detail",
        "h1": "Mobile Interior Detailing in Fort Worth & DFW",
        "intro": "A thorough cabin refresh — every surface cleaned and finished so the inside of your vehicle feels brand new, at your home or office.",
        "price": "From $149",
        "sections": [
            ("What an interior detail covers", "<p>An interior detail is a deep clean of the cabin you actually live in: seats, carpets, mats, dashboard, door panels, console, and the hard-to-reach areas where dust and crumbs collect. Surfaces are cleaned and finished so the interior looks and feels refreshed.</p>"),
            ("Done at your location", "<p>Our fully-equipped van arrives at your home or office with everything needed, including water and power. We are fully insured.</p>"),
            ("Get a custom quote", "<p>Every service is quoted for your specific vehicle. Fill out our quick form to get a custom quote and schedule your interior detail.</p>"),
        ],
    },
    {
        "slug": "exterior-detail.html",
        "quote_link": "quote.html?service=exterior",
        "title": "Mobile Exterior Car Detailing in DFW & Fort Worth | DFW Best Details",
        "meta": "Mobile exterior car detailing in DFW and Fort Worth. A careful hand wash and finish that restores shine, at your driveway or office.",
        "eyebrow": "Exterior Detail",
        "h1": "Mobile Exterior Detailing in DFW & Fort Worth",
        "intro": "A careful hand wash and finish that restores shine and protects your paint — brought to your driveway or office, not a tunnel wash.",
        "sections": [
            ("What an exterior detail covers", "<p>An exterior detail starts with a careful hand wash that lifts dirt without grinding it into the paint, then works through the wheels, tires, glass, and trim before finishing with protection that brings back the shine.</p>"),
            ("Done at your location", "<p>Our fully-equipped van arrives at your home or office with everything needed, including water and power. We are fully insured.</p>"),
            ("Get a custom quote", "<p>Every service is quoted for your specific vehicle. Fill out our quick form to get a custom quote and schedule your exterior detail.</p>"),
        ],
    },
    {
        "slug": "full-detail.html",
        "quote_link": "quote.html?service=full",
        "title": "Full Mobile Car Detail in Fort Worth & DFW | DFW Best Details",
        "meta": "A full mobile car detail in Fort Worth and across DFW: inside and out, top to bottom, in a single visit at your home or office.",
        "eyebrow": "Full Detail",
        "h1": "Full Mobile Car Detail in Fort Worth & DFW",
        "intro": "Inside and out, top to bottom — the complete reset for your vehicle in a single visit, at your home or office.",
        "price": "From $249",
        "sections": [
            ("What a full detail covers", "<p>A full detail combines a thorough interior clean with a careful exterior wash and finish. It is the single-visit reset for a vehicle that needs everything done at once — the cabin refreshed and the paint washed and protected.</p>"),
            ("Done at your location", "<p>Our fully-equipped van arrives at your home or office with everything needed, including water and power. We are fully insured.</p>"),
            ("Get a custom quote", "<p>Every service is quoted for your specific vehicle. Fill out our quick form to get a custom quote and schedule your full detail.</p>"),
        ],
    },
    {
        "slug": "ceramic-coating.html",
        "quote_link": "quote.html?service=ceramic",
        "title": "Mobile Ceramic Coating in DFW & Fort Worth | DFW Best Details",
        "meta": "Mobile ceramic coating in Dallas-Fort Worth: multi-year paint protection with a deep gloss finish, applied at your home or office.",
        "eyebrow": "Ceramic Coating",
        "h1": "Mobile Ceramic Coating in DFW & Fort Worth",
        "intro": "Multi-year paint protection with a deep gloss finish, applied by our professionals at your location.",
        "price": "From $599",
        "sections": [
            ("What ceramic coating does", "<p>A ceramic coating is a professional-grade layer that bonds to your paint, giving it a deep gloss and long-lasting protection against the elements. Unlike a wax that wears off in weeks, a coating is measured in years.</p>"),
            ("Start with a consultation", "<p>Our quote form begins with a ceramic coating consultation: a professional reviews your vehicle and gives you a detailed consultation and a competitive price before any work begins.</p>"),
            ("Done at your location", "<p>Our fully-equipped van arrives at your home or office with everything needed, including water and power. We are fully insured.</p>"),
        ],
    },
    {
        "slug": "add-ons.html",
        "title": "Mobile Detailing Add-Ons in DFW | DFW Best Details",
        "meta": "Tailor your mobile detail in DFW with add-ons. Ask about extras when you request your custom quote from DFW Best Details.",
        "eyebrow": "Add-Ons",
        "h1": "Detailing Add-Ons in DFW",
        "intro": "Tailor any detail to exactly what your vehicle needs. Ask about extras when you request your custom quote.",
        "sections": [
            ("Extras on request", "<p>Some vehicles need more than a standard package — stubborn stains, lingering odors, pet hair, headlight haze, or an engine bay that has never been cleaned. Mention what your vehicle needs when you request your quote and we will include it in your custom price.</p><p>Note: add-on availability is confirmed in your quote, so you always know the exact price before we begin.</p>"),
            ("Combine with any package", "<p>Add-ons can be combined with a maintenance wash, an interior or exterior detail, or a full detail, so everything is handled in a single visit at your home or office.</p>"),
        ],
    },
    {
        "slug": "locations.html",
        "title": "Mobile Car Detailing in Fort Worth, Dallas, Arlington & Plano | DFW Best Details",
        "meta": "Mobile car detailing across Dallas-Fort Worth, including Fort Worth, Dallas, Arlington, and Plano. We come to your home or office.",
        "eyebrow": "Service Area",
        "h1": "Mobile Detailing Across Dallas-Fort Worth",
        "intro": "We are a fully mobile service — there is no shop to drive to. Our van comes to your home or office anywhere in the DFW metroplex.",
        "sections": [
            ("Where we go", "<ul class=\"content-list\"><li><strong>Fort Worth</strong> — mobile detailing at your home or office.</li><li><strong>Dallas</strong> — mobile detailing at your home or office.</li><li><strong>Arlington</strong> — mobile detailing at your home or office.</li><li><strong>Plano</strong> — mobile detailing at your home or office.</li><li><strong>Surrounding DFW cities</strong> — if you are elsewhere in the metroplex, request a quote and we will confirm coverage.</li></ul>"),
            ("How it works", "<p>Request a custom quote, tell us your address and service, and our fully-equipped van arrives with everything needed, including water and power. We are fully insured.</p>"),
        ],
    },
    {
        "slug": "about.html",
        "title": "About DFW Best Details — Mobile Detailing in DFW | DFW Best Details",
        "meta": "About DFW Best Details: a fully mobile detailing team bringing the luxury detailing experience to homes and offices across Dallas-Fort Worth.",
        "eyebrow": "About Us",
        "h1": "About DFW Best Details",
        "intro": "The luxury detailing experience, brought to your home or office anywhere in the Dallas-Fort Worth metroplex.",
        "sections": [
            ("Who we are", "<p>DFW Best Details is a professional mobile car detailing team serving the Dallas-Fort Worth metroplex. Instead of asking you to drive to a shop and wait, we bring the detail to you.</p>"),
            ("How we work", "<p>Our fully-equipped van arrives at your home or office with everything needed. Water and power are included, and we are fully insured — so your vehicle is in safe hands from start to finish.</p>"),
            ("What we do", "<p>From routine maintenance washes to multi-year ceramic coatings, we have a package for every vehicle's needs. Every service is quoted for your specific vehicle.</p>"),
        ],
    },
    {
        "slug": "faq.html",
        "title": "Mobile Detailing FAQs in DFW | DFW Best Details",
        "meta": "Answers about mobile car detailing in DFW: where we detail, water and power, insurance, booking, and custom quotes from DFW Best Details.",
        "eyebrow": "FAQ",
        "h1": "Mobile Detailing FAQs",
        "intro": "Common questions about mobile car detailing with DFW Best Details across Dallas-Fort Worth.",
        "sections": [
            ("Where do you detail my car?", "<p>At your home or office, anywhere in the Dallas-Fort Worth metroplex. Our fully-equipped van arrives with everything needed.</p>"),
            ("Do I need to provide water or power?", "<p>No. Water and power are included — we bring everything required for the detail.</p>"),
            ("Are you insured?", "<p>Yes, DFW Best Details is fully insured.</p>"),
            ("How do I book and what does it cost?", "<p>Fill out our quick form to get a custom quote for your vehicle and schedule your detail, or call us. Every service is quoted for your specific vehicle, so the price is confirmed before work begins.</p>"),
            ("Which service should I choose?", "<p>For regular upkeep, a maintenance wash. For the cabin, an interior detail. For shine and paint protection, an exterior detail. For everything at once, a full detail. For years of protection, a ceramic coating. If you are unsure, request a quote and describe your vehicle — we will point you to the right package.</p>"),
            ("Do you serve my city?", "<p>We serve the Dallas-Fort Worth metroplex, including Fort Worth, Dallas, Arlington, and Plano. If you are elsewhere in the metroplex, request a quote and we will confirm coverage.</p>"),
        ],
    },
    {
        "slug": "contact.html",
        "title": "Contact DFW Best Details — Mobile Detailing in DFW | DFW Best Details",
        "meta": "Contact DFW Best Details for mobile car detailing in Dallas-Fort Worth. Request a custom quote or call us.",
        "eyebrow": "Contact",
        "h1": "Contact DFW Best Details",
        "intro": "Request a custom quote or call us to schedule your mobile detail anywhere in the Dallas-Fort Worth metroplex.",
        "sections": [
            ("Call us", "<p>Phone: <a href=\"{tel}\">{phone}</a></p>"),
            ("Request a quote", "<p>Fill out our quick form to get a custom quote and schedule your detail: <a href=\"{form}\">Request Quote</a>.</p>"),
            ("Service area", "<p>We are a fully mobile service across the Dallas-Fort Worth metroplex, including Fort Worth, Dallas, Arlington, and Plano. There is no shop to drive to — we come to you.</p>"),
        ],
    },
]

for page in PAGES:
    hero = PAGE_HERO.format(eyebrow=page["eyebrow"], h1=page["h1"], intro=page["intro"], form=FORM, form_link=page.get("quote_link", FORM), tel=PHONE_TEL, phone=PHONE, price_html=('<p class="price">' + page["price"] + '</p>') if page.get("price") else "")
    sections = ""
    for heading, body in page["sections"]:
        body = body.format(tel=PHONE_TEL, phone=PHONE, form=FORM)
        sections += f"        <h2>{heading}</h2>\n        {body}\n"
    content = CONTENT.format(sections=sections)
    html = HEADER.format(title=page["title"], meta=page["meta"], form=FORM, tel=PHONE_TEL, phone=PHONE)
    html += hero + content
    html += FOOTER.format(form=FORM, tel=PHONE_TEL, phone=PHONE)
    with open(os.path.join(BASE, page["slug"]), "w") as f:
        f.write(html)
    print("wrote", page["slug"])
