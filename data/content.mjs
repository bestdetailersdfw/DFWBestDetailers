import { readFileSync } from 'node:fs';
// All business facts live here. Every text is [English, Spanish].
export const BIZ = {
  name: 'DFW Best Details',
  site: 'https://www.dfwbestdetails.com',
  phone: '972-503-9812',
  tel: '+19725039812',
  google: 'https://share.google/mJrMFUknjAaJDFlF0',
};

import { SIZES, ADDONS, PRICE, PACKS, TIMES, DAYS_OFF } from './prices.mjs';
export { SIZES, ADDONS, PACKS, TIMES, DAYS_OFF };

export const PACK_TEXT = {
  maintenance: { fit: ['For a car that is already in good shape.', 'Para un auto que ya está en buen estado.'], plus: null,
    items: [['Vacuum, floor mats and trunk', 'Aspirado, tapetes y cajuela'], ['Surfaces, glass and door jambs', 'Superficies, vidrios y marcos de puertas'], ['Minor stains', 'Manchas menores'], ['Quick hand wash and wax', 'Lavado rápido a mano y cera'], ['Rims and tires cleaned', 'Rines y llantas limpios']] },
  gold: { fit: ['The one we suggest for most cars.', 'El que sugerimos para la mayoría.'], plus: ['Everything in Full Maintenance, plus:', 'Todo lo del Mantenimiento completo, más:'],
    items: [['A second vacuum pass', 'Segunda pasada de aspirado'], ['Stains spot-treated', 'Tratamiento de manchas'], ['Plastic protected, leather conditioned', 'Plástico protegido y cuero acondicionado'], ['Air vents blown out', 'Rejillas de aire sopladas'], ['Full hand wash and wheel wells', 'Lavado completo a mano y guardafangos'], ['Spot polish', 'Pulido por zonas']] },
  'interior-maintenance': { fit: ['A regular clean for a cabin in decent shape.', 'Limpieza regular para una cabina en buen estado.'], plus: null,
    items: [['Complete vacuum', 'Aspirado completo'], ['Every surface wiped down', 'Todas las superficies limpias'], ['Stains spot-treated', 'Tratamiento de manchas'], ['Windows and mirrors', 'Vidrios y espejos'], ['Floor mats cleaned and dressed', 'Tapetes limpios y con brillo'], ['Trunk', 'Cajuela']] },
  'deep-shampoo': { fit: ['For stains, kids, pets and long commutes.', 'Para manchas, niños, mascotas y mucho uso.'], plus: ['Everything in Interior Maintenance, plus:', 'Todo lo del Mantenimiento interior, más:'],
    items: [['All seats and carpets shampooed', 'Champú en asientos y alfombras'], ['Stains extracted', 'Extracción de manchas'], ['A second vacuum pass', 'Segunda pasada de aspirado'], ['Plastic cleaned and protected', 'Plástico limpio y protegido'], ['Leather conditioned, vents blown out', 'Cuero acondicionado y rejillas sopladas']] },
  'mold-reset': { fit: ['For a car that got wet and stayed wet.', 'Para un auto que se mojó y no se secó.'], plus: null,
    items: [['Mold treatment', 'Tratamiento de moho'], ['Seats, carpets and seatbelts shampooed', 'Champú en asientos, alfombras y cinturones'], ['Ozone odor treatment', 'Tratamiento de olor con ozono'], ['Surfaces disinfected', 'Superficies desinfectadas'], ['Two vacuum passes', 'Doble aspirado'], ['Stains spot-treated', 'Tratamiento de manchas'], ['Glass and plastic', 'Vidrios y plásticos'], ['Floor mats and trunk', 'Tapetes y cajuela']] },
  'exterior-maintenance': { fit: ['Clean, shiny and protected.', 'Limpio, brillante y protegido.'], plus: null,
    items: [['Full hand wash', 'Lavado completo a mano'], ['Polish on up to 5 spots', 'Pulido en hasta 5 puntos'], ['Wheel wells', 'Guardafangos'], ['Rims and tires', 'Rines y llantas'], ['Windows and mirrors', 'Vidrios y espejos'], ['Wax', 'Cera']] },
  'wax-buff': { fit: ['For paint that feels rough or looks dull.', 'Para pintura áspera u opaca.'], plus: ['Everything in Exterior Maintenance, with:', 'Todo lo del Mantenimiento exterior, con:'],
    items: [['Clay bar on the paint', 'Clay bar en la pintura'], ['Paint enhancement polish instead of spots', 'Pulido de toda la pintura, no solo por puntos'], ['Our best wax', 'Nuestra mejor cera']] },
  'exterior-ceramic': { fit: ['The longest protection we offer.', 'La protección más duradera que ofrecemos.'], plus: null,
    items: [['Full exterior detail first', 'Detallado exterior completo primero'], ['9H or 10H ceramic coating', 'Recubrimiento cerámico 9H o 10H'], ['5 to 10 years of protection', 'De 5 a 10 años de protección'], ['Deep gloss', 'Brillo profundo'], ['Water and dirt slide off', 'El agua y la suciedad resbalan'], ['Done the same day', 'Listo el mismo día']] },
  '5-year': { fit: ['Strong protection for a daily driver.', 'Buena protección para el auto de diario.'], plus: null,
    items: [['9H coating', 'Recubrimiento 9H'], ['Rated for 5 years', 'Duración de 5 años'], ['Deep gloss', 'Brillo profundo'], ['Water beads and runs off', 'El agua forma gotas y resbala']] },
  '10-year': { fit: ['For a car you plan to keep.', 'Para un auto que piensas conservar.'], plus: null,
    items: [['10H coating, our hardest', 'Recubrimiento 10H, el más duro'], ['Rated for 10 years', 'Duración de 10 años'], ['Our highest gloss', 'Nuestro mayor brillo'], ['Our strongest water beading', 'Nuestro mejor efecto repelente al agua']] },
  industrial: { fit: ['For work trucks and equipment.', 'Para camionetas de trabajo y equipo.'], plus: null,
    items: [['Slows fading and oxidation', 'Retrasa la decoloración y la oxidación'], ['Resists chemicals and abrasion', 'Resiste químicos y abrasión'], ['Rated for 10 years', 'Duración de 10 años']] },
  masterpiece: { fit: ['For paint that has lost its shine.', 'Para pintura que perdió su brillo.'], plus: ['Everything in Gold Premium, plus:', 'Todo lo del Gold Premium, más:'],
    items: [['Clay bar on the paint', 'Clay bar en la pintura'], ['Paint enhancement polish', 'Pulido para realzar la pintura'], ['Trim and tires dressed', 'Molduras y llantas acondicionadas']] },
};
// Comparison table: true = included, false = not included, text = how much.
const twice = ['Twice', 'Doble'], mats = ['Cleaned and dressed', 'Limpios y con brillo'];
export const PACK_TABLE = [
  [['Inside', 'Interior'], [
    [['Vacuum, with trunk', 'Aspirado, con cajuela'], ['Once', 'Sencillo'], twice, twice],
    [['Surfaces wiped down', 'Superficies limpias'], true, true, true],
    [['Glass and mirrors', 'Vidrios y espejos'], true, true, true],
    [['Door jambs', 'Marcos de puertas'], true, true, true],
    [['Floor mats', 'Tapetes'], ['Cleaned', 'Limpios'], mats, mats],
    [['Stains', 'Manchas'], ['Minor', 'Menores'], ['Spot-treated', 'Tratadas'], ['Spot-treated', 'Tratadas']],
    [['Plastic protected', 'Plástico protegido'], false, true, true],
    [['Leather care', 'Cuidado del cuero'], false, true, true],
    [['Air vents blown out', 'Rejillas sopladas'], false, true, true],
  ]],
  [['Outside', 'Exterior'], [
    [['Hand wash', 'Lavado a mano'], ['Quick', 'Rápido'], ['Full', 'Completo'], ['Full', 'Completo']],
    [['Rims and tires', 'Rines y llantas'], true, true, true],
    [['Wax', 'Cera'], true, true, true],
    [['Wheel wells', 'Guardafangos'], false, true, true],
    [['Polish', 'Pulido'], false, ['Spots', 'Por zonas'], ['Paint enhancement', 'Realce de pintura']],
    [['Clay bar', 'Clay bar'], false, false, true],
    [['Trim, tires dressed', 'Brillo en llantas'], false, false, true],
  ]],
];

