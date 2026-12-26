import type { FitType, PartFinish } from '@modgarage/shared';
import type { variantGroups } from './bikes.js';

// SAMPLE DATA. Brands, parts, prices and claimed gains are invented for development.

type Fits = Partial<Record<keyof typeof variantGroups, FitType | [FitType, string]>>;

export interface SeedPart {
  id: string;
  brandId: string;
  name: string;
  blurb: string;
  priceInr: number;
  weightKg: number;
  claimedHpGain?: number;
  claimedTorqueGainNm?: number;
  colorHex: string;
  finish: PartFinish;
  fits: Fits;
}

export interface SeedCategory {
  slug: string;
  name: string;
  mountNode: string | null;
  /** Where each piece goes, when a part is more than one piece. */
  assetNodes?: string[];
  parts: SeedPart[];
}

export const brands = [
  { id: 'modco', name: 'ModCo (sample)' },
  { id: 'riderx', name: 'RiderX (sample)' },
  { id: 'thumplab', name: 'ThumpLab (sample)' },
  { id: 'ghatgear', name: 'GhatGear (sample)' },
];

const DIRECT = 'DIRECT' as const;
const bracket = (notes: string): [FitType, string] => ['NEEDS_BRACKET', notes];
const mod = (notes: string): [FitType, string] => ['NEEDS_MOD', notes];

const J_SERIES: Fits = { classic: DIRECT, hunter: DIRECT };
const HIMALAYAN: Fits = { himalayan: DIRECT };
const ALL_BIKES: Fits = { classic: DIRECT, hunter: DIRECT, himalayan: DIRECT };

