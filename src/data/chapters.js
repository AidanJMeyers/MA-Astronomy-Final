// One module per lecture deck (Comins & Kaufmann, Discovering the Universe, 11th ed.).
// Chapter ids = chapter numbers. Only chapters with lecture slides are on the final,
// so Ch 5, 10, 12 and 15 are intentionally absent.
import ch01 from '../chapters/ch01_night_sky.jsx';
import ch02 from '../chapters/ch02_gravitation.jsx';
import ch03 from '../chapters/ch03_light_telescopes.jsx';
import ch04 from '../chapters/ch04_atoms_spectra.jsx';
import ch06 from '../chapters/ch06_solar_system_formation.jsx';
import ch07 from '../chapters/ch07_earth_moon.jsx';
import ch08 from '../chapters/ch08_terrestrial_planets.jsx';
import ch09 from '../chapters/ch09_outer_planets.jsx';
import ch11 from '../chapters/ch11_sun.jsx';
import ch13 from '../chapters/ch13_star_lives.jsx';
import ch14 from '../chapters/ch14_star_deaths.jsx';
import ch16 from '../chapters/ch16_milky_way.jsx';
import ch17 from '../chapters/ch17_galaxies.jsx';
import ch18 from '../chapters/ch18_quasars.jsx';
import ch19 from '../chapters/ch19_cosmology.jsx';
import ch20 from '../chapters/ch20_astrobiology.jsx';

export const chapters = [ch01, ch02, ch03, ch04, ch06, ch07, ch08, ch09, ch11, ch13, ch14, ch16, ch17, ch18, ch19, ch20];

// The four units the final's sections follow.
export const UNITS = [
  { name: 'Unit 1 — The Sky, Gravity & Light', ids: [1, 2, 3, 4] },
  { name: 'Unit 2 — The Solar System', ids: [6, 7, 8, 9] },
  { name: 'Unit 3 — The Sun & the Lives of Stars', ids: [11, 13, 14] },
  { name: 'Unit 4 — Galaxies, Cosmology & Life', ids: [16, 17, 18, 19, 20] }
];
export const unitOf = (id) => (UNITS.find((u) => u.ids.includes(id)) || UNITS[0]).name;
export const isPastQuiz = (q) => /quiz/i.test(q.source || '');
