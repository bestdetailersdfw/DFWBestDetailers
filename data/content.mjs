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
];
const EXTERIOR = [
  ['Hand wash', 'Lavado a mano'],
  ['Wheels cleaned', 'Limpieza de rines'],
  ['Door jambs cleaned', 'Limpieza de marcos de puertas'],
  ['Hand wax', 'Cera aplicada a mano'],
];

// Price range by vehicle size: [normal condition, heavy condition].
export const SIZES = [
  { key: 'sedan', name: ['Sedan', 'Sedán'], interior: [199, 250], full: [249, 300] },
  { key: 'small-suv', name: ['Small SUV', 'SUV chica'], interior: [224, 275], full: [279, 330] },
  { key: 'large-suv', name: ['Large SUV', 'SUV grande'], interior: [249, 300], full: [299, 350] },
  { key: 'pickup', name: ['Pickup', 'Camioneta pickup'], interior: [249, 300], full: [299, 350] },
  { key: 'minivan', name: ['Minivan', 'Minivan'], interior: [299, 350], full: [349, 400] },
];
// Add-ons: key, name, low, high. "for" lists the services each group fits.
export const ADDONS = [
  { name: ['Inside', 'Interior'], for: ['interior', 'full'], items: [
    ['pet-hair', ['Pet hair removal', 'Pelo de mascota'], 40, 80],
    ['shampoo-seats', ['Seat shampoo', 'Champú de asientos'], 50, 50],
    ['shampoo-carpets', ['Carpet shampoo', 'Champú de alfombras'], 50, 50],
    ['heavy-stains', ['Heavy stains', 'Manchas difíciles'], 50, 125],
    ['headliner', ['Headliner cleaning', 'Limpieza del techo interior'], 40, 90],
    ['child-seat', ['Child seat, each', 'Silla infantil, cada una'], 25, 40],
    ['trash', ['Heavy trash removal', 'Retiro de mucha basura'], 35, 100],
    ['sand-mud', ['Heavy sand or mud', 'Mucha arena o lodo'], 50, 150],
  ] },
  { name: ['Odor', 'Olores'], for: ['interior', 'full'], items: [
    ['smoke', ['Smoke odor treatment', 'Tratamiento de olor a humo'], 100, 175],
    ['ozone', ['Ozone treatment', 'Tratamiento con ozono'], 50, 50],
    ['mold', ['Mold treatment', 'Tratamiento de moho'], 50, 250],
  ] },
  { name: ['Outside', 'Exterior'], for: ['exterior', 'full'], items: [
    ['clay', ['Clay bar treatment', 'Tratamiento con clay bar'], 50, 50],
    ['bugs-tar', ['Heavy bugs, tar or sap', 'Insectos, brea o savia'], 50, 100],
    ['engine', ['Engine bay cleaning', 'Limpieza del motor'], 50, 100],
    ['headlights', ['Headlight restoration', 'Restauración de faros'], 50, 100],
  ] },
];

export const SERVICES = [
  {
    slug: 'full-detail', key: 'full', price: 249,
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
    slug: 'interior-detail', key: 'interior', price: 199,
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
    slug: 'exterior-detail', key: 'exterior', price: 125,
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
    slug: 'ceramic-coating', key: 'ceramic', price: 599,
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
    slug: 'maintenance-wash', key: 'maintenance', price: null,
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
    slug: 'bio-cleaning', key: 'bio', price: 100,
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
      [['How much is it?', '¿Cuánto cuesta?'], ['Usually $100 to $250. A fresh spill and an old one are different jobs, so we ask when it happened.', 'Normalmente de $100 a $250. Un derrame reciente y uno viejo son trabajos distintos, por eso preguntamos cuándo pasó.']],
    ],
  },
];

export const GIFTS = [
  { key: 'gift-deep-interior', price: 199, name: ['Interior Deep Detail', 'Detallado interior profundo'],
    text: ['The full inside clean: vacuum, every surface, vents, glass and leather.', 'La limpieza interior completa: aspirado, superficies, rejillas, vidrios y cuero.'] },
  { key: 'gift-full', price: 250, name: ['Full Detail', 'Detallado completo'],
    text: ['Inside and out in one visit: interior clean, hand wash, wheels and hand wax.', 'Por dentro y por fuera en una visita: limpieza interior, lavado a mano, rines y cera.'] },
  { key: 'gift-ceramic', price: 945, name: ['Ceramic Coating', 'Recubrimiento cerámico'],
    text: ['Multi-year paint protection with a deep gloss, for someone who loves their car.', 'Protección de pintura por varios años con brillo profundo, para quien ama su auto.'] },
];

