// Every price on the site, on the booking page and in lead emails comes from this file.
export const PRICE = { full: 249, interior: 199, exterior: 125, ceramic: 945, maintenance: 139, bio: 150 };

// The two packs you can book, by vehicle size: [normal condition, heavy condition].
export const SIZES = [
  { key: 'sedan', name: ['Sedan', 'Sedán'], interior: [199, 250], full: [249, 300] },
  { key: 'small-suv', name: ['Small SUV', 'SUV chica'], interior: [224, 275], full: [279, 330] },
  { key: 'large-suv', name: ['Large SUV / Pickup', 'SUV grande / Pickup'], interior: [249, 300], full: [299, 350] },
  { key: 'minivan', name: ['Minivan', 'Minivan'], interior: [299, 350], full: [349, 400] },
];
// Maintenance plan: same price per visit, 1-year commitment. visits = visits in 52 weeks, the first one in week 1.
export const PLAN = { price: 139, options: [
  { key: 'plan-4', every: 4, visits: 13, name: ['Every 4 weeks', 'Cada 4 semanas'] },
  { key: 'plan-6', every: 6, visits: 9, name: ['Every 6 weeks', 'Cada 6 semanas'] },
  { key: 'plan-8', every: 8, visits: 7, name: ['Every 8 weeks', 'Cada 8 semanas'] },
] };
// Add-ons: key, name, low, high, true to mark it "Suggested". "for" lists the services each group fits.
export const ADDONS = [
  { name: ['Interior', 'Interior'], for: ['interior', 'full'], items: [
    ['pet-hair', ['Pet hair removal', 'Pelo de mascota'], 40, 80, true],
    ['shampoo-seats', ['Seat shampoo', 'Champú de asientos'], 50, 50, true],
    ['heavy-stains', ['Heavy stains', 'Manchas difíciles'], 50, 125, true],
    ['headliner', ['Headliner cleaning', 'Limpieza del techo interior'], 40, 90],
    ['child-seat', ['Child seat, each', 'Silla infantil, cada una'], 25, 40],
    ['trash', ['Heavy trash removal', 'Retiro de mucha basura'], 35, 100],
    ['sand-mud', ['Heavy sand or mud', 'Mucha arena o lodo'], 50, 150],
    ['shampoo-carpets', ['Carpet shampoo', 'Champú de alfombras'], 50, 50],
  ] },
  { name: ['Odor and heavy clean', 'Olores y limpieza profunda'], for: ['interior', 'full'], items: [
    ['smoke', ['Smoke odor treatment', 'Tratamiento de olor a humo'], 100, 175],
    ['biohazard', ['Vomit, urine or biohazard', 'Vómito, orina o biológico'], 150, 250],
    ['ozone', ['Ozone treatment', 'Tratamiento con ozono'], 50, 50],
    ['mold', ['Mold treatment', 'Tratamiento de moho'], 50, 250],
  ] },
  { name: ['Exterior', 'Exterior'], for: ['exterior', 'full', 'interior'], items: [
    ['clay', ['Clay bar treatment', 'Tratamiento con clay bar'], 50, 50, true],
    ['bugs-tar', ['Heavy bugs, tar or sap', 'Insectos, brea o savia'], 50, 100],
    ['engine', ['Engine bay cleaning', 'Limpieza del motor'], 50, 100],
    ['headlights', ['Headlight restoration', 'Restauración de faros'], 50, 100],
  ] },
];

// Arrival windows and the weekdays you work (0 is Sunday). The team confirms the real time.
export const TIMES = [
  { key: 'morning', name: ['Morning', 'Mañana'], hours: '9:00 AM – 11:00 AM' }, { key: 'midday', name: ['Midday', 'Mediodía'], hours: '11:30 AM – 1:30 PM' },
  { key: 'afternoon', name: ['Afternoon', 'Tarde'], hours: '2:00 PM – 4:00 PM' }, { key: 'late', name: ['Late afternoon', 'Tarde-noche'], hours: '4:30 PM – 6:00 PM' },
  { key: 'after', name: ['After hours', 'Fuera de horario'], hours: 'By special request', hoursEs: 'Con solicitud especial' },
];
export const DAYS_OFF = []; // open every day
