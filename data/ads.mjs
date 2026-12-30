// The six ad landing pages (/ads/...). They are only for paid clicks: noindex, not in the menu or sitemap.
// Every price says "From". No stock photos, no other company's reviews, no background-check claim.
import { SIZES, ADDONS } from './prices.mjs';
const add = k => ADDONS.flatMap(g => g.items).find(x => x[0] === k)[2];
const by = (pack, ...adds) => Object.fromEntries(SIZES.map(z => [z.key, z[pack][0] + adds.reduce((t, k) => t + add(k), 0)]));
const flat = n => Object.fromEntries(SIZES.map(z => [z.key, n]));
export const TRIP = 150; // smallest job worth a separate trip: odor, mold and vomit on their own
const shampoo = ['shampoo-seats', 'shampoo-carpets'];
export const OFFERS = {
  interior: { name: 'Interior Detail', service: 'interior', adds: [], price: by('interior') },
  full: { name: 'Full Detail', service: 'full', adds: [], price: by('full') },
  deep: { name: 'Interior + Deep Clean', service: 'interior', adds: shampoo, price: by('interior', ...shampoo) },
  'deep-full': { name: 'Full Detail + Deep Clean', service: 'full', adds: shampoo, price: by('full', ...shampoo) },
  bio: { name: 'Vomit and Urine Cleanup', service: 'bio', adds: [], price: flat(TRIP) },
  'bio-interior': { name: 'Cleanup + Interior Detail', service: 'interior', adds: ['biohazard'], price: by('interior', 'biohazard') },
  odor: { name: 'Odor Treatment', service: 'odor', adds: [], price: flat(TRIP) },
  'odor-interior': { name: 'Interior Detail + Ozone', service: 'interior', adds: ['ozone'], price: by('interior', 'ozone') },
  mold: { name: 'Mildew and Mold Cleanup', service: 'mold', adds: [], price: flat(TRIP) },
  'mold-interior': { name: 'Interior Detail + Mildew Cleanup', service: 'interior', adds: ['mold'], price: by('interior', 'mold') },
};
export const low = k => Math.min(...Object.values(OFFERS[k].price));
const f = k => `From $${low(k)}`;
const CABIN = ['Seats, floors and trunk vacuumed', 'Dash, console and door panels wiped down', 'Cracks, crevices and air vents cleaned', 'Floor mats cleaned', 'Leather conditioned', 'Inside glass and mirrors'];
const OUT = ['Foam pre-wash and hand wash', 'Wheels, tires and wheel wells', 'Outside glass and mirrors', 'Door jambs cleaned', 'Hand wax', 'Tires dressed'];
const BRING = ['Do I need to provide water, power or a deposit?', 'No. The van carries its own water and power, and there is no deposit. You pay after you look over the finished car.'];
const COST = k => ['How much will it cost?', `${f(k)} for a car in normal condition. Vehicle size and heavier soiling raise the price. We confirm your price before we start, and sales tax is added.`];
const EASY = [['We come to you', 'Home, office or apartment garage. No drop-off and no ride home to arrange.'], ['Done by hand', 'One car at a time, with the hours it needs.'], ['You check it first', 'We walk around the finished car together, then you pay.']];