export const CITIES = [
  { slug: 'dallas-tx', name: 'Dallas', areas: 'Downtown, Uptown, Oak Lawn, Lakewood, Lake Highlands, Preston Hollow, Oak Cliff, Far North Dallas',
    p: [['In Dallas the car often lives in a garage at work and on the street or in a shared lot at home. Tell us where it will be parked and we will work out the best place to do the job.', 'En Dallas el auto suele estar en un estacionamiento en el trabajo y en la calle o en un lote compartido en casa. Dinos dónde estará y vemos el mejor lugar para hacer el trabajo.'],
        ['Parked under the big oaks around Lakewood and Preston Hollow? Pollen and sap are easier to remove early, so do not let them bake on.', '¿Lo estacionas bajo los robles de Lakewood o Preston Hollow? El polen y la savia se quitan mejor pronto, antes de que se peguen con el sol.']],
    q: [['Can you detail my car at an apartment or office?', '¿Pueden detallar mi auto en un apartamento u oficina?'], ['Often, yes. Check that your building allows it and tell us about the parking when you ask for your quote.', 'Con frecuencia, sí. Confirma que tu edificio lo permita y cuéntanos del estacionamiento al pedir tu cotización.']] },
  { slug: 'fort-worth-tx', name: 'Fort Worth', areas: 'Downtown, West 7th, TCU and Westcliff, Arlington Heights, Ridglea, Alliance, Tanglewood, Wedgwood',
    p: [['Fort Worth drives a lot of trucks and SUVs, and they work hard. We clean the cab, the floor mats and the door jambs where dust from job sites and back roads settles.', 'En Fort Worth hay muchas camionetas y SUV que trabajan duro. Limpiamos la cabina, los tapetes y los marcos de puertas, donde se junta el polvo de obras y caminos.'],
        ['Commuting on I-35W or the Chisholm Trail Parkway leaves bugs and road film on the front end. A hand wash and wax makes the next round easier to clean.', 'Manejar por la I-35W o Chisholm Trail Parkway deja insectos y suciedad en el frente. Un lavado a mano con cera facilita la siguiente limpieza.']],
    q: [['Do you detail trucks?', '¿Detallan camionetas?'], ['Yes. Choose truck when you ask for your quote and mention a crew cab or a dirty bed so the price is right the first time.', 'Sí. Elige camioneta al pedir tu cotización y menciona si es doble cabina o si la caja está sucia, para darte el precio correcto desde el inicio.']] },
  { slug: 'plano-tx', name: 'Plano', areas: 'Legacy West, Downtown Plano, Willow Bend, Deerfield, Kings Ridge, West Plano, East Plano',
    p: [['Many Plano customers would rather have the car done during the workday. If your office around Legacy allows it, we can detail it while you are at your desk.', 'Muchas personas en Plano prefieren que el auto se haga en horario de trabajo. Si tu oficina en la zona de Legacy lo permite, lo detallamos mientras trabajas.'],
        ['Family SUV full of snacks, sports gear and school runs? Add seat or carpet shampoo to your detail for $50 each.', '¿SUV familiar llena de snacks, equipo deportivo y viajes a la escuela? Agrega champú de asientos o alfombras por $50 cada uno.']],
    q: [['Do I need to be there?', '¿Tengo que estar presente?'], ['We walk around the car with you before and after, so plan to meet us at the start and the finish.', 'Revisamos el auto contigo antes y después, así que planea recibirnos al inicio y al final.']] },
  { slug: 'frisco-tx', name: 'Frisco', areas: 'The Star, Frisco Square, Starwood, Phillips Creek Ranch, Newman Village, Richwoods, Stonebriar',
    p: [['Frisco is still building, and construction dust finds its way onto every car nearby. A maintenance wash between full details keeps it from building up.', 'Frisco sigue creciendo, y el polvo de las obras llega a todos los autos. Un lavado de mantenimiento entre detallados evita que se acumule.'],
        ['New car? Coating the paint early protects the finish while it is in its best shape. We look the car over and price it before we start.', '¿Auto nuevo? Proteger la pintura desde el principio cuida el acabado en su mejor momento. Revisamos el auto y damos el precio antes de empezar.']],
    q: [['Is ceramic coating worth it on a new car?', '¿Vale la pena el cerámico en un auto nuevo?'], ['It makes the most sense if you plan to keep the car and care about the finish. If you trade in often, a regular exterior detail with hand wax may be enough.', 'Tiene más sentido si piensas conservar el auto y te importa el acabado. Si lo cambias seguido, un detallado exterior con cera puede ser suficiente.']] },
  { slug: 'mckinney-tx', name: 'McKinney', areas: 'Historic Downtown, Stonebridge Ranch, Craig Ranch, Adriatica, Tucker Hill, Eldorado, Trinity Falls',
    p: [['From Stonebridge Ranch to Trinity Falls, most homes here have a driveway, which is all we need to get to work.', 'De Stonebridge Ranch a Trinity Falls, la mayoría de las casas tienen entrada para autos, y eso es todo lo que necesitamos.'],
        ['If you commute down US-75, the front bumper and windshield take the worst of it. Exterior details include the wheels, the door jambs and a hand wax.', 'Si bajas por la US-75, el frente y el parabrisas se llevan lo peor. El detallado exterior incluye rines, marcos de puertas y cera a mano.']],
    q: [['Can you do two cars in one visit?', '¿Pueden hacer dos autos en una visita?'], ['Ask us. Put both vehicles in the notes and we will quote them together and plan the time.', 'Pregúntanos. Anota ambos vehículos y los cotizamos juntos y planeamos el tiempo.']] },
  { slug: 'arlington-tx', name: 'Arlington', areas: 'Entertainment District, Downtown and UTA, Viridian, Interlochen, Dalworthington Gardens area, Southeast Arlington',
    p: [['Game days, theme parks and long lines in the Texas sun are hard on an interior. We clear out the crumbs, the sunscreen smears and the spilled drinks.', 'Los días de juego, los parques y las filas bajo el sol de Texas maltratan el interior. Quitamos migajas, manchas de bloqueador y bebidas derramadas.'],
        ['Someone got sick on the way home? That is our Bio Cleaning service. Call right away, because the sooner we clean it, the less soaks in.', '¿Alguien se sintió mal de regreso a casa? Para eso está la limpieza biológica. Llama de inmediato: entre más pronto, menos penetra.']],
    q: [['Can you get a spill out of my seats?', '¿Pueden quitar un derrame de mis asientos?'], ['Tell us what spilled and when. Fresh spills give us the best chance, and we will be honest about what will and will not come out.', 'Dinos qué se derramó y cuándo. Los derrames recientes son los más fáciles, y seremos honestos sobre lo que sale y lo que no.']] },
];