export const SERVICES = [
  {
    slug: 'full-detail', key: 'full', 
    name: ['Full Detail', 'Detallado completo'],
    short: ['Inside and out in one visit. Three packages to choose from.', 'Por dentro y por fuera en una sola visita. Tres paquetes para elegir.'],
    title: ['Full Mobile Car Detail in Dallas-Fort Worth', 'Detallado completo a domicilio en Dallas-Fort Worth'],
    lead: ['The whole car, cabin and paint, reset in a single visit at your home or office.', 'Todo el auto, cabina y pintura, renovado en una sola visita en tu casa u oficina.'],
    groups: [],
    faqs: [
      [['Full Detail or Exterior Detail?', '¿Detallado completo o exterior?'], ['An Exterior Detail covers only the outside. A Full Detail cleans the cabin too. If both need work, choose the Full Detail.', 'El exterior cubre solo la parte de afuera. El completo también limpia la cabina. Si ambas partes lo necesitan, elige el completo.']],
      [['Which package should I pick?', '¿Qué paquete elijo?'], ['Full Maintenance if the car is cleaned often. Gold Premium if it has been a while. Masterpiece if the paint feels rough or looks dull.', 'Mantenimiento completo si lo limpias seguido. Gold Premium si ya pasó tiempo. Masterpiece si la pintura se siente áspera u opaca.']],
      [['Will the polish remove scratches?', '¿El pulido quita rayones?'], ['It can soften light marks and bring back gloss. Deep scratches stay, and we will show you which ones before we start.', 'Puede suavizar marcas leves y recuperar brillo. Los rayones profundos se quedan, y te mostramos cuáles antes de empezar.']],
      [['How long does it take?', '¿Cuánto tarda?'], ['About 2.5 hours for Gold Premium. We tell you the time for the other two with your price.', 'Unas 2.5 horas el Gold Premium. Te decimos el tiempo de los otros dos junto con tu precio.']],
    ],
  },
  {
    slug: 'interior-detail', key: 'interior', 
    name: ['Interior Detail', 'Detallado interior'],
    short: ['Regular upkeep, a deep shampoo or a mold reset.', 'Mantenimiento, champú profundo o eliminación de moho.'],
    title: ['Mobile Interior Car Detailing in Dallas-Fort Worth', 'Detallado interior de autos a domicilio en Dallas-Fort Worth'],
    lead: ['Crumbs, dust, sticky cup holders and smudged glass, gone. We clean the cabin while you stay home or keep working.', 'Adiós a migajas, polvo, portavasos pegajosos y vidrios manchados. Limpiamos la cabina mientras sigues en casa o trabajando.'],
    groups: [],
    faqs: [
      [['Which package includes shampoo?', '¿Qué paquete incluye champú?'], ['Deep Shampoo and Mold Reset both include the seats and carpets. With Interior Maintenance you can add either one for $50.', 'Champú profundo y Eliminación de moho incluyen asientos y alfombras. Con Mantenimiento interior puedes agregar cualquiera por $50.']],
      [['Will mold come back?', '¿Puede volver el moho?'], ['It can if water still gets in. Fix the leak first, or tell us about it so we can plan the timing.', 'Sí, si sigue entrando agua. Repara primero la fuga, o cuéntanos para planear el momento.']],
      [['How long does it take?', '¿Cuánto tarda?'], ['About 2 hours for a cabin in normal shape. Shampoo and mold work take longer, and we tell you how long with your price.', 'Unas 2 horas para una cabina en estado normal. El champú y el moho toman más, y te decimos cuánto junto con tu precio.']],
    ],
  },
  {
    slug: 'exterior-detail', key: 'exterior', 
    name: ['Exterior Detail', 'Detallado exterior'],
    short: ['Hand wash and wax, a full polish, or a coating.', 'Lavado y cera a mano, pulido completo o recubrimiento.'],
    title: ['Mobile Exterior Car Detailing in Dallas-Fort Worth', 'Detallado exterior de autos a domicilio en Dallas-Fort Worth'],
    lead: ['A careful hand wash and hand wax in your own driveway, not a trip through a tunnel wash.', 'Lavado y encerado a mano en tu propia entrada, sin pasar por un túnel de lavado.'],
    groups: [],
    extra: ['Add a 1-year ceramic coating for $25.', 'Agrega un recubrimiento cerámico de 1 año por $25.'],
    faqs: [
      [['Why hand wash?', '¿Por qué a mano?'], ['Automatic brushes can drag grit across the paint and leave swirl marks. A hand wash lifts the dirt off with far less contact.', 'Los cepillos automáticos pueden arrastrar tierra sobre la pintura y dejar marcas. El lavado a mano levanta la suciedad con mucho menos contacto.']],
      [['How long does it take?', '¿Cuánto tarda?'], ['It depends on the package. A wash and wax is the quickest, and polishing or coating takes longer. We tell you how long with your price.', 'Depende del paquete. El lavado con cera es lo más rápido, y el pulido o el recubrimiento toman más. Te decimos cuánto junto con tu precio.']],
    ],
  },
  {
    slug: 'ceramic-coating', key: 'ceramic', 
    name: ['Ceramic Coating', 'Recubrimiento cerámico'],
    short: ['Multi-year paint protection with a deep gloss.', 'Protección de pintura por varios años con brillo profundo.'],
    title: ['Mobile Ceramic Coating in Dallas-Fort Worth', 'Recubrimiento cerámico a domicilio en Dallas-Fort Worth'],
    lead: ['A protective layer that bonds to your paint and lasts for years, applied where you park.', 'Una capa protectora que se adhiere a la pintura y dura años, aplicada donde te estacionas.'],
    groups: [[['How it goes', 'Cómo funciona'], [
      ['We look over your vehicle and its paint', 'Revisamos tu vehículo y su pintura'],
      ['We wash it and prepare the paint', 'Lo lavamos y preparamos la pintura'],
      ['We apply the coating at your home or office', 'Aplicamos el recubrimiento en tu casa u oficina'],
    ]], [['What it helps with', 'En qué ayuda'], [
      ['Bird droppings, bugs, tar and sap come off easier', 'Excremento de aves, insectos, brea y savia salen más fácil'],
      ['Sun fading slows down', 'La decoloración por el sol es más lenta'],
      ['Washing takes less time', 'Lavar toma menos tiempo'],
      ['Glass, wheels and trim can be coated too', 'También se pueden recubrir vidrios, rines y molduras'],
    ]]],
    faqs: [
      [['How is it different from wax?', '¿En qué se diferencia de la cera?'], ['Wax wears off in weeks. A ceramic coating bonds to the paint and is measured in years.', 'La cera se desgasta en semanas. El recubrimiento cerámico se adhiere a la pintura y dura años.']],
      [['How long does it take?', '¿Cuánto tarda?'], ['Plan on about 6 hours.', 'Calcula unas 6 horas.']],
      [['Does it stop scratches and rock chips?', '¿Evita rayones y golpes de piedras?'], ['No. It helps against light marks from washing, but a rock or a key will still get through.', 'No. Ayuda contra marcas leves del lavado, pero una piedra o una llave sí dañan la pintura.']],
      [['Do I still need to wax?', '¿Todavía necesito cera?'], ['No. Wash it by hand regularly and stay out of tunnel washes, which leave swirl marks in the coating.', 'No. Lávalo a mano con regularidad y evita los túneles de lavado, que dejan marcas en el recubrimiento.']],
      [['My paint has swirls. Can it be coated?', 'Mi pintura tiene marcas. ¿Se puede recubrir?'], ['Yes, but polish first. A coating locks in whatever is under it. We look at the paint and tell you what it needs.', 'Sí, pero primero se pule. El recubrimiento sella lo que haya debajo. Revisamos la pintura y te decimos qué necesita.']],
    ],
  },
  {
    slug: 'fleet-detailing', key: 'fleet',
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
    slug: 'maintenance-wash', key: 'maintenance', 
    name: ['Maintenance Wash', 'Lavado de mantenimiento'],
    short: ['Regular upkeep between full details.', 'Mantenimiento regular entre detallados completos.'],
    title: ['Mobile Maintenance Car Wash in Dallas-Fort Worth', 'Lavado de mantenimiento a domicilio en Dallas-Fort Worth'],
    lead: ['Keep a freshly detailed car looking that way, without driving anywhere.', 'Mantén tu auto como recién detallado, sin manejar a ningún lado.'],
    groups: [[['Why people book it', 'Por qué lo eligen'], [
      ['Stops dust and road film from building up', 'Evita que se acumulen polvo y suciedad del camino'],
      ['Makes the next full detail easier', 'Facilita el siguiente detallado completo'],
      ['We bring everything we need to you', 'Llevamos todo lo necesario hasta ti'],
    ]]],
    faqs: [
      [['How much is it?', '¿Cuánto cuesta?'], ['It depends on your vehicle and how often you want us to come. Tell us both and we will quote it.', 'Depende de tu vehículo y de la frecuencia. Dinos ambos y te damos una cotización.']],
      [['How long does it take?', '¿Cuánto tarda?'], ['Plan on up to 2 hours.', 'Calcula hasta 2 horas.']],
    ],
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

export const GIFTS = [
  { key: 'gift-deep-interior', price: 199, name: ['Deep Interior Detail', 'Detallado interior profundo'],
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
    p: [['Frisco is still building, and construction dust finds its way onto every car nearby. A maintenance wash between full details keeps it from building up.', 'Frisco sigue creciendo, y el polvo de las obras llega a todos los autos. Un lavado de mantenimiento entre detallados evita que se acumule.'],
        ['New car? Coating the paint early protects the finish while it is in its best shape. We look the car over and price it before we start.', '¿Auto nuevo? Proteger la pintura desde el principio cuida el acabado en su mejor momento. Revisamos el auto y damos el precio antes de empezar.']],
    q: [['Is ceramic coating worth it on a new car?', '¿Vale la pena el cerámico en un auto nuevo?'], ['It makes the most sense if you plan to keep the car and care about the finish. If you trade in often, a regular exterior detail with hand wax may be enough.', 'Tiene más sentido si piensas conservar el auto y te importa el acabado. Si lo cambias seguido, un detallado exterior con cera puede ser suficiente.']] },
  { slug: 'mckinney-tx', main: true, lat: 33.198, lng: -96.615, county: 'Collin County', pick: 'exterior', name: 'McKinney', areas: 'Historic Downtown, Stonebridge Ranch, Craig Ranch, Adriatica, Tucker Hill, Eldorado, Trinity Falls',
    p: [['From Stonebridge Ranch to Trinity Falls, most homes here have a driveway, which is all we need to get to work.', 'De Stonebridge Ranch a Trinity Falls, la mayoría de las casas tienen entrada para autos, y eso es todo lo que necesitamos.'],
        ['If you commute down US-75, the front bumper and windshield take the worst of it. Exterior details include the wheels, the wheel wells and a wax.', 'Si bajas por la US-75, el frente y el parabrisas se llevan lo peor. El detallado exterior incluye rines, guardafangos y cera.']],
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
  [['How much does it cost?', '¿Cuánto cuesta?'], ['For a sedan, Interior Maintenance starts at $199, Gold Premium at $249 and Deep Shampoo at $299. Larger vehicles and heavier dirt cost more. Some packages are quoted for your car. You approve the price before work begins.', 'En un sedán, el Mantenimiento interior empieza en $199, Gold Premium en $249 y Champú profundo en $299. Los vehículos más grandes o más sucios cuestan más. Algunos paquetes se cotizan para tu auto. Tú apruebas el precio antes de empezar.']],
  [['Which service should I choose?', '¿Qué servicio elijo?'], ['Interior Detail for the cabin, Exterior Detail for the outside, and Full Detail for both. If you are not sure, pick “Not sure yet” when you book and describe the car.', 'Interior para la cabina, exterior para la parte de afuera y completo para ambos. Si no estás seguro, elige “Aún no sé” en el formulario y describe el auto.']],
  [['How long does it take?', '¿Cuánto tarda?'], ['About 2.5 hours for a Gold Premium Full Detail and 6 hours for a Ceramic Coating. We tell you the time for your package with your price.', 'Unas 2.5 horas el completo Gold Premium y 6 horas el recubrimiento cerámico. Te decimos el tiempo de tu paquete junto con tu precio.']],
  [['Why do some packages have no price?', '¿Por qué algunos paquetes no tienen precio?'], ['Polishing, exterior and ceramic work depends a lot on the paint, so we price it for your car. You always approve the price before we start.', 'El pulido, el exterior y el cerámico dependen mucho de la pintura, así que los cotizamos para tu auto. Siempre apruebas el precio antes de empezar.']],
  [['When do I pay?', '¿Cuándo pago?'], ['After the service, once you have looked over the car with us. There is no deposit. Gift cards are paid when you order them.', 'Después del servicio, cuando ya revisaste el auto con nosotros. No hay depósito. Las tarjetas de regalo se pagan al pedirlas.']],
  [['What happens on the day?', '¿Qué pasa el día del servicio?'], ['We call or text about 30 minutes before we arrive, walk around the car with you, do the work, then inspect it with you before we leave.', 'Llamamos o escribimos unos 30 minutos antes de llegar, revisamos el auto contigo, hacemos el trabajo y lo inspeccionamos contigo antes de irnos.']],
  [['Do you serve my city?', '¿Atienden mi ciudad?'], ['We cover more than 80 cities across Dallas-Fort Worth. See the full list on our areas page. If yours is missing, ask and we will confirm.', 'Atendemos más de 80 ciudades en Dallas-Fort Worth. Mira la lista completa en la página de zonas. Si falta la tuya, pregunta y te confirmamos.']],
  [['What packages do you have?', '¿Qué paquetes tienen?'], ['Full: Full Maintenance, Gold Premium and Masterpiece Detail. Interior: Interior Maintenance, Deep Shampoo and Mold Reset. Exterior: Exterior Maintenance, Wax and Buff, and Ceramic Coating.', 'Completo: Mantenimiento completo, Gold Premium y Masterpiece. Interior: Mantenimiento interior, Champú profundo y Eliminación de moho. Exterior: Mantenimiento exterior, Cera y pulido, y Recubrimiento cerámico.']],
  [['Do you clean fleets and dealer lots?', '¿Limpian flotas y lotes de autos?'], ['Yes. We come to your location, once or on a schedule, and quote by the number and type of vehicles.', 'Sí. Vamos a tu ubicación, una vez o con regularidad, y cotizamos según la cantidad y el tipo de vehículos.']],
  [['Can I give a detail as a gift?', '¿Puedo regalar un detallado?'], ['Yes. Gift cards start at $199 for a Deep Interior Detail, $250 for a Full Detail and $945 for a Ceramic Coating.', 'Sí. Las tarjetas de regalo empiezan en $199 el interior profundo, $250 el completo y $945 el recubrimiento cerámico.']],
];

export const BRANDS = { tesla: 'Tesla', ram: 'Ram', mercedes: 'Mercedes', bmw: 'BMW', audi: 'Audi', porsche: 'Porsche', ferrari: 'Ferrari', lamborghini: 'Lamborghini' };
