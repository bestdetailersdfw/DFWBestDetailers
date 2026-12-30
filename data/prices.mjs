// Packages show a price only when they have "sizes": [normal condition, heavy condition].
// To price another package, copy the "sizes" line from Gold Premium and change the numbers.
export const PRICE = { bio: 150 };
export const SIZES = [
  { key: 'sedan', name: ['Sedan', 'Sedán'] },
  { key: 'small-suv', name: ['Small SUV', 'SUV chica'] },
  { key: 'large-suv', name: ['Large SUV / Pickup', 'SUV grande / Pickup'] },
  { key: 'minivan', name: ['Minivan', 'Minivan'] },
];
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

// Packages by service. "top" is the highlighted one. "includes" hides add-ons the package already covers.
export const PACKS = {
  full: [
    { key: 'maintenance', name: ['Full Maintenance', 'Mantenimiento completo'] },
    { key: 'gold', name: ['Gold Premium', 'Gold Premium'], top: true,
      sizes: { sedan: [249, 300], 'small-suv': [279, 330], 'large-suv': [299, 350], minivan: [349, 400] } },
    { key: 'masterpiece', name: ['Masterpiece Detail', 'Detallado Masterpiece'], includes: ['clay'] },
  ],
  interior: [
    { key: 'interior-maintenance', name: ['Interior Maintenance', 'Mantenimiento interior'],
      sizes: { sedan: [199, 250], 'small-suv': [224, 275], 'large-suv': [249, 300], minivan: [299, 350] } },
    { key: 'deep-shampoo', name: ['Deep Shampoo', 'Champú profundo'], top: true, includes: ['shampoo-seats', 'shampoo-carpets', 'heavy-stains'],
      // interior price + seat and carpet shampoo (heavy stains only in the top number)
      sizes: { sedan: [299, 475], 'small-suv': [324, 500], 'large-suv': [349, 525], minivan: [399, 575] } },
    { key: 'mold-reset', name: ['Mold Reset', 'Eliminación de moho'], includes: ['shampoo-seats', 'shampoo-carpets', 'ozone', 'mold'],
      // interior price + both shampoos, ozone and mold treatment
      sizes: { sedan: [399, 650], 'small-suv': [424, 675], 'large-suv': [449, 700], minivan: [499, 750] } },
  ],
  exterior: [
    { key: 'exterior-maintenance', name: ['Exterior Maintenance', 'Mantenimiento exterior'] },
    { key: 'wax-buff', name: ['Wax and Buff', 'Cera y pulido'], top: true, includes: ['clay'] },
    { key: 'exterior-ceramic', name: ['Ceramic Coating', 'Recubrimiento cerámico'], includes: ['clay'] },
  ],
  ceramic: [
    { key: '5-year', name: ['5 Year Shield', 'Escudo de 5 años'] },
    { key: '10-year', name: ['10 Year Armor', 'Armadura de 10 años'], top: true },
    { key: 'industrial', name: ['Industrial Coating', 'Recubrimiento industrial'] },
  ],
};

// Arrival windows and the weekdays you work (0 is Sunday). The team confirms the real time.
export const TIMES = [
  { key: 'morning', name: ['Morning', 'Mañana'], hours: '9:00 AM – 11:00 AM' }, { key: 'midday', name: ['Midday', 'Mediodía'], hours: '11:30 AM – 1:30 PM' },
  { key: 'afternoon', name: ['Afternoon', 'Tarde'], hours: '2:00 PM – 4:00 PM' }, { key: 'late', name: ['Late afternoon', 'Tarde-noche'], hours: '4:30 PM – 6:00 PM' },
  { key: 'after', name: ['After hours', 'Fuera de horario'], hours: 'By special request', hoursEs: 'Con solicitud especial' },
];
export const DAYS_OFF = []; // open every day