export const FAQS = [
  [['Where do you detail my car?', '¿Dónde detallan mi auto?'], ['At your home or office, anywhere in the Dallas-Fort Worth area. Our van arrives with everything we need.', 'En tu casa u oficina, en cualquier parte del área de Dallas-Fort Worth. Nuestra camioneta llega con todo lo necesario.']],
  [['How much does it cost?', '¿Cuánto cuesta?'], ['Exterior Detail from $125, Interior Deep Detail from $199, Full Detail from $249 and Ceramic Coating from $599. Price goes up with vehicle size and condition, and add-ons have their own prices. We confirm your exact price before work begins.', 'Detallado exterior desde $125, interior profundo desde $199, completo desde $249 y cerámico desde $599. El precio sube según el tamaño y la condición, y los complementos tienen su propio precio. Confirmamos el precio exacto antes de empezar.']],
  [['Which service should I choose?', '¿Qué servicio elijo?'], ['Interior Deep Detail for the cabin, Exterior Detail for the outside, and Full Detail for both. If you are not sure, pick “Not sure yet” on the quote form and describe the car.', 'Interior para la cabina, exterior para la parte de afuera y completo para ambos. Si no estás seguro, elige “Aún no sé” en el formulario y describe el auto.']],
  [['How long does it take?', '¿Cuánto tarda?'], ['About 45 minutes for an Exterior Detail, 2 hours for an Interior Deep Detail, 2.5 hours for a Full Detail and 6 hours for a Ceramic Coating.', 'Unos 45 minutos el exterior, 2 horas el interior, 2.5 horas el completo y 6 horas el recubrimiento cerámico.']],
  [['Why is there a price range?', '¿Por qué hay un rango de precio?'], ['The first number is for a car in normal condition. Heavier dirt takes more time and moves the price toward the second number. You approve the exact price before we start.', 'El primer número es para un auto en condición normal. Si está más sucio, toma más tiempo y el precio se acerca al segundo. Tú apruebas el precio exacto antes de empezar.']],
  [['What happens on the day?', '¿Qué pasa el día del servicio?'], ['We call or text about 30 minutes before we arrive, walk around the car with you, do the work, then inspect it with you before we leave.', 'Llamamos o escribimos unos 30 minutos antes de llegar, revisamos el auto contigo, hacemos el trabajo y lo inspeccionamos contigo antes de irnos.']],
  [['Do you serve my city?', '¿Atienden mi ciudad?'], ['We serve the Dallas-Fort Worth area, including Dallas, Fort Worth, Plano, Frisco, McKinney and Arlington. If you are somewhere else nearby, ask and we will confirm.', 'Atendemos el área de Dallas-Fort Worth, incluyendo Dallas, Fort Worth, Plano, Frisco, McKinney y Arlington. Si estás cerca, pregunta y te confirmamos.']],
  [['Can I give a detail as a gift?', '¿Puedo regalar un detallado?'], ['Yes. Gift cards start at $199 for an Interior Deep Detail, $250 for a Full Detail and $945 for a Ceramic Coating.', 'Sí. Las tarjetas de regalo empiezan en $199 el interior profundo, $250 el completo y $945 el recubrimiento cerámico.']],
];

export const BRANDS = { tesla: 'Tesla', ram: 'Ram', mercedes: 'Mercedes', bmw: 'BMW', audi: 'Audi', porsche: 'Porsche', ferrari: 'Ferrari', lamborghini: 'Lamborghini' };
