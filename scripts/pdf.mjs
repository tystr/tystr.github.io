// Prints the built /resume-pdf page to dist/tyler-stroud-resume.pdf with Chrome or Edge.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const browser = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/microsoft-edge',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe'),
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find((path) => path && existsSync(path));
if (!browser) throw new Error('Chrome or Edge is needed to make the PDF. Set CHROME_PATH to its location.');

const page = resolve('dist/resume-pdf/index.html');
const pdf = resolve('dist/tyler-stroud-resume.pdf');
const html = readFileSync(page, 'utf8');
const profile = mkdtempSync(join(tmpdir(), 'resume-pdf-'));
const args = ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${profile}`];
if (process.env.CI) args.push('--no-sandbox');

// If the resume runs past two pages, shrink it a little and print again.
let pages;
try {
  for (const zoom of [1, 0.98, 0.96, 0.94, 0.92]) {
    writeFileSync(page, html.replace('<body>', `<body style="zoom: ${zoom}">`));
    execFileSync(browser, [...args, `--print-to-pdf=${pdf}`, pathToFileURL(page).href], { stdio: ['ignore', 'ignore', 'inherit'], timeout: 60_000 });
    pages = (readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page\b/g) ?? []).length;
    console.log(`Resume PDF has ${pages} pages at ${zoom * 100}% size`);
    if (pages <= 2) break;
  }
} finally {
  rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
if (pages !== 2) throw new Error(`The resume PDF must be two pages, but it has ${pages}. Adjust the text in src/resume.ts.`);
rmSync(resolve('dist/resume-pdf'), { recursive: true });