// prettier-ignore
export const categories: SeedCategory[] = [
  {
    slug: 'silencers', name: 'Silencers', mountNode: 'exhaust_mount_R',
    parts: [
      { id: 'silencer-shorty', brandId: 'thumplab', name: 'Shorty Slip-On', blurb: 'Compact silencer with a deeper note.', priceInr: 4500, weightKg: 2.6, claimedHpGain: 0.6, claimedTorqueGainNm: 0.5, colorHex: '#2b2b2b', finish: 'MATTE', fits: J_SERIES },
      { id: 'silencer-peashooter', brandId: 'modco', name: 'Peashooter Chrome', blurb: 'Long tapered silencer in the classic style.', priceInr: 5200, weightKg: 3.4, claimedHpGain: 0.4, claimedTorqueGainNm: 0.6, colorHex: '#d8dadc', finish: 'METALLIC', fits: J_SERIES },
      { id: 'silencer-megaphone', brandId: 'riderx', name: 'Megaphone Brushed', blurb: 'Reverse-cone megaphone in brushed steel.', priceInr: 6800, weightKg: 3, claimedHpGain: 0.9, claimedTorqueGainNm: 0.8, colorHex: '#a7a9ac', finish: 'SATIN', fits: { classic: DIRECT, hunter: bracket('Needs the longer hanger bracket.') } },
      { id: 'silencer-trail-slipon', brandId: 'ghatgear', name: 'Trail Slip-On', blurb: 'High-exit slip-on that clears panniers.', priceInr: 14500, weightKg: 2.8, claimedHpGain: 1.2, claimedTorqueGainNm: 1, colorHex: '#3a3d40', finish: 'SATIN', fits: HIMALAYAN },
      { id: 'silencer-carbon-adv', brandId: 'thumplab', name: 'Carbon ADV', blurb: 'Carbon sleeve with a removable baffle.', priceInr: 18500, weightKg: 2.2, claimedHpGain: 1.6, claimedTorqueGainNm: 1.2, colorHex: '#17191b', finish: 'GLOSS', fits: HIMALAYAN },
      { id: 'silencer-titan-adv', brandId: 'riderx', name: 'Titan ADV', blurb: 'Lightweight titanium-look silencer.', priceInr: 24500, weightKg: 1.9, claimedHpGain: 2, claimedTorqueGainNm: 1.5, colorHex: '#8f8a9c', finish: 'METALLIC', fits: HIMALAYAN },
    ],
  },
  {
    slug: 'seats', name: 'Seats', mountNode: 'seat_mount',
    parts: [
      { id: 'seat-lowrider', brandId: 'modco', name: 'Low Rider Seat', blurb: 'Drops the seat height by about 25 mm.', priceInr: 2900, weightKg: 2.8, colorHex: '#1f1f1f', finish: 'MATTE', fits: J_SERIES },
      { id: 'seat-ribbed-solo', brandId: 'thumplab', name: 'Ribbed Solo Seat', blurb: 'Single seat with horizontal ribs.', priceInr: 3200, weightKg: 2.1, colorHex: '#6b3f22', finish: 'SATIN', fits: { classic: DIRECT, hunter: mod('The rear subframe loop must be trimmed.') } },
      { id: 'seat-tourer-gel', brandId: 'riderx', name: 'Gel Touring Seat', blurb: 'Wide gel seat for long days.', priceInr: 3800, weightKg: 3.9, colorHex: '#4a2f1d', finish: 'MATTE', fits: J_SERIES },
      { id: 'seat-adv-low', brandId: 'modco', name: 'ADV Low Seat', blurb: 'Slimmer front for an easier reach to the ground.', priceInr: 4900, weightKg: 3.1, colorHex: '#26282a', finish: 'MATTE', fits: HIMALAYAN },
      { id: 'seat-adv-comfort', brandId: 'riderx', name: 'ADV Comfort Seat', blurb: 'Layered foam for highway days.', priceInr: 5800, weightKg: 3.8, colorHex: '#3b3f35', finish: 'MATTE', fits: HIMALAYAN },
      { id: 'seat-rally', brandId: 'ghatgear', name: 'Rally One-Piece Seat', blurb: 'Flat, grippy seat for standing up and moving around.', priceInr: 6500, weightKg: 2.7, colorHex: '#b5442a', finish: 'MATTE', fits: HIMALAYAN },
    ],
  },
  {
    slug: 'handlebars', name: 'Handlebars', mountNode: 'handlebar_mount',
    parts: [
      { id: 'bar-drag', brandId: 'modco', name: 'Drag Bar', blurb: 'Flat, low bar for a stretched stance.', priceInr: 1900, weightKg: 1.4, colorHex: '#1c1c1c', finish: 'SATIN', fits: J_SERIES },
      { id: 'bar-touring', brandId: 'riderx', name: 'Touring High Bar', blurb: 'Taller and closer for a relaxed back.', priceInr: 2400, weightKg: 1.8, colorHex: '#c9ccce', finish: 'METALLIC', fits: { classic: DIRECT, hunter: DIRECT, himalayan: bracket('Needs a 28 mm clamp adapter.') } },
      { id: 'bar-clubman', brandId: 'thumplab', name: 'Clubman Bar', blurb: 'Dropped café-style bar.', priceInr: 3400, weightKg: 1.5, colorHex: '#dfe1e3', finish: 'METALLIC', fits: { classic: mod('Cables must be rerouted.'), hunter: mod('Cables must be rerouted.') } },
      { id: 'bar-riser-kit', brandId: 'ghatgear', name: 'Bar and Riser Kit', blurb: 'Raises the grips by 30 mm for riding standing up.', priceInr: 2800, weightKg: 1.9, colorHex: '#2c2f31', finish: 'SATIN', fits: HIMALAYAN },
      { id: 'bar-fat-adv', brandId: 'ghatgear', name: 'Tapered ADV Bar', blurb: 'Tapered alloy bar with a cross brace.', priceInr: 3900, weightKg: 1.3, colorHex: '#c98a1b', finish: 'METALLIC', fits: HIMALAYAN },
    ],
  },
  {
    slug: 'crash-guards', name: 'Crash guards', mountNode: 'crashguard_mount',
    parts: [
      { id: 'guard-slim', brandId: 'modco', name: 'Slim Guard', blurb: 'Single-loop guard that keeps the engine visible.', priceInr: 2400, weightKg: 3.1, colorHex: '#1a1a1a', finish: 'GLOSS', fits: { classic: DIRECT, hunter: bracket('Needs a lower engine-mount bracket.') } },
      { id: 'guard-octagon', brandId: 'riderx', name: 'Octagon Guard', blurb: 'Eight-sided guard with foot rests.', priceInr: 2900, weightKg: 4.6, colorHex: '#202224', finish: 'MATTE', fits: J_SERIES },
      { id: 'guard-trapezium', brandId: 'thumplab', name: 'Trapezium Guard Steel', blurb: 'Wide stainless guard with sliders.', priceInr: 3500, weightKg: 4.9, colorHex: '#c3c6c9', finish: 'METALLIC', fits: J_SERIES },
      { id: 'guard-adv-slider', brandId: 'modco', name: 'ADV Slider Bars', blurb: 'Light lower bars with nylon sliders.', priceInr: 4800, weightKg: 3.4, colorHex: '#26292b', finish: 'MATTE', fits: HIMALAYAN },
      { id: 'guard-adv-engine', brandId: 'ghatgear', name: 'ADV Engine Bars', blurb: 'Full lower protection for trail falls.', priceInr: 6500, weightKg: 5.2, colorHex: '#1d1f20', finish: 'SATIN', fits: HIMALAYAN },
      { id: 'guard-adv-cage', brandId: 'ghatgear', name: 'ADV Full Cage', blurb: 'Upper and lower bars that also protect the tank.', priceInr: 9800, weightKg: 7.6, colorHex: '#a83a22', finish: 'SATIN', fits: HIMALAYAN },
    ],
  },
  {
    slug: 'lights', name: 'Lights', mountNode: 'headlight_mount',
    parts: [
      { id: 'light-amber-fogs', brandId: 'ghatgear', name: 'Amber Fog Pair', blurb: 'Two amber fog lamps with a switch.', priceInr: 3900, weightKg: 0.9, colorHex: '#f0a020', finish: 'GLOSS', fits: { classic: bracket('Mounts to a crash guard or lamp bracket.'), hunter: bracket('Mounts to a crash guard or lamp bracket.'), himalayan: DIRECT } },
      { id: 'light-led-round', brandId: 'riderx', name: '7-inch LED Headlight', blurb: 'Round LED unit with a halo ring.', priceInr: 4200, weightKg: 1.6, colorHex: '#e8f0ff', finish: 'GLOSS', fits: J_SERIES },
      { id: 'light-led-aux', brandId: 'thumplab', name: 'LED Auxiliary Pair', blurb: 'Long-throw white spot lamps.', priceInr: 5500, weightKg: 1.1, colorHex: '#f7fbff', finish: 'GLOSS', fits: { classic: bracket('Mounts to a crash guard or lamp bracket.'), hunter: bracket('Mounts to a crash guard or lamp bracket.'), himalayan: DIRECT } },
      { id: 'light-rally-led', brandId: 'ghatgear', name: 'Rally LED Headlight', blurb: 'Headlight with a stone guard grille.', priceInr: 6200, weightKg: 1.4, colorHex: '#dfe9f5', finish: 'GLOSS', fits: HIMALAYAN },
    ],
  },
  {
    slug: 'mirrors', name: 'Mirrors', mountNode: 'mirror_L', assetNodes: ['mirror_L', 'mirror_R'],
    parts: [
      { id: 'mirror-round', brandId: 'modco', name: 'Round Classic Mirrors', blurb: 'Pair of round mirrors on slim stems.', priceInr: 900, weightKg: 0.6, colorHex: '#d5d8da', finish: 'METALLIC', fits: ALL_BIKES },
      { id: 'mirror-folding', brandId: 'ghatgear', name: 'Folding Trail Mirrors', blurb: 'Pair that folds away on narrow trails.', priceInr: 1600, weightKg: 0.7, colorHex: '#1b1d1e', finish: 'MATTE', fits: ALL_BIKES },
      { id: 'mirror-bar-end', brandId: 'thumplab', name: 'Bar-End Mirrors', blurb: 'Pair of low mirrors at the grip ends.', priceInr: 1800, weightKg: 0.5, colorHex: '#2a2c2e', finish: 'SATIN', fits: { classic: DIRECT, hunter: DIRECT, himalayan: mod('Hand guards must be removed.') } },
    ],
  },
  {
    slug: 'wheels', name: 'Wheels', mountNode: 'wheel_front', assetNodes: ['wheel_front', 'wheel_rear'],
    parts: [
      { id: 'wheel-black-spoke', brandId: 'modco', name: 'Black Spoke Set', blurb: 'Black rims with steel spokes.', priceInr: 9500, weightKg: 15.5, colorHex: '#161616', finish: 'GLOSS', fits: { classic: DIRECT, hunterRetro: DIRECT, hunterMetro: mod('Needs a hub that takes the rear disc brake.') } },
      { id: 'wheel-ten-spoke-alloy', brandId: 'riderx', name: 'Ten-Spoke Alloy Set', blurb: 'Alloy wheels for tubeless tyres.', priceInr: 14500, weightKg: 13.8, colorHex: '#2e3133', finish: 'SATIN', fits: { classic: DIRECT, hunterRetro: mod('Needs a hub that takes the rear drum brake.'), hunterMetro: DIRECT } },
      { id: 'wheel-tubeless-spoke', brandId: 'thumplab', name: 'Tubeless Spoke Set', blurb: 'Spoked look with tubeless tyres.', priceInr: 19500, weightKg: 14.6, colorHex: '#c7cacc', finish: 'METALLIC', fits: J_SERIES },
      { id: 'wheel-rally-spoke', brandId: 'ghatgear', name: 'Rally Spoke Set', blurb: 'Heavy-duty 21/17 inch spoked wheels.', priceInr: 17500, weightKg: 15.2, colorHex: '#c78c1f', finish: 'METALLIC', fits: HIMALAYAN },
      { id: 'wheel-adv-tubeless', brandId: 'ghatgear', name: 'ADV Tubeless Spoke Set', blurb: 'Cross-spoked 21/17 inch tubeless wheels.', priceInr: 24000, weightKg: 14.4, colorHex: '#1a1c1d', finish: 'SATIN', fits: HIMALAYAN },
      { id: 'wheel-adv-alloy', brandId: 'riderx', name: 'ADV Road Alloy Set', blurb: '19/17 inch alloys for road touring.', priceInr: 26000, weightKg: 13.5, colorHex: '#3c4043', finish: 'SATIN', fits: { himalayan: mod('The 19-inch front wheel needs a different mudguard.') } },
    ],
  },
  {
    slug: 'luggage', name: 'Luggage', mountNode: 'rear_rack_mount',
    parts: [
      { id: 'luggage-rack', brandId: 'modco', name: 'Rear Rack', blurb: 'Steel rack with a pillion back rest.', priceInr: 1900, weightKg: 2.4, colorHex: '#1e1e1e', finish: 'MATTE', fits: J_SERIES },
      { id: 'luggage-tail-bag', brandId: 'ghatgear', name: '30 L Tail Bag', blurb: 'Strap-on bag with a rain cover.', priceInr: 2200, weightKg: 1.3, colorHex: '#30343a', finish: 'MATTE', fits: ALL_BIKES },
      { id: 'luggage-saddlebags', brandId: 'riderx', name: 'Canvas Saddlebags', blurb: 'Pair of waxed canvas bags with stays.', priceInr: 4800, weightKg: 3.6, colorHex: '#5f5a3c', finish: 'MATTE', fits: { classic: DIRECT, hunter: bracket('Needs saddle stays to clear the silencer.') } },
      { id: 'luggage-top-box', brandId: 'riderx', name: '45 L Top Box', blurb: 'Lockable box that holds a full-face helmet.', priceInr: 9500, weightKg: 5.1, colorHex: '#22262a', finish: 'SATIN', fits: HIMALAYAN },
      { id: 'luggage-alu-panniers', brandId: 'ghatgear', name: 'Aluminium Panniers', blurb: 'Two hard cases with a mounting frame.', priceInr: 28500, weightKg: 13.5, colorHex: '#b9bdc0', finish: 'METALLIC', fits: HIMALAYAN },
    ],
  },
  {
    slug: 'windscreens', name: 'Windscreens', mountNode: 'windscreen_mount',
    parts: [
      { id: 'screen-fly', brandId: 'thumplab', name: 'Café Fly Screen', blurb: 'Small tinted screen over the headlight.', priceInr: 1600, weightKg: 0.6, colorHex: '#2f3a40', finish: 'GLOSS', fits: J_SERIES },
      { id: 'screen-smoke', brandId: 'modco', name: 'Smoked Mid Screen', blurb: 'Takes the wind off your chest.', priceInr: 2200, weightKg: 0.9, colorHex: '#4a555c', finish: 'GLOSS', fits: { classic: DIRECT, hunter: bracket('Needs fork clamps for the 41 mm forks.') } },
      { id: 'screen-touring', brandId: 'riderx', name: 'Clear Touring Screen', blurb: 'Tall clear screen for the highway.', priceInr: 2900, weightKg: 1.4, colorHex: '#cfe3ee', finish: 'GLOSS', fits: J_SERIES },
      { id: 'screen-adv-short', brandId: 'modco', name: 'ADV Short Smoke Screen', blurb: 'Low screen for a clear view off road.', priceInr: 2400, weightKg: 0.7, colorHex: '#3b464c', finish: 'GLOSS', fits: HIMALAYAN },
      { id: 'screen-adv-tall', brandId: 'riderx', name: 'ADV Tall Screen', blurb: 'Adds 100 mm of wind protection.', priceInr: 3600, weightKg: 1.2, colorHex: '#d6e7f0', finish: 'GLOSS', fits: HIMALAYAN },
      { id: 'screen-adv-rally', brandId: 'ghatgear', name: 'Rally Tower Screen', blurb: 'Upright screen with a device mount.', priceInr: 4200, weightKg: 1.5, colorHex: '#aebdc6', finish: 'GLOSS', fits: HIMALAYAN },
    ],
  },
  {
    slug: 'paint', name: 'Paint and wraps', mountNode: null,
    parts: [
      { id: 'paint-matte-black', brandId: 'modco', name: 'Matte Black Wrap', blurb: 'Full wrap that peels off cleanly.', priceInr: 7500, weightKg: 0.3, colorHex: '#17181a', finish: 'MATTE', fits: ALL_BIKES },
      { id: 'paint-desert-sand', brandId: 'ghatgear', name: 'Desert Sand Wrap', blurb: 'Sand-coloured satin wrap.', priceInr: 8000, weightKg: 0.3, colorHex: '#c2a878', finish: 'SATIN', fits: ALL_BIKES },
      { id: 'paint-racing-green', brandId: 'thumplab', name: 'Racing Green Paint', blurb: 'Deep green respray with a clear coat.', priceInr: 12500, weightKg: 0.4, colorHex: '#0f3d2e', finish: 'GLOSS', fits: ALL_BIKES },
      { id: 'paint-copper', brandId: 'riderx', name: 'Burnt Copper Paint', blurb: 'Metallic copper respray.', priceInr: 14000, weightKg: 0.4, colorHex: '#9c4f26', finish: 'METALLIC', fits: ALL_BIKES },
    ],
  },
];
