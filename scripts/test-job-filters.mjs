import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const { nodes } = JSON.parse(read('workflows/job_search_automation.json'));
const header = read('data/viec-lam.csv').split('\n')[0].trim();
const now = Date.parse('2026-12-13T07:00:00+07:00');
class Clock extends Date {
  constructor(...args) { super(...(args.length ? args : [now])); }
  static now() { return now; }
}
const at = hours => new Date(now + hours * 3600000).toISOString();
const postings = [
  { datePosted: at(-49) },
  { datePosted: at(-48), validThrough: at(72) },
  { datePosted: at(-24), validThrough: at(73) },
  { datePosted: '2026-12-13', validThrough: '2026-12-13' },
  { validThrough: at(0) }, { validThrough: '2026-12-12' },
  { validThrough: undefined }, { validThrough: '2027-02-30' },
  { title: 'QA thực phẩm' }, { title: 'Kinh doanh phần mềm' },
  { datePosted: at(1) }, { datePosted: at(-337) },
  { datePosted: '2026-12-12T23:00:00+07:00', validThrough: at(1) },
  { title: 'Kế toán' }, { title: 'QC', industry: 'Software' },
];
const pages = postings.map(fields => ({ json: { body: '<script type="application/ld+json">' +
  JSON.stringify({ '@type': 'JobPosting', title: 'Tester', hiringOrganization: { name: 'A & B' },
    jobLocationType: 'TELECOMMUTE', datePosted: at(-1), validThrough: at(100), ...fields }) + '</script>' } }));
const results = { 'Cấu hình': { chatId: 'test' } };
const lookup = name => ({
  first: () => ({ json: results[name] }),
  all: () => pages.map((_, i) => ({ json: { url: 'https://vn.joboko.com/job-xvi' + i } })),
});
let csv = header + '\njoboko%3A14,joboko%3A14\n';
const helpers = { getBinaryDataBuffer: () => Buffer.from(csv), prepareBinaryData: data => data };
async function run(name) {
  const code = nodes.find(node => node.name === name).parameters.jsCode;
  const execute = new (async () => {}).constructor('$', '$input', 'Date', code);
  const [item] = await execute.call({ helpers }, lookup, { all: () => pages }, Clock);
  results[name] = item.json;
  return item;
}
const scan = await run('Chuẩn hóa và lọc việc làm');
assert.deepEqual(scan.json.jobs.map(j => j.id), [14,3,12,2,1,0].map(i => 'joboko:' + i));
scan.json.jobs.push(scan.json.jobs[1]);
const summary = await run('Loại trùng và lập tóm tắt');
assert.equal(summary.json.newCount, 5);
const { json: { text } } = await run('Chia thông báo Telegram');
assert.equal(text.match(/Mới trong 24 giờ/g).length, 3);
assert.equal(text.match(/Mới trong 48 giờ/g).length, 1);
assert.equal(text.match(/Sắp hết hạn/g).length, 3);
assert.match(text, /16\/12\/2026/);
assert.match(text, /A &amp; B/);
csv += summary.binary.data.toString();
assert.equal((await run('Loại trùng và lập tóm tắt')).json.newCount, 0);
assert.match((await run('Chia thông báo Telegram')).json.text, /Hôm nay không có tin việc làm mới phù hợp/);
console.log('Job filters, ordering, expiry warnings and repeat delivery checks passed.');
