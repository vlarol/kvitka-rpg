// Перемикання рівнів: дані рівня підставляються в ті самі об'єкти, які імпортує app.js.
import * as D from './data.js?v=202611291253';
import * as C from './campaign.js?v=202611291253';
import * as L2 from './level2.js?v=202611291253';

const copy = o => JSON.parse(JSON.stringify(o));
// Знімок рівня 1 (як він описаний у data.js / campaign.js)
const L1 = {
  CHARACTERS: D.CHARACTERS.slice(), ROOMS: D.ROOMS.slice(), ROOM_LINKS: copy(D.ROOM_LINKS), ROBOTS: D.ROBOTS.slice(),
  EVENTS: D.EVENTS.slice(), CAMPAIGN: { ...C.CAMPAIGN }, THREAT_STAGES: copy(C.THREAT_STAGES), OBJECTIVES: C.OBJECTIVES.slice(),
  ROUND_EVENTS: C.ROUND_EVENTS.slice(), GRETA_LINES: copy(C.GRETA_LINES), INTRO_SLIDES: C.INTRO_SLIDES.slice(), ENDINGS: []
};
let L2data = null;
function level2() {
  if (L2data) return L2data;
  const links = copy(L1.ROOM_LINKS); delete links.OUT; for (const k in links) links[k] = links[k].filter(x => x !== 'OUT');
  Object.assign(links, L2.ROOM_LINKS_EXTRA);
  L2data = {
    CHARACTERS: L2.CHARACTERS, ROOMS: L2.buildRooms(), ROOM_LINKS: links, ROBOTS: L2.ROBOTS, EVENTS: L2.EVENTS,
    CAMPAIGN: L2.CAMPAIGN, THREAT_STAGES: L2.THREAT_STAGES, OBJECTIVES: L2.OBJECTIVES, ROUND_EVENTS: L2.ROUND_EVENTS,
    GRETA_LINES: L2.GRETA_LINES, INTRO_SLIDES: L2.SLIDES, ENDINGS: L2.ENDINGS
  };
  return L2data;
}
const fillArr = (a, b) => { a.length = 0; a.push(...b); };
const fillObj = (a, b) => { for (const k of Object.keys(a)) delete a[k]; Object.assign(a, b); };

export const LEVELS = { 1: 'КОРАБЕЛЬ STS-187', 2: 'ПЛАНЕТА ХАНАН' };
export const L2_OFF = L2.OFF_BY_DEFAULT;
export const L2_START_TEXT = L2.START_TEXT;
let current = 1;
export const currentLevel = () => current;

// Повертає true, якщо рівень змінився.
export function applyLevel(n) {
  n = n === 2 ? 2 : 1;
  if (n === current) return false;
  const d = n === 2 ? level2() : L1;
  fillArr(D.CHARACTERS, d.CHARACTERS); fillObj(D.CHAR_BY_ID, Object.fromEntries(d.CHARACTERS.map(c => [c.id, c])));
  fillArr(D.ROOMS, d.ROOMS); fillObj(D.ROOM_BY_ID, Object.fromEntries(d.ROOMS.map(r => [r.id, r])));
  fillObj(D.ROOM_LINKS, copy(d.ROOM_LINKS));
  fillArr(D.ROBOTS, d.ROBOTS); fillObj(D.ROBOT_BY_ID, Object.fromEntries(d.ROBOTS.map(r => [r.id, r])));
  fillArr(D.EVENTS, d.EVENTS);
  fillObj(C.CAMPAIGN, { ...d.CAMPAIGN });
  fillObj(C.THREAT_STAGES, d.THREAT_STAGES);
  fillArr(C.OBJECTIVES, d.OBJECTIVES); fillObj(C.OBJ_BY_ID, Object.fromEntries(d.OBJECTIVES.map(o => [o.id, o])));
  fillArr(C.ROUND_EVENTS, d.ROUND_EVENTS);
  fillArr(C.GRETA_LINES, d.GRETA_LINES);
  fillArr(C.INTRO_SLIDES, d.INTRO_SLIDES);
  fillArr(C.ENDINGS, d.ENDINGS);
  current = n;
  return true;
}
