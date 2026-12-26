// Stock figures are Royal Enfield's published ones: power in bhp, kerb weight in kg.

export const makes = [{ id: 'royal-enfield', name: 'Royal Enfield', slug: 'royal-enfield' }];

export const models = [
  {
    id: 're-classic-350',
    makeId: 'royal-enfield',
    name: 'Classic 350',
    slug: 'classic-350',
    segment: 'Retro',
  },
  {
    id: 're-hunter-350',
    makeId: 'royal-enfield',
    name: 'Hunter 350',
    slug: 'hunter-350',
    segment: 'Roadster',
  },
  {
    id: 're-himalayan-450',
    makeId: 'royal-enfield',
    name: 'Himalayan 450',
    slug: 'himalayan-450',
    segment: 'Adventure',
  },
];

export const generations = [
  {
    id: 're-classic-350-2021',
    modelId: 're-classic-350',
    yearFrom: 2021,
    platformCode: 'J-series',
  },
  { id: 're-hunter-350-2022', modelId: 're-hunter-350', yearFrom: 2022, platformCode: 'J-series' },
  {
    id: 're-himalayan-450-2023',
    modelId: 're-himalayan-450',
    yearFrom: 2023,
    platformCode: 'Sherpa 450',
  },
];

const classic = {
  generationId: 're-classic-350-2021',
  engineCc: 349,
  stockHp: 20.2,
  stockTorqueNm: 27,
  stockWeightKg: 195,
};
const hunter = {
  generationId: 're-hunter-350-2022',
  engineCc: 349,
  stockHp: 20.2,
  stockTorqueNm: 27,
};
const himalayan = {
  generationId: 're-himalayan-450-2023',
  engineCc: 452,
  stockHp: 39.47,
  stockTorqueNm: 40,
  stockWeightKg: 196,
};

export const variants = [
  { ...classic, id: 'classic-350-redditch', name: 'Redditch' },
  { ...classic, id: 'classic-350-halcyon', name: 'Halcyon' },
  { ...classic, id: 'classic-350-dark', name: 'Dark' },
  { ...classic, id: 'classic-350-chrome', name: 'Chrome' },
  { ...hunter, id: 'hunter-350-retro', name: 'Retro', stockWeightKg: 177 },
  { ...hunter, id: 'hunter-350-metro', name: 'Metro', stockWeightKg: 181 },
  { ...himalayan, id: 'himalayan-450-base', name: 'Base' },
  { ...himalayan, id: 'himalayan-450-pass', name: 'Pass' },
  { ...himalayan, id: 'himalayan-450-summit', name: 'Summit' },
];

/** Shorthand for the bikes a part fits. Each group expands to its variants. */
export const variantGroups = {
  classic: [
    'classic-350-redditch',
    'classic-350-halcyon',
    'classic-350-dark',
    'classic-350-chrome',
  ],
  hunter: ['hunter-350-retro', 'hunter-350-metro'],
  hunterRetro: ['hunter-350-retro'],
  hunterMetro: ['hunter-350-metro'],
  himalayan: ['himalayan-450-base', 'himalayan-450-pass', 'himalayan-450-summit'],
};
