// Guard for the click tester itself. Run from btd/: node tools/tests/clicktest-self.js
// The fixture has one truly dead button, one no-op follow-up, an already-open tab and a button that fills a textarea.
// The tester must flag exactly the two dead ones (lesson 2026-12-11: open tabs and form fills were false alarms,
// and smooth scrolling made 20 real buttons look "can't be clicked").
const { execFileSync } = require('child_process'); const path = require('path');
let out; try { out = execFileSync('node', [path.join(__dirname, '..', 'clicktest.js'), path.join(__dirname, 'fixtures', 'clicktest-fixture.html')], { encoding: 'utf8' }); } catch (e) { out = e.stdout; }
const d = JSON.parse(out.slice(out.indexOf('{'), out.lastIndexOf('}') + 1));
const want = ['Dead button', 'B › B open'];
if (JSON.stringify(d.deadList) !== JSON.stringify(want)) { console.log('FAIL clicktest-self: got', d.deadList, 'want', want); process.exit(1); }
console.log('PASS clicktest-self');
