// Selectable battlefields. Each map drives city construction, atmosphere,
// recommended weather/time, UI copy and minimap tint.
export const MAPS = [
  {
    id: 'hongkong',
    name: 'Hong Kong',
    short: 'HONG KONG',
    region: 'NEON RUINS',
    tagline: 'A drowning metropolis beneath a storm of titans.',
    description: 'Dense skyscrapers, harbor cranes and neon avenues. The classic MonsterVerse kill box.',
    weather: 'storm',
    time: 'sunset',
    accent: 0xd7b46a,
    ground: 0x2b2d30,
    fog: 0x6f6068,
    sky: 0xf07a52,
    skyTop: 0x1c2b4e,
  },
  {
    id: 'hollow',
    name: 'Hollow Earth',
    short: 'HOLLOW EARTH',
    region: 'PRIMORDIAL WILDERNESS',
    tagline: 'A lost world of titanic jungle and crystal light.',
    description: 'Ancient stone temples, glowing crystal spires and a primordial canopy beneath a violet sky.',
    weather: 'clear',
    time: 'day',
    accent: 0x7dffb0,
    ground: 0x293b2a,
    fog: 0x5a7a68,
    sky: 0x6a8a7a,
    skyTop: 0x241a40,
  },
  {
    id: 'arctic',
    name: 'Arctic Outpost',
    short: 'ARCTIC',
    region: 'FROZEN FRONTIER',
    tagline: 'The end of the world, lit by aurora and reactor fire.',
    description: 'A frozen research outpost, shattered ice shelf and aurora-lit titan graveyard.',
    weather: 'clear',
    time: 'night',
    accent: 0x8fd8ff,
    ground: 0xb8d4e0,
    fog: 0x9fc8dc,
    sky: 0x2f6a8a,
    skyTop: 0x081a33,
  },
];

export const MAP_BY_ID = Object.fromEntries(MAPS.map((m) => [m.id, m]));

export function getMap(id) {
  return MAP_BY_ID[id] || MAPS[0];
}