export const PAGES = [
  { path: 'interior', offers: ['interior', 'deep'], h1: 'Mobile Interior Car Detailing at Your Home or Office', title: 'Mobile Interior Car Detailing',
    sub: 'Crumbs, dust, sticky cup holders and smudged glass, gone. We clean the whole cabin while you stay home or keep working.', why: 'Why have the interior detailed?',
    pains: ['Dust and crumbs settle where a gas station vacuum cannot reach', 'Sticky consoles and hazy glass come back after a quick wipe', 'Doing it well yourself takes most of a Saturday'],
    includes: [['Inside the car', CABIN]], note: `Seat and carpet shampoo is not included. Interior + Deep Clean adds both, ${f('deep').toLowerCase()}.`,
    yes: ['You drive with kids, pets or coffee', 'You want the cabin clean without leaving home', 'You are getting the car ready to sell or return'], no: ['Stained seats or carpets? Choose Interior + Deep Clean.', 'Want the outside washed too? Ask for a Full Detail.'],
    faqs: [['What is included?', 'Vacuuming, all interior surfaces, vents and crevices, floor mats, leather conditioning, and inside glass.'], ['Which option should I choose?', 'Interior Detail for dust, crumbs and grime. Interior + Deep Clean if the seats or carpets are stained.'], ['How long does it take?', 'About 2 hours. Shampoo adds time, and the fabric will be damp afterward.'], ['Will every stain come out?', 'No. Fresh spills usually respond well. Dye, burns and old stains may only fade, and we tell you before you pay for extra work.'], COST('interior'), BRING] },
  { path: 'full-detail', offers: ['full', 'deep-full'], h1: 'Mobile Car Detailing, Inside and Outside in One Visit', title: 'Mobile Car Detailing: Full Detail',
    sub: 'The whole cabin cleaned by hand, then a hand wash and hand wax outside. It all happens in your driveway or office lot.', why: 'Why get a full detail?',
    pains: ['Road film and bugs build up on Texas highways', 'A clean outside does nothing for the crumbs inside', 'Two separate trips take two separate days'],
    includes: [['Inside', CABIN], ['Outside', OUT]], note: `Seat and carpet shampoo is not included. Full Detail + Deep Clean adds both, ${f('deep-full').toLowerCase()}.`,
    yes: ['It has been months since a proper cleaning', 'You want the inside and outside done together', 'You have a trip, event or sale coming up'], no: ['Need seats or carpets shampooed? Choose Full Detail + Deep Clean.', 'Deep scratches or peeling clear coat? A detail is not paint correction.'],
    faqs: [['What is included?', 'A full interior cleaning plus a foam pre-wash, hand wash, wheels, tires, glass, door jambs and hand wax.'], ['Which option should I choose?', 'Full Detail for dirt and grime. Add the Deep Clean if the seats or carpets are stained.'], ['How long does it take?', 'About 2.5 hours. Larger or dirtier vehicles take longer.'], ['Will it remove scratches?', 'No. The hand wax adds shine and protection, but scratches need paint correction.'], COST('full'), BRING] },
  { path: 'deep-clean', offers: ['deep', 'deep-full'], h1: 'Car Seat and Carpet Shampoo at Your Home or Office', title: 'Car Seat and Carpet Shampoo',
    sub: 'We shampoo the seats and carpets and detail the rest of the cabin in the same visit. You do not have to drop the car off.', why: 'Why shampoo the seats and carpets?',
    pains: ['Coffee and food soak in where a vacuum cannot reach', 'Store-bought sprays can leave rings on the fabric', 'Old spills start to smell when the car heats up'],
    includes: [['Deep clean', ['Fabric seats shampooed', 'Carpets shampooed', 'Light stains spot-treated']], ['Full interior detail', CABIN]], note: 'Heavy stains and pet hair can cost more. We look first and agree on it with you.',
    yes: ['Your seats or carpets have visible stains', 'Kids or pets ride in the car every day', 'You bought a used car and want a fresh start'], no: ['Only dust and crumbs? The Interior Detail costs less.', 'Vomit or urine? That needs our spill cleanup.', 'Torn or burned fabric? Cleaning cannot repair it.'],
    faqs: [['What is included?', 'Seat shampoo, carpet shampoo and a full interior detail.'], ['Which option should I choose?', 'Interior + Deep Clean for the cabin only. Full Detail + Deep Clean if you also want the outside washed and waxed.'], ['How long will the seats stay damp?', 'It depends on the fabric and the weather. We tell you what to expect before we leave.'], ['Can every old stain be removed?', 'No. Many improve a lot, but dye, burns and old spills may only fade.'], COST('deep'), BRING] },
  { path: 'vomit-cleanup', offers: ['bio', 'bio-interior'], h1: 'Car Vomit and Urine Cleanup That Comes to You', title: 'Car Vomit and Urine Cleanup',
    sub: 'Spills soak into fabric and foam fast. Text us what happened and we will come clean it at your home or office.', why: 'Why not leave it?', spill: true,
    pains: ['It keeps soaking into the padding while it sits', 'Scrubbing pushes it deeper', 'Heat makes the smell worse'],
    includes: [['Cleanup', ['Affected seats, carpet and mats cleaned', 'What soaked in below the surface treated where we can reach it', 'Seams and hard surfaces around the spill wiped down', 'The area checked with you before you pay']]], note: `This covers the affected area. To clean the rest of the cabin too, choose Cleanup + Interior Detail, ${f('bio-interior').toLowerCase()}.`,
    yes: ['A child, passenger or pet was sick in the car', 'Urine got into a seat or carpet', 'You drive for work and need the car back'], no: ['Blood or a trauma scene? That needs a specialist.', 'Mold from a leak? See our mildew cleanup.'],
    faqs: [['What should I do right now?', 'Lift off what you can and blot with a clean towel. Do not scrub. Open the windows if it is safe to.'], ['How soon can you come?', 'We work every day, 8 AM to 6 PM. Text us and we will tell you the first opening.'], ['Will the smell go away?', 'Often, when we can reach the source. If it soaked deep into the foam, some smell can remain, and we will tell you.'], ['Is this a full interior detail?', 'No. It covers the affected area. You can add a full interior detail to the same visit.'], COST('bio'), BRING] },
  { path: 'odor-removal', offers: ['odor', 'odor-interior'], h1: 'Mobile Car Odor Treatment for Smoke, Pets and Spills', title: 'Mobile Car Odor Treatment',
    sub: 'We find and clean what is causing the smell, then treat the cabin. No air freshener to cover it up.', why: 'Why does the smell keep coming back?',
    pains: ['Sprays cover the smell for a day or two', 'Smoke settles into the headliner, seats and vents', 'The source is often under a seat or a mat'],
    includes: [['Odor treatment', ['We look for the source with you', 'The source cleaned where we can reach it', 'Ozone or smoke treatment, whichever fits', 'The car aired out, with clear directions on when to get back in']]], note: `Heavy smoke can cost more. To clean the whole cabin too, choose Interior Detail + Ozone, ${f('odor-interior').toLowerCase()}.`,
    yes: ['You bought a car from a smoker', 'Pets or gym bags left a smell behind', 'A spill still smells after you cleaned it'], no: ['Fuel or burning smell? See a mechanic first.', 'Musty smell from a leak? Fix the leak, then see our mildew cleanup.'],
    faqs: [['Will the smell be gone for good?', 'It depends on the source. Recent smells respond best. Years of smoking may not come out completely, and we say so before you pay.'], ['Is ozone safe?', 'No person or pet can be in the car during ozone treatment. We air the car out afterward and tell you when to get back in.'], ['Which option should I choose?', 'Odor Treatment for one clear source. Interior Detail + Ozone when the whole cabin needs cleaning.'], ['How long does it take?', 'It depends on the smell. We give you the time when we confirm your visit.'], COST('odor'), BRING] },
  { path: 'mildew-cleanup', offers: ['mold', 'mold-interior'], h1: 'Surface Mold and Mildew Cleanup for Your Car', title: 'Car Mold and Mildew Cleanup',
    sub: 'We clean mildew and surface mold from the parts of the interior we can reach, at your home or office. The leak has to be fixed first.', why: 'Why clean it soon?',
    pains: ['It spreads to other fabric while the cabin stays damp', 'The musty smell gets into everything', 'Wiping it dry can spread spores around'],
    includes: [['Mildew cleanup', ['We inspect the affected materials with you', 'Reachable seats, belts, trim and carpet cleaned', 'Products chosen to suit each material', 'An honest answer on anything we cannot save']]], note: `Heavy growth costs more. To clean the whole cabin too, choose Interior Detail + Mildew Cleanup, ${f('mold-interior').toLowerCase()}.`,
    yes: ['The car sat closed up for weeks', 'A window or sunroof was left open in the rain', 'The leak is fixed and you want the cabin clean'], no: ['Active leak? Fix it first, or the mold will return.', 'Flooded car? That needs restoration, not detailing.', 'Mold inside the air system? See a mechanic.'],
    faqs: [['Can all of it be removed?', 'We clean what we can reach. Mold inside padding, insulation or the air system may stay, and we tell you if we find signs of it.'], ['Will it come back?', 'It can if moisture gets in again. Fix the leak and keep the cabin dry.'], ['Do you test for mold?', 'No. We clean cars. We do not test, certify or do remediation work.'], ['How long does it take?', 'It depends on how far it spread. We give you the time when we confirm your visit.'], COST('mold'), BRING] },
];
export { EASY };
