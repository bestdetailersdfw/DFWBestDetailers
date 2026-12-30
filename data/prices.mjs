// Packages carry no prices: every one is quoted for the car. The only prices on the site are
// the add-ons below, Bio Cleaning, and the gift cards in content.mjs.
export const PRICE = { bio: 150 };
export const SIZES = [
  { key: 'sedan', name: ['Sedan', 'Sedán'] },
  { key: 'small-suv', name: ['Small SUV', 'SUV chica'] },
  { key: 'large-suv', name: ['Large SUV', 'SUV grande'] },
  { key: 'pickup', name: ['Pickup', 'Camioneta pickup'] },
  { key: 'minivan', name: ['Minivan', 'Minivan'] },
];
// Add-ons: key, name, low, high, short name for the form. "for" lists the services each group fits.
export const ADDONS = [
  { name: ['Inside', 'Interior'], for: ['interior', 'full'], items: [
    ['pet-hair', ['Pet hair removal', 'Pelo de mascota'], 40, 80, ['Pet hair', 'Pelo de mascota']],
    ['shampoo-seats', ['Seat shampoo', 'Champú de asientos'], 50, 50, ['Seat shampoo', 'Champú asientos']],
    ['shampoo-carpets', ['Carpet shampoo', 'Champú de alfombras'], 50, 50, ['Carpet shampoo', 'Champú alfombra']],
    ['heavy-stains', ['Heavy stains', 'Manchas difíciles'], 50, 125, ['Heavy stains', 'Manchas']],
    ['headliner', ['Headliner cleaning', 'Limpieza del techo interior'], 40, 90, ['Headliner', 'Techo interior']],
    ['child-seat', ['Child seat, each', 'Silla infantil, cada una'], 25, 40, ['Child seat', 'Silla infantil']],
    ['trash', ['Heavy trash removal', 'Retiro de mucha basura'], 35, 100, ['Heavy trash', 'Mucha basura']],
    ['sand-mud', ['Heavy sand or mud', 'Mucha arena o lodo'], 50, 150, ['Sand or mud', 'Arena o lodo']],
  ] },
  { name: ['Odor', 'Olores'], for: ['interior', 'full'], items: [
    ['smoke', ['Smoke odor treatment', 'Tratamiento de olor a humo'], 100, 175, ['Smoke odor', 'Olor a humo']],
    ['ozone', ['Ozone treatment', 'Tratamiento con ozono'], 50, 50, ['Ozone', 'Ozono']],
    ['mold', ['Mold treatment', 'Tratamiento de moho'], 50, 250, ['Mold', 'Moho']],
  ] },
  { name: ['Outside', 'Exterior'], for: ['exterior', 'full'], items: [
    ['clay', ['Clay bar treatment', 'Tratamiento con clay bar'], 50, 50, ['Clay bar', 'Clay bar']],
    ['bugs-tar', ['Heavy bugs, tar or sap', 'Insectos, brea o savia'], 50, 100, ['Bugs or tar', 'Insectos, brea']],
    ['engine', ['Engine bay cleaning', 'Limpieza del motor'], 50, 100, ['Engine bay', 'Motor']],
    ['headlights', ['Headlight restoration', 'Restauración de faros'], 50, 100, ['Headlights', 'Faros']],
  ] },
];

// Packages by service. "top" is the highlighted one. "includes" hides add-ons the package already covers.
export const PACKS = {
  full: [
    { key: 'maintenance', name: ['Full Maintenance', 'Mantenimiento completo'] },
    { key: 'gold', name: ['Gold Premium', 'Gold Premium'], top: true },
    { key: 'masterpiece', name: ['Masterpiece Detail', 'Detallado Masterpiece'], includes: ['clay'] },
  ],
  interior: [
    { key: 'interior-maintenance', name: ['Interior Maintenance', 'Mantenimiento interior'] },
    { key: 'deep-shampoo', name: ['Deep Shampoo', 'Champú profundo'], top: true, includes: ['shampoo-seats', 'shampoo-carpets', 'heavy-stains'] },
    { key: 'mold-reset', name: ['Mold Reset', 'Eliminación de moho'], includes: ['shampoo-seats', 'shampoo-carpets', 'ozone', 'mold'] },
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
