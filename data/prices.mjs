// Every price on the site and in lead emails comes from this file.
export const PRICE = { full: 249, interior: 199, exterior: 125, ceramic: 599, maintenance: null, bio: 150 };

// Price range by vehicle size: [normal condition, heavy condition].
export const SIZES = [
  { key: 'sedan', name: ['Sedan', 'Sedán'], interior: [199, 250], full: [249, 300] },
  { key: 'small-suv', name: ['Small SUV', 'SUV chica'], interior: [224, 275], full: [279, 330] },
  { key: 'large-suv', name: ['Large SUV', 'SUV grande'], interior: [249, 300], full: [299, 350] },
  { key: 'pickup', name: ['Pickup', 'Camioneta pickup'], interior: [249, 300], full: [299, 350] },
  { key: 'minivan', name: ['Minivan', 'Minivan'], interior: [299, 350], full: [349, 400] },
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


// The three Full Detail packages. Gold uses the "full" prices by vehicle size above.
// To price another one, give it sizes, for example: sizes: { sedan: [159, 199], ... }.
export const PACKAGES = [
  { key: 'maintenance', name: ['Full Maintenance', 'Mantenimiento completo'] },
  { key: 'gold', name: ['Gold Premium', 'Gold Premium'], sizes: Object.fromEntries(SIZES.map(z => [z.key, z.full])) },
  { key: 'masterpiece', name: ['Masterpiece Detail', 'Detallado Masterpiece'], includes: ['clay'] },
];
