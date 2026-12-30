import { readFileSync } from 'node:fs';
// All business facts live here. Every text is [English, Spanish].
export const BIZ = {
  name: 'DFW Best Details',
  site: 'https://www.dfwbestdetails.com',
  phone: '972-503-9812',
  tel: '+19725039812',
  google: 'https://share.google/mJrMFUknjAaJDFlF0',
};

const INTERIOR = [
  ['Floors, seats and trunk vacuumed', 'Aspirado de pisos, asientos y cajuela'],
  ['All interior surfaces wiped down', 'Limpieza de todas las superficies interiores'],
  ['Dash, door panels and pockets cleaned', 'Tablero, paneles y bolsillos de puertas limpios'],
  ['Cracks and crevices cleared', 'Limpieza de grietas y rincones'],
  ['Floor mats cleaned and dressed', 'Tapetes limpios y acondicionados'],
  ['Leather conditioned and protected', 'Cuero acondicionado y protegido'],
  ['Streak-free glass and mirrors', 'Vidrios y espejos sin rayas'],
  ['Air vents blown out and wiped', 'Rejillas de aire sopladas y limpias'],
  ['Light stains spot-treated', 'Manchas ligeras tratadas'],
];
const EXTERIOR = [
  ['Foam pre-wash and hand wash', 'Espuma y lavado a mano'],
  ['Wheels, tires and wheel wells cleaned', 'Rines, llantas y guardafangos limpios'],
  ['Outside glass and mirrors', 'Vidrios y espejos exteriores'],
  ['Door jambs cleaned', 'Marcos de puertas limpios'],
  ['Hand wax', 'Cera aplicada a mano'],
  ['Tires dressed', 'Llantas con brillo'],
];

import { SIZES, ADDONS, PRICE, PLAN, TIMES, DAYS_OFF } from './prices.mjs';
export { SIZES, ADDONS, PLAN, TIMES, DAYS_OFF };

