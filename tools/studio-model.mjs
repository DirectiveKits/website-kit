// This module is shared by the browser editor and the kit importer. No DOM,
// file system, eval or HTML input from a draft. The templates own the markup.
export const designs = [
  {
    id: 'brochure', label: 'Brochure', name: 'Bold Trade', folder: 'templates/bold-trade',
    brand: 'Northside Plumbing', headline: 'We answer, and then we turn up.', emphasis: '',
    lead: 'Burst pipe, blocked drain or no hot water, anywhere from Chatswood to Hornsby. The number you hear on the doorstep is the number on the invoice.',
    tokens: ['accent', 'ink'],
    palettes: [['Signal', '#c0271a', '#16302c'], ['Marine', '#145891', '#12334b'], ['Berry', '#932350', '#371532']],
  },
  {
    id: 'showcase', label: 'Showcase', name: 'Kestrel Acoustics', folder: 'showcases/kestrel-audio',
    brand: 'Kestrel Acoustics', headline: 'Hear the room', emphasis: 'disappear.',
    lead: 'The K-01 pairs a milled aluminium waveguide with a birch cabinet. Designed for mastering rooms in Bristol.',
    tokens: ['amber', 'amber-ink'],
    palettes: [['Amber', '#e59b4c', '#f3b875'], ['Glacier', '#79c0ed', '#a3dbff'], ['Jade', '#80c6aa', '#a6e6ca']],
  },
  {
    id: 'interactive', label: 'Interactive', name: 'Marlow Roasters', folder: 'showcases/marlow-roasters',
    brand: 'Marlow', headline: 'Small-lot coffee,', emphasis: 'roasted for clarity.',
    lead: 'Four single-origin lots, roasted in small batches on a cast-iron drum. Every bag carries its roast date and the farm it came from.',
    tokens: ['terra', 'terra-d', 'forest', 'glow'],
    palettes: [['Clay', '#b84a27', '#96381b', '#1f3a2e', '#f0b79b'], ['Orchard', '#336044', '#1e4832', '#1d3429', '#bed6a0'], ['Plum', '#793857', '#5d2944', '#3d243c', '#f5bdd0']],
  },
];

export const limits = { brand: 32, headline: 52, emphasis: 36, lead: 190 };
export function initialDraft(id) {
  const { brand, headline, emphasis, lead } = designs.find(d => d.id === id);
  return { version: 1, tier: id, brand, headline, emphasis, lead, palette: 0 };
}

export function validateDraft(input) {
  const d = designs.find(design => design.id === input?.tier);
  if (!d || input.version !== 1 || !Number.isInteger(input.palette) || !d.palettes[input.palette]) {
    throw new Error('Choose a Website Kit design and colour scheme.');
  }
  const draft = initialDraft(d.id);
  for (const key of Object.keys(input)) {
    if (!Object.hasOwn(draft, key)) throw new Error('Unknown draft field.');
  }
  for (const [key, max] of Object.entries(limits)) {
    const value = input[key];
    if (typeof value !== 'string' || value.length > max || /[\u0000-\u001f\u007f]/u.test(value)
       || (!value.trim() && key !== 'emphasis') || (key === 'emphasis' && !d.emphasis && value)) {
      throw new Error('Check the ' + key + ' field (up to ' + max + ' characters).');
    }
    draft[key] = value.trim();
  }
  draft.palette = input.palette;
  return draft;
}

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');

export function colourRules(draft) {
  const d = designs.find(row => row.id === draft.tier);
  const colours = d.palettes[draft.palette];
  return d.tokens.map((token, i) => '--' + token + ': ' + colours[i + 1] + ';').join(' ');
}

function title(draft) {
  const text = escape(draft.headline);
  const tail = draft.emphasis ? ' <em>' + escape(draft.emphasis) + '</em>' : '';
  return (draft.tier === 'showcase' ? '<span>' + text + '</span>' : text) + tail;
}

export function renderFile(path, source, input) {
  const draft = validateDraft(input);
  if (path === 'styles.css') {
    return source + (draft.palette ? '\n:root { ' + colourRules(draft) + ' }\n' : '');
  }
  if (!path.endsWith('.html')) return source;
  const design = designs.find(d => d.id === draft.tier);
  // Match fixed source fragments in one pass, so an owner's words never become
  // another replacement expression or get interpreted as a second slot.
  const slots = new Map([[design.brand, escape(draft.brand)]]);
  if (path === 'index.html') {
    slots.set('<h1>' + title(initialDraft(design.id)) + '</h1>', '<h1>' + title(draft) + '</h1>');
    slots.set(design.lead, escape(draft.lead));
    for (const slot of slots.keys()) {
      if (!source.includes(slot)) throw new Error('The ' + design.name + ' template has changed. Refresh the studio export.');
    }
  }
  const pattern = [...slots.keys()].map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  return source.replace(new RegExp(pattern, 'g'), match => slots.get(match));
}
