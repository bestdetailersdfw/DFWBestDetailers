import { readFileSync } from 'node:fs';
// All business facts live here. Every text is [English, Spanish].
export const BIZ = {
  name: 'DFW Best Details',
  legal: 'DFW Best Details LLC',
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

import { SIZES, ADDONS, PRICE, PLAN, TIMES, DAYS_OFF, fits } from './prices.mjs';
export { SIZES, ADDONS, PLAN, TIMES, DAYS_OFF, fits };

// The two packs shown on the homepage, the pricing page and the booking page.
const un = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&h=480&q=70`;
export const DEEP = { name: ['Deep Interior Detail', 'Detallado interior profundo'], ask: ['How dirty is it?', '¿Qué tan sucio está?'],
  text: ['For heavy dirt and stains. Includes seat and carpet shampoo.', 'Para mucha suciedad y manchas. Incluye champú de asientos y alfombras.'] };
export const PACKS = [
  { key: 'interior', name: ['Interior Detail', 'Detallado interior'], tag: ['Interior only', 'Solo interior'], img: un('1771491237218-cbd4a707497e'),
    text: ['The whole cabin cleaned by hand: seats, carpets, surfaces, glass and the spots that are hard to reach.', 'Toda la cabina limpia a mano: asientos, alfombras, superficies, vidrios y los rincones difíciles.'], items: INTERIOR },
  { key: 'full', name: ['Interior + Exterior', 'Interior + Exterior'], tag: ['Full detail', 'Completo'], img: un('1608506375591-b90e1f955e4b'),
    text: ['Everything in the Interior Detail, plus a hand wash, wheels, outside glass and hand wax.', 'Todo el detallado interior, más lavado a mano, rines, vidrios exteriores y cera.'],
    items: [['Everything in Interior Detail', 'Todo el detallado interior'], ...EXTERIOR] },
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
    name: ['Interior Detail', 'Detallado interior'],
    short: ['Seats, carpets, dash, vents and glass, cleaned by hand.', 'Asientos, alfombras, tablero, rejillas y vidrios, limpios a mano.'],
    title: ['Mobile Interior Car Detailing in Dallas-Fort Worth', 'Detallado interior de autos a domicilio en Dallas-Fort Worth'],
    lead: ['Crumbs, dust, sticky cup holders and smudged glass, gone. We clean the cabin while you stay home or keep working.', 'Adiós a migajas, polvo, portavasos pegajosos y vidrios manchados. Limpiamos la cabina mientras sigues en casa o trabajando.'],
    groups: [[['What is included', 'Qué incluye'], INTERIOR]], deep: true,
    faqs: [
      [['Is shampoo included?', '¿Incluye champú?'], ['It comes with the Deep Interior Detail, from $199.97, which shampoos the seats and the carpets. The Interior Detail, from $159, does not include it.', 'Viene con el detallado interior profundo, desde $199.97, que incluye champú de asientos y alfombras. El detallado interior, desde $159, no lo incluye.']],
      [['How long does it take?', '¿Cuánto tarda?'], ['Plan on about 2 hours. The Deep Interior Detail takes longer, and the fabric will be damp afterward.', 'Calcula unas 2 horas. El detallado interior profundo tarda más y la tela queda húmeda.']],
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
    short: ['We come back every 4, 6 or 8 weeks for $139 a visit.', 'Volvemos cada 4, 6 u 8 semanas por $139 la visita.'],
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
  fit: { 'plan-4': ['For daily drivers, kids, pets and long commutes.', 'Para autos de diario, niños, mascotas y trayectos largos.'], 'plan-6': ['For most cars. Dirt never gets a real head start.', 'Para la mayoría. La suciedad no alcanza a acumularse.'], 'plan-8': ['For garage-kept cars and light use.', 'Para autos de cochera y poco uso.'] },
  visit: [
    [['Inside', 'Interior'], [['Seats, floors and trunk vacuumed', 'Aspirado de asientos, pisos y cajuela'], ['Dash, console and doors wiped down', 'Tablero, consola y puertas limpios'], ['Floor mats cleaned', 'Tapetes limpios'], ['Inside glass and mirrors', 'Vidrios y espejos interiores']]],
    [['Outside', 'Exterior'], [['Hand wash', 'Lavado a mano'], ['Wheels and tires cleaned', 'Rines y llantas limpios'], ['Outside glass and mirrors', 'Vidrios y espejos exteriores'], ['Door jambs wiped', 'Marcos de puertas limpios'], ['Quick coat of wax', 'Capa rápida de cera']]],
  ],
  faqs: [
    [['Is there a commitment?', '¿Hay compromiso?'], ['Yes, 1 year. That is what keeps the price at $139 a visit. We go over the terms with you before your first visit.', 'Sí, 1 año. Eso mantiene el precio en $139 la visita. Revisamos los términos contigo antes de tu primera visita.']],
    [['When do I pay?', '¿Cuándo pago?'], ['After each visit, once you have looked over the car. There is no deposit.', 'Después de cada visita, cuando ya revisaste el auto. No hay depósito.']],
    [['What if my car needs more than upkeep?', '¿Y si mi auto necesita más que mantenimiento?'], ['Stains, pet hair, shampoo and other add-ons have their own prices, and you approve them first. If the car has not been cleaned in a long time, we may suggest starting with a detail.', 'Manchas, pelo de mascota, champú y otros complementos tienen su propio precio y los apruebas antes. Si el auto lleva mucho sin limpiarse, quizá sugiramos empezar con un detallado.']],
    [['Is this the same as a detail?', '¿Es lo mismo que un detallado?'], ['No. It keeps a clean car clean. The Interior Detail goes further into the cabin, and the full detail adds a hand wax and more time outside.', 'No. Mantiene limpio un auto que ya está limpio. El detallado interior va más a fondo en la cabina, y el completo agrega cera a mano y más tiempo por fuera.']],
  ],
};

export const GIFTS = [
  { key: 'gift-deep-interior', price: 199, name: ['Deep Interior Detail', 'Detallado interior profundo'],
    text: ['The full inside clean, with seat and carpet shampoo.', 'La limpieza interior completa, con champú de asientos y alfombras.'] },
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
        ['Family SUV full of snacks, sports gear and school runs? The Deep Interior Detail shampoos the seats and the carpets, from $199.97.', '¿SUV familiar llena de snacks, equipo deportivo y viajes a la escuela? El detallado interior profundo incluye champú de asientos y alfombras, desde $199.97.']],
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

// Questions by topic. The FAQ page shows one topic at a time.
export const FAQ_GROUPS = [
  { name: ['Choosing a service', 'Elegir un servicio'], items: [
    [['Which service should I choose?', '¿Qué servicio elijo?'], ['Interior Detail for the cabin, Exterior Detail for the outside, and Full Detail for both. If the seats or carpets are stained, choose the Deep Interior Detail. If you are not sure, call us and describe the car.', 'Interior para la cabina, exterior para la parte de afuera y completo para ambos. Si los asientos o las alfombras tienen manchas, elige el interior profundo. Si no estás seguro, llámanos y describe el auto.']],
    [['Is mobile detailing as good as going to a shop?', '¿El servicio a domicilio es tan bueno como un taller?'], ['For cleaning, waxing and coating, yes. The work is done by hand either way. What changes is that nobody has to drop the car off, find a ride home or sit in a waiting room.', 'Para limpiar, encerar y proteger la pintura, sí. El trabajo se hace a mano en ambos casos. La diferencia es que nadie tiene que llevar el auto, buscar quien lo regrese ni esperar en una sala.']],
    [['How is this different from a car wash?', '¿En qué se diferencia de un autolavado?'], ['A tunnel wash takes a few minutes and cleans the outside with brushes. We spend hours on one car, by hand, and the Interior Detail reaches vents, crevices and door pockets that a quick vacuum skips.', 'Un túnel tarda unos minutos y limpia por fuera con cepillos. Nosotros dedicamos horas a un solo auto, a mano, y el detallado interior llega a rejillas, rincones y bolsillos que una aspirada rápida no toca.']],
    [['Will washing scratch my paint?', '¿El lavado puede rayar mi pintura?'], ['Swirl marks come from grit dragged across the paint. We foam the car first to loosen the dirt, then wash it by hand. If your paint is matte, wrapped or already damaged, tell us before we start.', 'Las marcas circulares salen de la tierra que se arrastra sobre la pintura. Primero aplicamos espuma para aflojar la suciedad y luego lavamos a mano. Si tu pintura es mate, tiene vinil o ya está dañada, avísanos antes de empezar.']],
    [['Do you detail trucks, SUVs and vans?', '¿Detallan camionetas, SUV y vans?'], ['Yes. Sedans, small and large SUVs, pickups and minivans each have their own price, and you see it when you choose your vehicle.', 'Sí. Sedanes, SUV chicas y grandes, pickups y minivans tienen su propio precio, y lo ves al elegir tu vehículo.']],
    [['Do you clean fleets and dealer lots?', '¿Limpian flotas y lotes de autos?'], ['Yes. We come to your location, once or on a schedule, and quote by the number and type of vehicles.', 'Sí. Vamos a tu ubicación, una vez o con regularidad, y cotizamos según la cantidad y el tipo de vehículos.']],
  ] },
  { name: ['Prices and payment', 'Precios y pago'], items: [
    [['How much does it cost?', '¿Cuánto cuesta?'], ['Exterior Detail from $125, Interior Detail from $159, Deep Interior Detail from $199.97, Full Detail from $225 and Ceramic Coating from $945. Price goes up with vehicle size and condition, and add-ons have their own prices. We confirm your exact price before work begins.', 'Detallado exterior desde $125, interior desde $159, interior profundo desde $199.97, completo desde $225 y cerámico desde $945. El precio sube según el tamaño y la condición, y los complementos tienen su propio precio. Confirmamos el precio exacto antes de empezar.']],
    [['Why is there a price range?', '¿Por qué hay un rango de precio?'], ['The first number is for a car in normal condition. Heavier dirt takes more time and moves the price toward the second number. You approve the exact price before we start.', 'El primer número es para un auto en condición normal. Si está más sucio, toma más tiempo y el precio se acerca al segundo. Tú apruebas el precio exacto antes de empezar.']],
    [['Can the price change once you arrive?', '¿Puede cambiar el precio cuando llegan?'], ['Only if the car needs something we did not know about, such as heavy pet hair or a stain. We show you, tell you the cost, and you decide. Nothing is added without your yes.', 'Solo si el auto necesita algo que no sabíamos, como mucho pelo de mascota o una mancha. Te lo mostramos, te decimos cuánto cuesta y tú decides. No agregamos nada sin tu aprobación.']],
    [['When do I pay?', '¿Cuándo pago?'], ['After the service, once you have looked over the car with us. There is no deposit. Gift cards are paid when you order them.', 'Después del servicio, cuando ya revisaste el auto con nosotros. No hay depósito. Las tarjetas de regalo se pagan al pedirlas.']],
    [['Is sales tax included?', '¿El precio incluye impuestos?'], ['No. Texas sales tax is added to the prices on this site. We tell you the total before we start.', 'No. A los precios de este sitio se les suma el impuesto sobre ventas de Texas. Te decimos el total antes de empezar.']],
    [['How much are the add-ons?', '¿Cuánto cuestan los complementos?'], ['Many start at $50, including ozone treatment, and seat or carpet shampoo with a Full Detail. The Deep Interior Detail already includes both shampoos. Pet hair removal is $40 to $80 and smoke odor treatment is $100 to $175. The add-ons page has the full list.', 'Muchos empiezan en $50, como el ozono y el champú de asientos o alfombras con un detallado completo. El interior profundo ya incluye los dos. Quitar pelo de mascota cuesta de $40 a $80 y el olor a humo de $100 a $175. La lista completa está en la página de complementos.']],
    [['Can I give a detail as a gift?', '¿Puedo regalar un detallado?'], ['Yes. Gift cards start at $199 for a Deep Interior Detail, $250 for a Full Detail and $945 for a Ceramic Coating.', 'Sí. Las tarjetas de regalo empiezan en $199 el interior profundo, $250 el completo y $945 el recubrimiento cerámico.']],
  ] },
  { name: ['Booking and the day', 'Reserva y día del servicio'], items: [
    [['Where do you detail my car?', '¿Dónde detallan mi auto?'], ['At your home or office, anywhere in the Dallas-Fort Worth area. Our van arrives with everything we need.', 'En tu casa u oficina, en cualquier parte del área de Dallas-Fort Worth. Nuestra camioneta llega con todo lo necesario.']],
    [['What are your hours?', '¿Cuál es su horario?'], ['Every day of the week, 8 AM to 6 PM. We can also work after hours by special request, so ask when you book.', 'Todos los días de la semana, de 8 AM a 6 PM. También trabajamos fuera de horario con solicitud especial; pregúntanos al reservar.']],
    [['How long does it take?', '¿Cuánto tarda?'], ['About 45 minutes for an Exterior Detail, 2 hours for an Interior Detail, 2.5 hours for a Full Detail and 6 hours for a Ceramic Coating.', 'Unos 45 minutos el exterior, 2 horas el interior, 2.5 horas el completo y 6 horas el recubrimiento cerámico.']],
    [['What happens on the day?', '¿Qué pasa el día del servicio?'], ['We call or text about 30 minutes before we arrive, walk around the car with you, do the work, then inspect it with you before we leave.', 'Llamamos o escribimos unos 30 minutos antes de llegar, revisamos el auto contigo, hacemos el trabajo y lo inspeccionamos contigo antes de irnos.']],
    [['Do I have to stay with the car?', '¿Tengo que quedarme con el auto?'], ['No. Meet us at the start to hand over the keys and at the end to check the work. In between, stay inside, work or rest.', 'No. Recíbenos al inicio para entregar las llaves y al final para revisar el trabajo. Mientras tanto, quédate en casa, trabaja o descansa.']],
    [['Can you come to my apartment or office?', '¿Pueden ir a mi apartamento u oficina?'], ['Often, yes. Ask the property first if a mobile detailer may work there, then tell us where the car will be parked.', 'Con frecuencia, sí. Pregunta primero a la administración si permiten un detallador móvil y luego dinos dónde estará el auto.']],
    [['How do I get the car ready?', '¿Cómo preparo el auto?'], ['Take out valuables, papers, toys and child seats. Park where every door can open, and keep the keys handy.', 'Saca objetos de valor, papeles, juguetes y sillas infantiles. Estaciona donde se puedan abrir todas las puertas y ten las llaves a la mano.']],
    [['What if it rains?', '¿Y si llueve?'], ['Interior work can go ahead if the car is under cover. For exterior work, we find another day with you.', 'El interior se puede hacer si el auto está bajo techo. Para el exterior, buscamos otro día contigo.']],
    [['Do you serve my city?', '¿Atienden mi ciudad?'], ['We cover more than 80 cities across Dallas-Fort Worth. See the full list on our areas page. If yours is missing, ask and we will confirm.', 'Atendemos más de 80 ciudades en Dallas-Fort Worth. Mira la lista completa en la página de zonas. Si falta la tuya, pregunta y te confirmamos.']],
  ] },
  { name: ['Ceramic coating', 'Recubrimiento cerámico'], items: [
    [['What does a ceramic coating do?', '¿Qué hace un recubrimiento cerámico?'], ['It bonds to the paint and forms a hard, glossy layer. Water, bugs, sap and bird droppings come off more easily, and the paint holds up better against the sun. It does not stop rock chips or door dings.', 'Se adhiere a la pintura y forma una capa dura y brillante. El agua, los insectos, la savia y el excremento de aves salen más fácil, y la pintura resiste mejor el sol. No evita golpes de piedra ni de puertas.']],
    [['Wax, sealant or ceramic?', '¿Cera, sellador o cerámico?'], ['Wax gives a warm shine and lasts weeks. A sealant lasts months. A ceramic coating is measured in years. Wax is already part of every Exterior Detail and Full Detail.', 'La cera da brillo y dura semanas. Un sellador dura meses. Un recubrimiento cerámico se mide en años. La cera ya está incluida en todo detallado exterior y completo.']],
    [['Is it worth it in Texas?', '¿Vale la pena en Texas?'], ['It makes sense if the car sits in the sun and you plan to keep it for a few years. If you sell or trade in soon, a hand wax a few times a year is the cheaper choice.', 'Tiene sentido si el auto pasa tiempo al sol y piensas conservarlo unos años. Si lo vas a vender o cambiar pronto, encerarlo a mano unas veces al año sale más barato.']],
    [['Can I use an automatic wash after a coating?', '¿Puedo usar un autolavado después del cerámico?'], ['Avoid the ones with brushes. They can still leave marks on a coated car. Hand washing keeps the finish looking its best.', 'Evita los que tienen cepillos. Pueden dejar marcas aunque el auto tenga recubrimiento. El lavado a mano conserva mejor el acabado.']],
  ] },
  { name: ['Car care', 'Cuidado del auto'], items: [
    [['How often should I get a detail?', '¿Cada cuánto conviene un detallado?'], ['For a daily driver, a Full Detail two or three times a year is a good start. With kids, pets or a long commute, a visit every 4 to 8 weeks keeps it from building up.', 'Para un auto de diario, un detallado completo dos o tres veces al año es un buen inicio. Con niños, mascotas o trayectos largos, una visita cada 4 a 8 semanas evita que se acumule.']],
    [['Can you remove pet hair?', '¿Quitan el pelo de mascota?'], ['Yes. It is an add-on from $40 to $80, depending on how much there is. Short, stiff hair woven into carpet takes the longest.', 'Sí. Es un complemento de $40 a $80 según la cantidad. El pelo corto y duro metido en la alfombra es el que más tarda.']],
    [['Can you get rid of smoke or bad smells?', '¿Quitan el olor a humo u otros olores?'], ['We clean what causes the smell first, then treat the air and fabric. Ozone treatment is $50 and smoke odor treatment is $100 to $175. Years of smoking may not come out completely, and we will tell you that up front.', 'Primero limpiamos lo que causa el olor y luego tratamos el aire y la tela. El ozono cuesta $50 y el tratamiento de humo de $100 a $175. Años de humo quizá no salgan del todo, y te lo decimos desde el inicio.']],
    [['Will every stain come out?', '¿Salen todas las manchas?'], ['No, and nobody honest will promise it. Fresh food and drink usually respond well. Dye, burns and old stains may only fade. Heavy stain work is $50 to $125, agreed before we start.', 'No, y nadie honesto te lo prometería. La comida y bebida recientes suelen salir bien. Los tintes, quemaduras y manchas viejas quizá solo se aclaren. El trabajo de manchas difíciles cuesta de $50 a $125, acordado antes de empezar.']],
    [['What should I do when something spills?', '¿Qué hago si se derrama algo?'], ['Lift off what you can, then blot with a clean towel. Do not scrub, because that pushes it deeper. For vomit or a large spill, call us the same day. That cleanup starts at $150.', 'Retira lo que puedas y seca con toques usando una toalla limpia. No talles, porque lo empujas más adentro. Si es vómito o un derrame grande, llámanos el mismo día. Esa limpieza empieza en $150.']],
    [['Can you clean jeans dye off light leather?', '¿Quitan la tinta de jeans del cuero claro?'], ['Often, if it is recent. Dye that has been there for months may only lighten. Skip bleach and rough sponges, which wear away the protective layer.', 'Con frecuencia, si es reciente. La que lleva meses quizá solo se aclare. Evita el cloro y las esponjas ásperas, que desgastan la capa protectora.']],
  ] },
  { name: ['Maintenance plan', 'Plan de mantenimiento'], items: [
    [['Do you have a maintenance plan?', '¿Tienen plan de mantenimiento?'], ['Yes. We come every 4, 6 or 8 weeks for $139 a visit, with a 1-year commitment.', 'Sí. Vamos cada 4, 6 u 8 semanas por $139 la visita, con compromiso de 1 año.']],
    [['What is included in each plan visit?', '¿Qué incluye cada visita del plan?'], ['Inside: vacuum, surfaces wiped down, floor mats and glass. Outside: hand wash, wheels and tires, glass, door jambs and a quick coat of wax.', 'Por dentro: aspirado, superficies, tapetes y vidrios. Por fuera: lavado a mano, rines y llantas, vidrios, marcos de puertas y una capa rápida de cera.']],
    [['How do I pay for the plan?', '¿Cómo pago el plan?'], ['Visit by visit, after each one. There is no deposit and nothing is charged when you sign up online.', 'Por visita, después de cada una. No hay depósito y no se cobra nada al inscribirte en línea.']],
    PLAN_TEXT.faqs[3],
  ] },
];
export const FAQS = FAQ_GROUPS.flatMap(g => g.items);

export const BRANDS = { tesla: 'Tesla', ram: 'Ram', mercedes: 'Mercedes', bmw: 'BMW', audi: 'Audi', porsche: 'Porsche', ferrari: 'Ferrari', lamborghini: 'Lamborghini' };
