// Prints the built /resume-pdf page to dist/tyler-stroud-resume.pdf with Chrome or Edge.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const browser = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find((path) => path && existsSync(path));
if (!browser) throw new Error('Chrome or Edge is needed to make the PDF. Set CHROME_PATH to its location.');

const page = resolve('dist/resume-pdf/index.html');
const pdf = resolve('dist/tyler-stroud-resume.pdf');
const args = ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${mkdtempSync(join(tmpdir(), 'resume-pdf-'))}`];
if (process.env.CI) args.push('--no-sandbox');
execFileSync(browser, [...args, `--print-to-pdf=${pdf}`, pathToFileURL(page).href], { stdio: 'ignore', timeout: 60_000 });
rmSync(resolve('dist/resume-pdf'), { recursive: true });

const pages = (readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page\b/g) ?? []).length;
console.log(`${pages === 2 ? '' : '::warning::'}Resume PDF has ${pages} pages`);
