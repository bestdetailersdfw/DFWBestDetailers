// What each package card shows: photo, small tag, and the full list. Every text is [English, Spanish].
// Photos are free stock from Unsplash. To use your own, put the file in site/img and write '/img/name.webp'.
const un = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=760&h=420&q=70`;
const I = ['Interior', 'Interior'], O = ['Exterior', 'Exterior'], W = ['What you get', 'Qué incluye'];
const surfaces = ['All surfaces wiped', 'Superficies limpias'], glass = ['Windows, mirrors', 'Vidrios y espejos'], trunk = ['Trunk', 'Cajuela'], jambs = ['Door jambs', 'Marcos de puertas'], twice = ['Double vacuum', 'Doble aspirado'], plastic = ['Plastic protected', 'Plástico protegido'], spots = ['Stains spot-treated', 'Manchas tratadas'], mats = ['Mats and shine', 'Tapetes con brillo'], leather = ['Leather conditioned', 'Cuero acondicionado'], vents = ['Air vents blown out', 'Rejillas sopladas'];
const wash = ['Full hand wash', 'Lavado completo'], wax = ['Wax protection', 'Cera protectora'], rims = ['Rims and tires', 'Rines y llantas'], wells = ['Wheel wells', 'Guardafangos'], clay = ['Clay bar', 'Clay bar'], polish = ['Full paint polish', 'Pulido completo'];
const deepIn = [twice, surfaces, plastic, glass, spots, trunk, mats, jambs, leather, vents];
const REFRESH = ['Refresh', 'Básico'], PICK = ['Our pick', 'Recomendado'], VIP = ['V.I.P.', 'V.I.P.'];
export const CARDS = {
  maintenance: { tag: REFRESH, img: un('1608506375591-b90e1f955e4b'), lists: [[I, [['Vacuum', 'Aspirado'], jambs, surfaces, ['Floor mats', 'Tapetes'], ['Minor stains', 'Manchas menores'], trunk, glass]], [O, [['Quick hand wash', 'Lavado rápido'], rims, wax]]] },
  gold: { tag: PICK, img: un('1771491237218-cbd4a707497e'), lists: [[I, deepIn], [O, [wash, ['Spot polish', 'Pulido por zonas'], wax, wells, rims]]] },
  masterpiece: { tag: VIP, img: un('1658244500543-47f32dc51dc2'), lists: [[I, deepIn], [O, [wash, clay, polish, wells, ['Trim, tires dressed', 'Brillo en llantas'], wax, rims]]] },
  'exterior-maintenance': { tag: REFRESH, img: un('1520340356584-f9917d1eea6f'), lists: [[W, [wash, ['5-spot polish', 'Pulido en 5 puntos'], wells, glass, rims, wax]]] },
  'wax-buff': { tag: PICK, img: un('1795165315793-854d5acb90c7'), lists: [[W, [wash, polish, clay, wells, rims, glass, ['Our best wax', 'Nuestra mejor cera']]]] },
  'exterior-ceramic': { tag: VIP, img: un('1744502786515-1a7166ff3f16'), lists: [[W, [['9H or 10H coating', 'Recubrimiento 9H o 10H'], ['5 to 10 years', 'De 5 a 10 años'], ['Full exterior detail', 'Exterior completo'], ['Deep gloss', 'Brillo profundo'], ['Water slides off', 'El agua resbala'], ['Same day', 'El mismo día']]]] },
  'interior-maintenance': { tag: REFRESH, img: un('1732357624591-f2137085659b'), lists: [[W, [['Complete vacuum', 'Aspirado completo'], surfaces, spots, glass, mats, trunk]]] },
  'deep-shampoo': { tag: PICK, img: un('1602794351477-4b0a974fd386'), lists: [[W, [['Seats shampooed', 'Champú en asientos'], ['Carpets shampooed', 'Champú en alfombras'], ['Stains extracted', 'Manchas extraídas'], twice, surfaces, plastic, glass, trunk, mats, leather, vents]]] },
  'mold-reset': { tag: ['Mold', 'Moho'], img: un('1624884269715-70759892cd29'), lists: [[W, [['Mold treatment', 'Tratamiento de moho'], ['Ozone for odor', 'Ozono para olor'], ['Seats shampooed', 'Champú en asientos'], ['Carpets shampooed', 'Champú en alfombras'], ['Seatbelts cleaned', 'Cinturones limpios'], ['Surfaces disinfected', 'Superficies desinfectadas'], twice, spots, glass, plastic, ['Floor mats', 'Tapetes'], trunk]]] },
  '5-year': { tag: ['9H', '9H'], img: un('1550565076-b2371ea1a324'), lists: [[W, [['9H coating', 'Recubrimiento 9H'], ['Rated for 5 years', 'Duración de 5 años'], ['Deep gloss', 'Brillo profundo'], ['Water beads off', 'El agua resbala']]]] },
  '10-year': { tag: ['10H', '10H'], img: un('1611651186486-415f04eb78e4'), lists: [[W, [['10H, our hardest', '10H, el más duro'], ['Rated for 10 years', 'Duración de 10 años'], ['Highest gloss', 'Máximo brillo'], ['Best water beading', 'Mejor repelencia']]]] },
  industrial: { tag: ['Work trucks', 'Trabajo'], img: un('1649793395985-967862a3b73f'), lists: [[W, [['Slows fading', 'Menos decoloración'], ['Slows oxidation', 'Menos oxidación'], ['Resists chemicals', 'Resiste químicos'], ['Resists abrasion', 'Resiste abrasión'], ['Rated for 10 years', 'Duración de 10 años']]]] },
};
