/* The guide's sections, grouped into the four lines that colour the chrome.
   One list, read by the top bar, the menu sheet and the home board. `key` is
   the value a page passes to the layout as `current`.

   `menu` gathers sections under one trigger in the wide nav ("Pokémon",
   "Others"); `lead` puts a rule under the first of them. `minor` makes a
   section a slim row on the home board: a page that is a view of a bigger one. */
export const LINES = [
  { key: 'world', label: 'World', sections: [
    { key: 'places', label: 'Places', path: 'places/', blurb: 'Every reachable place, with what the DexNav shows there.' },
    { key: 'gyms', label: 'Gyms', path: 'gyms/', blurb: 'Leaders, badges and full teams, in level order.' },
  ] },
  { key: 'mon', label: 'Pokémon', sections: [
    { key: 'dex', label: 'Dex', path: 'dex/', menu: 'Pokémon', lead: true, blurb: 'Regional dex, the off-dex gifts, the Alolan forms.' },
    { key: 'headbutt', label: 'Headbutt trees', path: 'headbutt/', menu: 'Pokémon', minor: true },
    { key: 'honey', label: 'Honey trees', path: 'honey/', menu: 'Pokémon', minor: true },
    { key: 'safari', label: 'Safari Zone', path: 'safari/', menu: 'Pokémon', minor: true },
    { key: 'outbreaks', label: 'Mass outbreaks', path: 'outbreaks/', menu: 'Pokémon', minor: true },
    { key: 'nondex', label: 'Not in the dex', path: 'not-in-dex/', menu: 'Pokémon', minor: true },
    { key: 'trades', label: 'Trades', path: 'trades/', blurb: 'Two ways to trade-evolve on one console.' },
    { key: 'gifts', label: 'Mystery Gift', path: 'gifts/', blurb: 'Every Wonder Card, in the order they went out.' },
  ] },
  { key: 'bag', label: 'Bag', sections: [
    { key: 'items', label: 'Items', path: 'items/', blurb: 'Seven pockets. Where each one is picked up or sold.' },
    { key: 'medals', label: 'Medals', path: 'medals/', blurb: 'What each does and where it is earned or bought.' },
  ] },
  { key: 'story', label: 'Others', sections: [
    { key: 'quests', label: 'Quests', path: 'quests/', menu: 'Others', blurb: 'Errands people offer you, and where the story stops.' },
    { key: 'sun', label: 'Sun Palace', path: 'sun-palace/', menu: 'Others', blurb: 'The gear puzzle, with a solver for your exact board.' },
    { key: 'aurora', label: 'Aurora dates', path: 'aurora/', menu: 'Others', blurb: 'The nights the Panotem aurora is up, and what evolves under it.' },
  ] },
];

/* which line a section key sits on; '' for the home page and anything else */
export const lineOf = (key) => LINES.find((l) => l.sections.some((s) => s.key === key))?.key || '';

/* a line's sections as the wide nav shows them: runs that share a `menu` become one entry */
export const navEntries = (line) => {
  const out = [];
  for (const s of line.sections) {
    const last = out[out.length - 1];
    if (s.menu && last?.menu === s.menu) last.items.push(s);
    else out.push(s.menu ? { menu: s.menu, items: [s] } : { section: s });
  }
  return out;
};
