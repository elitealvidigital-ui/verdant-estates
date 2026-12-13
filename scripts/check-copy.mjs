// Verifies that home-page copy keeps the character counts of the spec
// (Section 11 "Text & Numbers Inventory"). Run: npm run check:copy
import { home, residences, retreats, articles, brand } from '../src/data/siteConfig.js';

const H = home;
const byslug = (s) => retreats.find((r) => r.slug === s);
const rows = [
  ['Hero eyebrow', H.hero.eyebrow, 37],
  ['Hero H1 stage 1', H.hero.stages[0].join(' '), 35],
  ['Hero H1 stage 2', H.hero.stages[1].join(' '), 32],
  ['Hero H1 stage 3', H.hero.stages[2].join(' '), 32],
  ['Intro H2', H.intro.title.join(' '), 20],
  ['Intro body', H.intro.body, 294],
  ['Pillar 1', H.intro.pillars[0].join('/'), '5/13', (v) => v.split('/').map((x) => x.length).join('/')],
  ['Pillar 2', H.intro.pillars[1].join('/'), '6/17', (v) => v.split('/').map((x) => x.length).join('/')],
  ['Pillar 3', H.intro.pillars[2].join('/'), '7/15', (v) => v.split('/').map((x) => x.length).join('/')],
  ['Triptych display', H.triptych.title, 16],
  ['Holiday eyebrow', H.holiday.eyebrow, 13],
  ['Holiday H2', H.holiday.title, 16],
  ['Holiday subtitle', H.holiday.subtitle, 106],
  ['Group 1', H.holiday.groups[0].label, 12],
  ['Group 2', H.holiday.groups[1].label, 8],
  ['Card 1 eyebrow/title/desc', [byslug('ora').region, byslug('ora').name, byslug('ora').cardDesc].join('|'), '10/3/66', (v) => v.split('|').map((x) => x.length).join('/')],
  ['Card 2 eyebrow/title', [byslug('lakeshore').region, byslug('lakeshore').name].join('|'), '20/9', (v) => v.split('|').map((x) => x.length).join('/')],
  ['Card 3 eyebrow/title/desc', [byslug('mistral').region, byslug('mistral').name, byslug('mistral').cardDesc].join('|'), '20/7/47', (v) => v.split('|').map((x) => x.length).join('/')],
  ['Card 4 eyebrow/title', [byslug('ridgewood').region, byslug('ridgewood').name].join('|'), '22/9', (v) => v.split('|').map((x) => x.length).join('/')],
  ['Statement', H.statement.lines.join(' '), 37],
  ['Connectivity H2', H.connectivity.title.join(' '), 17],
  ['Connectivity body', H.connectivity.body, 127],
  ['Strip 1', `${H.connectivity.items[0].title}/${H.connectivity.items[0].sub}`, '21/14', (v) => v.split('/').map((x) => x.length).join('/')],
  ['Strip 2', `${H.connectivity.items[1].title}/${H.connectivity.items[1].sub}`, '13/17', (v) => v.split('/').map((x) => x.length).join('/')],
  ['Strip 3', `${H.connectivity.items[2].title}/${H.connectivity.items[2].sub}`, '15/20', (v) => v.split('/').map((x) => x.length).join('/')],
  ['Residences eyebrow', H.residences.eyebrow, 14],
  ['Residences H2', H.residences.title, 21],
  ['Active title', residences[0].title, 21],
  ['Location value', residences[0].location, 19],
  ['Built form', residences[0].builtForm, 5],
  ['Spec cards', residences[0].specs.map((s) => s.label).join('|'), '24/17/24/15', (v) => v.split('|').map((x) => x.length).join('/')],
  ['Tab sublines', residences[0].tabSub + '|' + residences[3].tabSub, '19/19', (v) => v.split('|').map((x) => x.length).join('/')],
  ['Value heading', H.valueStory.heading, 40],
  ['Value 1 word/text', `${H.valueStory.stages[0].word}|${H.valueStory.stages[0].text}`, '7/177', (v) => v.split('|').map((x) => x.length).join('/')],
  ['Value 2 word/text', `${H.valueStory.stages[1].word}|${H.valueStory.stages[1].text}`, '9/118', (v) => v.split('|').map((x) => x.length).join('/')],
  ['Value 3 word/text', `${H.valueStory.stages[2].word}|${H.valueStory.stages[2].text}`, '8/114', (v) => v.split('|').map((x) => x.length).join('/')],
  ['Customizer', H.customizer.lines.join(' '), 37],
  ['Insights heading', H.insights.title.join(' '), 18],
  ['Insight 1 title', articles.find((a) => a.slug === H.insights.slugs[0]).title, 79],
  ['Insight 2 title', articles.find((a) => a.slug === H.insights.slugs[1]).title, 75],
  ['Contact H2', H.contact.title.join(' '), 32],
  ['Contact subtitle', H.contact.subtitle, 92],
  ['Consent', H.contact.consent, 176],
  ['Footer tagline', brand.tagline, 102],
  ['Footer address', brand.addressLines.join(' '), 75],
  ['Phone', brand.phone, 15],
  ['Email', brand.email, 21],
  ['Hours', brand.hours, 19],
  ['Credit', brand.credit, 26],
  ['Retreat hero desc', byslug('ridgewood').heroDesc, 112],
];

let fail = 0;
for (const [label, value, target, fmt] of rows) {
  const got = fmt ? fmt(value) : value.length;
  const ok = String(got) === String(target);
  if (!ok) fail += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label.padEnd(28)} target ${String(target).padEnd(12)} got ${got}`);
}
console.log(`\n${rows.length - fail}/${rows.length} copy blocks match the spec character counts.`);
process.exit(fail ? 1 : 0);
