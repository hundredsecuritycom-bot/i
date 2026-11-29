/**
 * Laser Glow Queen — Asset Path Constants (Phase 1)
 * ----------------------------------------
 * Central place for all uploaded/asset folder routes.
 *
 * Folder structure:
 *   assets/banner/     -> Header banner photos (carousel slides)
 *   assets/services/   -> "Our Services" section (11 slides)
 *   assets/doctors/    -> Doctor team section (2 slides)
 *   assets/svg-logos/  -> SVG / PNG logos & icons (categories, subs, why, clinic, gallery)
 *
 * NOTE: Static hosts (GitHub Pages / Cloudflare Pages) serve this as-is,
 * so public paths must be relative (e.g. "assets/banner/x.jpg").
 */

const ASSET_BASE = 'assets/';

const ASSET_PATHS = {
  banner:    'assets/banner/',
  services:  'assets/services/',
  doctors:   'assets/doctors/',
  svgLogos:  'assets/svg-logos/'
};

function resolveAssetUrl(folderKey, fileName) {
  const folder = ASSET_PATHS[folderKey] || ASSET_BASE;
  const name = String(fileName || '').replace(/^\/+/, '');
  return folder + name;
}

/* Slot map: every slot -> its target public path under assets/ */
const SERVICE_SLOTS = [
  { slot: 1,  name: 'Carbon Laser',                   path: 'assets/services/carbon-laser' },
  { slot: 2,  name: 'Hydrafacial',                    path: 'assets/services/hydrafacial' },
  { slot: 3,  name: 'Laser Hair Removal',             path: 'assets/services/laser-hair-removal' },
  { slot: 4,  name: 'CO2 Fractional Laser',           path: 'assets/services/co2-fractional-laser' },
  { slot: 5,  name: 'PRP + Microneedling',            path: 'assets/services/prp-microneedling' },
  { slot: 6,  name: 'BiBiGlow / Glass Skin Facial',   path: 'assets/services/bibiglow-glass-skin' },
  { slot: 7,  name: 'Mole / Wart / Skin Tag Removal', path: 'assets/services/mole-wart-skin-tag' },
  { slot: 8,  name: 'Freckles & Spot Removal',        path: 'assets/services/freckles-spot-removal' },
  { slot: 9,  name: 'Tattoo Removal',                 path: 'assets/services/tattoo-removal' },
  { slot: 10, name: 'Plasma Fibroblast',              path: 'assets/services/plasma-fibroblast' },
  { slot: 11, name: 'Stretch Marks Removal',          path: 'assets/services/stretch-marks' }
];

const DOCTOR_SLOTS = [
  { slot: 1, path: 'assets/doctors/doctor-1' },
  { slot: 2, path: 'assets/doctors/doctor-2' }
];

