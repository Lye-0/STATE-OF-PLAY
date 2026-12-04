import {browserExecutable} from './browser-launch.ts';
import {reactOptimizeDependencies} from '../scripts/vite-dependencies.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { requireLocalServerUrl, type LocalUrlProvider } from './vite-url.ts';

test('Vite URL: a listening server preserves its local URL', () => {
  const server: LocalUrlProvider = { resolvedUrls: { local: ['http://127.0.0.1:4173/'] } };
  assert.equal(requireLocalServerUrl(server), 'http://127.0.0.1:4173/');
});

test('Vite URL: production base path and URL encoding are preserved', () => {
  const url = 'http://127.0.0.1:4173/STATE-OF-PLAY/%E8%A9%A6%E9%A8%93/';
  assert.equal(requireLocalServerUrl({ resolvedUrls: { local: [url] } }), url);
});

test('Vite URL: null fails explicitly instead of bypassing the test', () => {
  assert.throws(() => requireLocalServerUrl({ resolvedUrls: null }, 'Vite production preview'),
    /Vite production preview: no local URL was resolved/);
});

test('Vite URL: an empty local array fails even when a network URL exists', () => {
  const server = { resolvedUrls: { local: [], network: ['http://192.0.2.1:4173/'] } };
  assert.throws(() => requireLocalServerUrl(server), /Ensure the server is listening/);
});

test('Vite URL: empty and whitespace URL values fail explicitly', () => {
  for (const url of ['', '   ']) {
    assert.throws(() => requireLocalServerUrl({ resolvedUrls: { local: [url] } }), /no local URL/);
  }
});

test('Vite URL: the first published local URL is chosen without guessing a port', () => {
  const server = { resolvedUrls: { local: ['http://127.0.0.1:49152/', 'http://localhost:49152/'] } };
  assert.equal(requireLocalServerUrl(server), 'http://127.0.0.1:49152/');
});

test('Vite URL: browser suites do not dereference nullable URLs or suppress their types', () => {
  for (const name of ['browser.ts', 'scrollbars.browser.ts', 'scrollbars.react.ts']) {
    const source = fs.readFileSync(new URL(name, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /resolvedUrls\s*[!.]/, name);
    assert.match(source, /requireLocalServerUrl\(/, name);
    assert.doesNotMatch(source, /@ts-(?:ignore|nocheck)/, name);
  }
});

test('CI assigns every verify stage once across bounded OS shards', () => {
  const manifest = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as { scripts: { verify: string } };
  const workflow = fs.readFileSync(new URL('../.github/workflows/verify.yml', import.meta.url), 'utf8');
  const expected = manifest.scripts.verify.split(' && ');
  const commands = [...workflow.matchAll(/^\s+run: (.+)$/gm)].map(match => match[1]);
  assert.deepEqual(commands.filter(command => expected.includes(command)), expected);
  const suites = ['preflight', 'gallery', 'relocation', 'controls', 'features', 'workbench', 'glass', 'expansion'];
  assert.match(workflow, /suite: \[preflight, gallery, relocation, controls, features, workbench, glass, expansion\]/);
  // Browser checks also require successful setup and continue collecting failures.
  // Read the complete condition so the gate cannot hide a real stage from this inventory.
  const assigned = [...workflow.matchAll(/^\s+if: ([^\r\n]+)\r?\n\s+run: (npm run \S+|npm test)$/gm)]
    .flatMap(([, condition, command]) => {
      const normalized = condition.trim().replace(/^\$\{\{\s*(.*?)\s*\}\}$/, '$1');
      const suite = normalized.match(/^(?:!cancelled\(\) && steps\.browser-ready\.outcome == 'success' && )?matrix\.suite == '([^']+)'$/)?.[1];
      return suite ? [{suite, command}] : [];
    });
  assert.deepEqual(assigned.map(({command}) => command), [...expected.filter(command => command !== 'npm run build'), 'npm run package']);
  for (const {suite} of assigned) assert.ok(suites.includes(suite), suite);
  assert.match(workflow, /if: matrix\.suite != 'preflight' && runner\.os == 'Linux'/);
  assert.match(workflow, /if: matrix\.suite != 'preflight' && runner\.os == 'Windows'/);
  assert.match(workflow, /name: verification-\$\{\{ matrix\.os \}\}-\$\{\{ matrix\.suite \}\}/);
});

test('CI retains the interaction and actual-paint regressions added with UI redesigns', () => {
  const {scripts} = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {scripts:Record<string,string>};
  const stages = scripts.verify.split(' && ');
  for (const name of ['test:browser-helpers', 'test:command-context', 'test:color-skeleton-timeline', 'test:wizard-search', 'test:navigation-tables']) {
    assert.ok(scripts[name], name+' must remain a runnable npm script');
    assert.equal(stages.filter(stage => stage === 'npm run '+name).length, 1, name+' must remain in verify exactly once');
  }
});


test('browser executables use the installed OS browser unless explicitly overridden', () => {
  assert.deepEqual(browserExecutable('chromium', {}), {});
  for (const executable of ['/opt/test/chrome', 'C:/fixture/chrome.exe']) {
    assert.deepEqual(browserExecutable('chromium', {CHROMIUM_PATH: executable}), {executablePath: executable});
    assert.deepEqual(browserExecutable('webkit', {CHROMIUM_PATH: executable}), {});
  }
  for (const name of fs.readdirSync(new URL('.', import.meta.url)).filter(name => name.endsWith('.browser.ts'))) {
    assert.doesNotMatch(fs.readFileSync(new URL(name, import.meta.url), 'utf8'), /executablePath[^;\n]*['"]\/usr\/bin\/chromium['"]/, name+' must not assume a Linux executable in CI');
  }
});

test('React fixture optimization includes SSR alongside client and JSX runtimes', () => {
  for (const entry of ['react','react-dom/client','react-dom/server','react/jsx-runtime','react/jsx-dev-runtime']) {
    assert.ok(reactOptimizeDependencies.includes(entry), 'missing fixture dependency: '+entry);
  }
});