// The two packs shown on the homepage, the pricing page and the booking page.
const un = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&h=480&q=70`;
export const PACKS = [
  { key: 'interior', name: ['Interior Deep Detail', 'Detallado interior profundo'], tag: ['Interior only', 'Solo interior'], img: un('1771491237218-cbd4a707497e'),
    text: ['The whole cabin cleaned by hand: seats, carpets, surfaces, glass and the spots that are hard to reach.', 'Toda la cabina limpia a mano: asientos, alfombras, superficies, vidrios y los rincones difíciles.'], items: INTERIOR },
  { key: 'full', name: ['Interior + Exterior', 'Interior + Exterior'], tag: ['Full detail', 'Completo'], img: un('1608506375591-b90e1f955e4b'),
    text: ['Everything in the Interior Deep Detail, plus a hand wash, wheels, outside glass and hand wax.', 'Todo el detallado interior, más lavado a mano, rines, vidrios exteriores y cera.'],
    items: [['Everything in Interior Deep Detail', 'Todo el detallado interior'], ...EXTERIOR] },
];

export const SERVICES = [
  {
    slug: 'full-detail', key: 'full', price: PRICE.full,
    name: ['Full Detail', 'Detallado completo'],
    short: ['Inside and out in one visit. The right choice if it has been a while.', 'Por dentro y por fuera en una sola visita. Ideal si ya pasó tiempo.'],
    title: ['Full Mobile Car Detail in Dallas-Fort Worth', 'Detallado completo a domicilio en Dallas-Fort Worth'],
    lead: ['The whole car, cabin and paint, reset in a single visit at your home or office.', 'Todo el auto, cabina y pintura, renovado en una sola visita en tu casa u oficina.'],
    groups: [[['Inside', 'Interior'], INTERIOR], [['Outside', 'Exterior'], EXTERIOR]], deep: true,
    faqs: [
      [['Full Detail or Exterior Detail?', '¿Detallado completo o exterior?'], ['An Exterior Detail covers only the outside: hand wash, wheels, door jambs and hand wax. A Full Detail adds the complete interior clean. If the cabin needs work too, choose the Full Detail.', 'El detallado exterior cubre solo la parte de afuera: lavado a mano, rines, marcos de puertas y cera. El completo agrega toda la limpieza interior. Si la cabina también lo necesita, elige el completo.']],
      [['How long does it take?', '¿Cuánto tarda?'], ['Plan on about 2.5 hours.', 'Calcula unas 2.5 horas.']],
    ],
  },
  {
    slug: 'interior-detail', key: 'interior', price: PRICE.interior,
    name: ['Interior Deep Detail', 'Detallado interior profundo'],
    short: ['Seats, carpets, dash, vents and glass, cleaned by hand.', 'Asientos, alfombras, tablero, rejillas y vidrios, limpios a mano.'],
    title: ['Mobile Interior Car Detailing in Dallas-Fort Worth', 'Detallado interior de autos a domicilio en Dallas-Fort Worth'],
    lead: ['Crumbs, dust, sticky cup holders and smudged glass, gone. We clean the cabin while you stay home or keep working.', 'Adiós a migajas, polvo, portavasos pegajosos y vidrios manchados. Limpiamos la cabina mientras sigues en casa o trabajando.'],
    groups: [[['What is included', 'Qué incluye'], INTERIOR]], deep: true,
    faqs: [
      [['Is shampoo included?', '¿Incluye champú?'], ['No. Seat shampoo and carpet shampoo are $50 each, so you only pay for them if your car needs them.', 'No. El champú de asientos y el de alfombras cuestan $50 cada uno, así que solo los pagas si tu auto los necesita.']],
      [['How long does it take?', '¿Cuánto tarda?'], ['Plan on about 2 hours.', 'Calcula unas 2 horas.']],
    ],
  },
  {
    slug: 'exterior-detail', key: 'exterior', price: PRICE.exterior,
    name: ['Exterior Detail', 'Detallado exterior'],
    short: ['Hand wash, wheels, door jambs and hand wax.', 'Lavado a mano, rines, marcos de puertas y cera a mano.'],
    title: ['Mobile Exterior Car Detailing in Dallas-Fort Worth', 'Detallado exterior de autos a domicilio en Dallas-Fort Worth'],
    lead: ['A careful hand wash and hand wax in your own driveway, not a trip through a tunnel wash.', 'Lavado y encerado a mano en tu propia entrada, sin pasar por un túnel de lavado.'],
    groups: [[['What is included', 'Qué incluye'], EXTERIOR]],
    extra: ['Add a 1-year ceramic coating for $25.', 'Agrega un recubrimiento cerámico de 1 año por $25.'],
    faqs: [
      [['Why hand wash?', '¿Por qué a mano?'], ['Automatic brushes can drag grit across the paint and leave swirl marks. A hand wash lifts the dirt off with far less contact.', 'Los cepillos automáticos pueden arrastrar tierra sobre la pintura y dejar marcas. El lavado a mano levanta la suciedad con mucho menos contacto.']],
      [['How long does it take?', '¿Cuánto tarda?'], ['Plan on about 45 minutes.', 'Calcula unos 45 minutos.']],
    ],
  },
  {
    slug: 'ceramic-coating', key: 'ceramic', price: PRICE.ceramic,
    name: ['Ceramic Coating', 'Recubrimiento cerámico'],
    short: ['Multi-year paint protection with a deep gloss.', 'Protección de pintura por varios años con brillo profundo.'],
    title: ['Mobile Ceramic Coating in Dallas-Fort Worth', 'Recubrimiento cerámico a domicilio en Dallas-Fort Worth'],
    lead: ['A protective layer that bonds to your paint and lasts for years, applied where you park.', 'Una capa protectora que se adhiere a la pintura y dura años, aplicada donde te estacionas.'],
    groups: [[['How it goes', 'Cómo funciona'], [
      ['We look over your vehicle and its paint', 'Revisamos tu vehículo y su pintura'],
      ['You get a clear price before any work begins', 'Recibes un precio claro antes de empezar'],
      ['We apply the coating at your home or office', 'Aplicamos el recubrimiento en tu casa u oficina'],
    ]]],
    faqs: [
      [['How is it different from wax?', '¿En qué se diferencia de la cera?'], ['Wax wears off in weeks. A ceramic coating bonds to the paint and is measured in years.', 'La cera se desgasta en semanas. El recubrimiento cerámico se adhiere a la pintura y dura años.']],
      [['How long does it take?', '¿Cuánto tarda?'], ['Plan on about 6 hours.', 'Calcula unas 6 horas.']],
    ],
  },
  {
    slug: 'fleet-detailing', key: 'fleet', price: null,
    name: ['Fleet and Dealership', 'Flotas y concesionarios'],
    short: ['Company vehicles, dealer lots, trade-ins and loaners.', 'Vehículos de empresa, lotes, autos usados y de préstamo.'],
    title: ['Fleet and Dealership Detailing in Dallas-Fort Worth', 'Detallado de flotas y concesionarios en Dallas-Fort Worth'],
    lead: ['We come to your lot or yard and clean the vehicles where they are parked, once or on a schedule.', 'Vamos a tu lote o patio y limpiamos los vehículos donde están, una vez o con un calendario.'],
    groups: [[['What we do', 'Qué hacemos'], [
      ['Hand wash, wax and tire dressing', 'Lavado a mano, cera y brillo en llantas'],
      ['Vacuum, wipe-down and windows', 'Aspirado, superficies y vidrios'],
      ['Carpet and seat shampoo', 'Champú de alfombras y asientos'],
      ['Stain, pet hair and odor removal', 'Manchas, pelo de mascota y olores'],
      ['Reconditioning for trade-ins', 'Reacondicionamiento de autos usados'],
      ['Clay bar, polish and ceramic coating', 'Clay bar, pulido y recubrimiento cerámico'],
    ]], [['Who it is for', 'Para quién es'], [
      ['Dealerships and used car lots', 'Concesionarios y lotes de autos usados'],
      ['Delivery vans and work trucks', 'Camionetas de reparto y de trabajo'],
      ['Loaner and executive cars', 'Autos de préstamo y ejecutivos'],
    ]]],
    faqs: [
      [['Do we have to bring the vehicles to you?', '¿Tenemos que llevar los vehículos?'], ['No. We work at your location. Tell us about parking, water and the hours that suit you.', 'No. Trabajamos en tu ubicación. Cuéntanos del estacionamiento, el agua y el horario que te conviene.']],
      [['Is there volume pricing?', '¿Hay precio por volumen?'], ['Yes. Tell us how many vehicles, what kind and how often, and we will quote the whole job.', 'Sí. Dinos cuántos vehículos, de qué tipo y con qué frecuencia, y cotizamos todo el trabajo.']],
      [['Can you come on a regular schedule?', '¿Pueden venir con regularidad?'], ['Yes. We agree on the days with you so the vehicles are not tied up when you need them.', 'Sí. Acordamos los días contigo para que los vehículos estén libres cuando los necesites.']],
    ],
  },
  {
    path: '/maintenance-plan', key: 'maintenance', price: PRICE.maintenance, per: true,
    name: ['Maintenance Plan', 'Plan de mantenimiento'],
    short: ['We come back every 1, 2 or 3 months for $139 a visit.', 'Volvemos cada 1, 2 o 3 meses por $139 la visita.'],
    lead: ['Every visit covers the inside and the outside. 1-year commitment, paid after each visit.', 'Cada visita cubre interior y exterior. Compromiso de 1 año, se paga después de cada visita.'], groups: [], faqs: [],
  },
  {
    slug: 'bio-cleaning', key: 'bio', price: PRICE.bio,
    name: ['Bio Cleaning', 'Limpieza biológica'],
    short: ['Vomit, food and drink spills, and the smell they leave.', 'Vómito, derrames de comida o bebida y el olor que dejan.'],
    title: ['Car Vomit and Spill Cleanup in Dallas-Fort Worth', 'Limpieza de vómito y derrames en autos en Dallas-Fort Worth'],
    lead: ['Spills soak into fabric and foam fast. Call us as soon as it happens and we will come to you.', 'Los derrames penetran rápido en la tela y la espuma. Llámanos en cuanto suceda y vamos contigo.'],
    groups: [[['What we clean', 'Qué limpiamos'], [
      ['Vomit', 'Vómito'], ['Fresh food spills', 'Derrames recientes de comida'], ['Fresh drink spills', 'Derrames recientes de bebida'],
    ]], [['What to do right now', 'Qué hacer ahora mismo'], [
      ['Remove everything you can see', 'Retira todo lo que puedas ver'],
      ['Blot. Do not rub it in', 'Seca con toques, sin frotar'],
      ['Call us so it does not sit', 'Llámanos para que no se quede ahí'],
    ]]],
    faqs: [
      [['Will an interior detail fix it?', '¿Lo arregla un detallado interior?'], ['Not on its own. This service targets one mess and what soaked in beneath it, where the smell comes from.', 'No por sí solo. Este servicio se enfoca en un derrame y en lo que penetró debajo, de donde viene el olor.']],
      [['How much is it?', '¿Cuánto cuesta?'], ['From $150. A fresh spill and an old one are different jobs, so we ask when it happened.', 'Desde $150. Un derrame reciente y uno viejo son trabajos distintos, por eso preguntamos cuándo pasó.']],
    ],
  },
];

export const PLAN_TEXT = {
  fit: { 'plan-1': ['For daily drivers, kids, pets and long commutes.', 'Para autos de diario, niños, mascotas y trayectos largos.'], 'plan-2': ['For most cars. Dirt never gets a real head start.', 'Para la mayoría. La suciedad no alcanza a acumularse.'], 'plan-3': ['For garage-kept cars and light use.', 'Para autos de cochera y poco uso.'] },
  visit: [
    [['Inside', 'Interior'], [['Seats, floors and trunk vacuumed', 'Aspirado de asientos, pisos y cajuela'], ['Dash, console and doors wiped down', 'Tablero, consola y puertas limpios'], ['Floor mats cleaned', 'Tapetes limpios'], ['Inside glass and mirrors', 'Vidrios y espejos interiores']]],
    [['Outside', 'Exterior'], [['Hand wash', 'Lavado a mano'], ['Wheels and tires cleaned', 'Rines y llantas limpios'], ['Outside glass and mirrors', 'Vidrios y espejos exteriores'], ['Door jambs wiped', 'Marcos de puertas limpios'], ['Quick coat of wax', 'Capa rápida de cera']]],
  ],
  faqs: [
    [['Is there a commitment?', '¿Hay compromiso?'], ['Yes, 1 year. That is what keeps the price at $139 a visit. We go over the terms with you before your first visit.', 'Sí, 1 año. Eso mantiene el precio en $139 la visita. Revisamos los términos contigo antes de tu primera visita.']],
    [['When do I pay?', '¿Cuándo pago?'], ['After each visit, once you have looked over the car. There is no deposit.', 'Después de cada visita, cuando ya revisaste el auto. No hay depósito.']],
    [['What if my car needs more than upkeep?', '¿Y si mi auto necesita más que mantenimiento?'], ['Stains, pet hair, shampoo and other add-ons have their own prices, and you approve them first. If the car has not been cleaned in a long time, we may suggest starting with a detail.', 'Manchas, pelo de mascota, champú y otros complementos tienen su propio precio y los apruebas antes. Si el auto lleva mucho sin limpiarse, quizá sugiramos empezar con un detallado.']],
    [['Is this the same as a detail?', '¿Es lo mismo que un detallado?'], ['No. It keeps a clean car clean. The Interior Deep Detail goes further into the cabin, and the full detail adds a hand wax and more time outside.', 'No. Mantiene limpio un auto que ya está limpio. El detallado interior va más a fondo en la cabina, y el completo agrega cera a mano y más tiempo por fuera.']],
  ],
};

export const GIFTS = [
  { key: 'gift-deep-interior', price: 199, name: ['Interior Deep Detail', 'Detallado interior profundo'],
    text: ['The full inside clean: vacuum, every surface, vents, glass and leather.', 'La limpieza interior completa: aspirado, superficies, rejillas, vidrios y cuero.'] },
  { key: 'gift-full', price: 250, name: ['Full Detail', 'Detallado completo'],
    text: ['Inside and out in one visit: interior clean, hand wash, wheels and hand wax.', 'Por dentro y por fuera en una visita: limpieza interior, lavado a mano, rines y cera.'] },
  { key: 'gift-ceramic', price: 945, name: ['Ceramic Coating', 'Recubrimiento cerámico'],
    text: ['Multi-year paint protection with a deep gloss, for someone who loves their car.', 'Protección de pintura por varios años con brillo profundo, para quien ama su auto.'] },
];

export const CITIES = [
  { slug: 'dallas-tx', main: true, lat: 32.777, lng: -96.797, county: 'Dallas County', pick: 'full', name: 'Dallas', areas: 'Downtown, Uptown, Oak Lawn, Lakewood, Lake Highlands, Preston Hollow, Oak Cliff, Far North Dallas',
    p: [['In Dallas the car often lives in a garage at work and on the street or in a shared lot at home. Tell us where it will be parked and we will work out the best place to do the job.', 'En Dallas el auto suele estar en un estacionamiento en el trabajo y en la calle o en un lote compartido en casa. Dinos dónde estará y vemos el mejor lugar para hacer el trabajo.'],
        ['Parked under the big oaks around Lakewood and Preston Hollow? Pollen and sap are easier to remove early, so do not let them bake on.', '¿Lo estacionas bajo los robles de Lakewood o Preston Hollow? El polen y la savia se quitan mejor pronto, antes de que se peguen con el sol.']],
    q: [['Can you detail my car at an apartment or office?', '¿Pueden detallar mi auto en un apartamento u oficina?'], ['Often, yes. Check that your building allows it and tell us about the parking when you ask for your quote.', 'Con frecuencia, sí. Confirma que tu edificio lo permita y cuéntanos del estacionamiento al pedir tu cotización.']] },
  { slug: 'fort-worth-tx', main: true, lat: 32.755, lng: -97.331, county: 'Tarrant County', pick: 'full', name: 'Fort Worth', areas: 'Downtown, West 7th, TCU and Westcliff, Arlington Heights, Ridglea, Alliance, Tanglewood, Wedgwood',
    p: [['Fort Worth drives a lot of trucks and SUVs, and they work hard. We clean the cab, the floor mats and the door jambs where dust from job sites and back roads settles.', 'En Fort Worth hay muchas camionetas y SUV que trabajan duro. Limpiamos la cabina, los tapetes y los marcos de puertas, donde se junta el polvo de obras y caminos.'],
        ['Commuting on I-35W or the Chisholm Trail Parkway leaves bugs and road film on the front end. A hand wash and wax makes the next round easier to clean.', 'Manejar por la I-35W o Chisholm Trail Parkway deja insectos y suciedad en el frente. Un lavado a mano con cera facilita la siguiente limpieza.']],
    q: [['Do you detail trucks?', '¿Detallan camionetas?'], ['Yes. Choose truck when you ask for your quote and mention a crew cab or a dirty bed so the price is right the first time.', 'Sí. Elige camioneta al pedir tu cotización y menciona si es doble cabina o si la caja está sucia, para darte el precio correcto desde el inicio.']] },
  { slug: 'plano-tx', main: true, lat: 33.02, lng: -96.699, county: 'Collin County', pick: 'interior', name: 'Plano', areas: 'Legacy West, Downtown Plano, Willow Bend, Deerfield, Kings Ridge, West Plano, East Plano',
    p: [['Many Plano customers would rather have the car done during the workday. If your office around Legacy allows it, we can detail it while you are at your desk.', 'Muchas personas en Plano prefieren que el auto se haga en horario de trabajo. Si tu oficina en la zona de Legacy lo permite, lo detallamos mientras trabajas.'],
        ['Family SUV full of snacks, sports gear and school runs? Add seat or carpet shampoo to your detail for $50 each.', '¿SUV familiar llena de snacks, equipo deportivo y viajes a la escuela? Agrega champú de asientos o alfombras por $50 cada uno.']],
    q: [['Do I need to be there?', '¿Tengo que estar presente?'], ['We walk around the car with you before and after, so plan to meet us at the start and the finish.', 'Revisamos el auto contigo antes y después, así que planea recibirnos al inicio y al final.']] },
  { slug: 'frisco-tx', main: true, lat: 33.151, lng: -96.824, county: 'Collin and Denton counties', pick: 'ceramic', name: 'Frisco', areas: 'The Star, Frisco Square, Starwood, Phillips Creek Ranch, Newman Village, Richwoods, Stonebriar',
    p: [['Frisco is still building, and construction dust finds its way onto every car nearby. A maintenance plan keeps it from building up between full details.', 'Frisco sigue creciendo, y el polvo de las obras llega a todos los autos. Un plan de mantenimiento evita que se acumule entre detallados.'],
        ['New car? Coating the paint early protects the finish while it is in its best shape. We look the car over and price it before we start.', '¿Auto nuevo? Proteger la pintura desde el principio cuida el acabado en su mejor momento. Revisamos el auto y damos el precio antes de empezar.']],
    q: [['Is ceramic coating worth it on a new car?', '¿Vale la pena el cerámico en un auto nuevo?'], ['It makes the most sense if you plan to keep the car and care about the finish. If you trade in often, a regular exterior detail with hand wax may be enough.', 'Tiene más sentido si piensas conservar el auto y te importa el acabado. Si lo cambias seguido, un detallado exterior con cera puede ser suficiente.']] },
  { slug: 'mckinney-tx', main: true, lat: 33.198, lng: -96.615, county: 'Collin County', pick: 'exterior', name: 'McKinney', areas: 'Historic Downtown, Stonebridge Ranch, Craig Ranch, Adriatica, Tucker Hill, Eldorado, Trinity Falls',
    p: [['From Stonebridge Ranch to Trinity Falls, most homes here have a driveway, which is all we need to get to work.', 'De Stonebridge Ranch a Trinity Falls, la mayoría de las casas tienen entrada para autos, y eso es todo lo que necesitamos.'],
        ['If you commute down US-75, the front bumper and windshield take the worst of it. Exterior details include the wheels, the door jambs and a hand wax.', 'Si bajas por la US-75, el frente y el parabrisas se llevan lo peor. El detallado exterior incluye rines, marcos de puertas y cera a mano.']],
    q: [['Can you do two cars in one visit?', '¿Pueden hacer dos autos en una visita?'], ['Ask us. Put both vehicles in the notes and we will quote them together and plan the time.', 'Pregúntanos. Anota ambos vehículos y los cotizamos juntos y planeamos el tiempo.']] },
  { slug: 'arlington-tx', main: true, lat: 32.736, lng: -97.108, county: 'Tarrant County', pick: 'interior', name: 'Arlington', areas: 'Entertainment District, Downtown and UTA, Viridian, Interlochen, Dalworthington Gardens area, Southeast Arlington',
    p: [['Game days, theme parks and long lines in the Texas sun are hard on an interior. We clear out the crumbs, the sunscreen smears and the spilled drinks.', 'Los días de juego, los parques y las filas bajo el sol de Texas maltratan el interior. Quitamos migajas, manchas de bloqueador y bebidas derramadas.'],
        ['Someone got sick on the way home? That is our Bio Cleaning service. Call right away, because the sooner we clean it, the less soaks in.', '¿Alguien se sintió mal de regreso a casa? Para eso está la limpieza biológica. Llama de inmediato: entre más pronto, menos penetra.']],
    q: [['Can you get a spill out of my seats?', '¿Pueden quitar un derrame de mis asientos?'], ['Tell us what spilled and when. Fresh spills give us the best chance, and we will be honest about what will and will not come out.', 'Dinos qué se derramó y cuándo. Los derrames recientes son los más fáciles, y seremos honestos sobre lo que sale y lo que no.']] },
];

// Every other city has its own hand-written line in cities.txt.
for (const line of readFileSync(new URL('./cities.txt', import.meta.url), 'utf8').trim().split('\n')) {
  const [name, lat, lng, county, pick, areas, a1, b1, a2, b2, q1, q2, x1, x2] = line.split('|');
  CITIES.push({ slug: name.toLowerCase().replace(/ /g, '-') + '-tx', name, lat: +lat, lng: +lng, county, pick, areas, p: [[a1, b1], [a2, b2]], q: [[q1, q2], [x1, x2]] });
}
export const nearby = c => CITIES.filter(x => x !== c).map(x => [Math.hypot(x.lat - c.lat, (x.lng - c.lng) * 0.84), x]).sort((a, b) => a[0] - b[0]).slice(0, 6).map(x => x[1]);

export const FAQS = [
  [['Where do you detail my car?', '¿Dónde detallan mi auto?'], ['At your home or office, anywhere in the Dallas-Fort Worth area. Our van arrives with everything we need.', 'En tu casa u oficina, en cualquier parte del área de Dallas-Fort Worth. Nuestra camioneta llega con todo lo necesario.']],
  [['What are your hours?', '¿Cuál es su horario?'], ['Every day of the week, 8 AM to 6 PM. We can also work after hours by special request, so ask when you book.', 'Todos los días de la semana, de 8 AM a 6 PM. También trabajamos fuera de horario con solicitud especial; pregúntanos al reservar.']],
  [['How much does it cost?', '¿Cuánto cuesta?'], ['Exterior Detail from $125, Interior Deep Detail from $199, Full Detail from $249 and Ceramic Coating from $599. Price goes up with vehicle size and condition, and add-ons have their own prices. We confirm your exact price before work begins.', 'Detallado exterior desde $125, interior profundo desde $199, completo desde $249 y cerámico desde $599. El precio sube según el tamaño y la condición, y los complementos tienen su propio precio. Confirmamos el precio exacto antes de empezar.']],
  [['Which service should I choose?', '¿Qué servicio elijo?'], ['Interior Deep Detail for the cabin, Exterior Detail for the outside, and Full Detail for both. If you are not sure, call us and describe the car.', 'Interior para la cabina, exterior para la parte de afuera y completo para ambos. Si no estás seguro, llámanos y describe el auto.']],
  [['How long does it take?', '¿Cuánto tarda?'], ['About 45 minutes for an Exterior Detail, 2 hours for an Interior Deep Detail, 2.5 hours for a Full Detail and 6 hours for a Ceramic Coating.', 'Unos 45 minutos el exterior, 2 horas el interior, 2.5 horas el completo y 6 horas el recubrimiento cerámico.']],
  [['Why is there a price range?', '¿Por qué hay un rango de precio?'], ['The first number is for a car in normal condition. Heavier dirt takes more time and moves the price toward the second number. You approve the exact price before we start.', 'El primer número es para un auto en condición normal. Si está más sucio, toma más tiempo y el precio se acerca al segundo. Tú apruebas el precio exacto antes de empezar.']],
  [['What happens on the day?', '¿Qué pasa el día del servicio?'], ['We call or text about 30 minutes before we arrive, walk around the car with you, do the work, then inspect it with you before we leave.', 'Llamamos o escribimos unos 30 minutos antes de llegar, revisamos el auto contigo, hacemos el trabajo y lo inspeccionamos contigo antes de irnos.']],
  [['Do you serve my city?', '¿Atienden mi ciudad?'], ['We cover more than 80 cities across Dallas-Fort Worth. See the full list on our areas page. If yours is missing, ask and we will confirm.', 'Atendemos más de 80 ciudades en Dallas-Fort Worth. Mira la lista completa en la página de zonas. Si falta la tuya, pregunta y te confirmamos.']],
  [['When do I pay?', '¿Cuándo pago?'], ['After the service, once you have looked over the car with us. There is no deposit. Gift cards are paid when you order them.', 'Después del servicio, cuando ya revisaste el auto con nosotros. No hay depósito. Las tarjetas de regalo se pagan al pedirlas.']],
  [['Do you clean fleets and dealer lots?', '¿Limpian flotas y lotes de autos?'], ['Yes. We come to your location, once or on a schedule, and quote by the number and type of vehicles.', 'Sí. Vamos a tu ubicación, una vez o con regularidad, y cotizamos según la cantidad y el tipo de vehículos.']],
  [['Do you have a maintenance plan?', '¿Tienen plan de mantenimiento?'], ['Yes. We come every month, every 2 months or every 3 months for $139 a visit, with a 1-year commitment.', 'Sí. Vamos cada mes, cada 2 meses o cada 3 meses por $139 la visita, con compromiso de 1 año.']],
  [['Can I give a detail as a gift?', '¿Puedo regalar un detallado?'], ['Yes. Gift cards start at $199 for an Interior Deep Detail, $250 for a Full Detail and $945 for a Ceramic Coating.', 'Sí. Las tarjetas de regalo empiezan en $199 el interior profundo, $250 el completo y $945 el recubrimiento cerámico.']],
];

export const BRANDS = { tesla: 'Tesla', ram: 'Ram', mercedes: 'Mercedes', bmw: 'BMW', audi: 'Audi', porsche: 'Porsche', ferrari: 'Ferrari', lamborghini: 'Lamborghini' };
