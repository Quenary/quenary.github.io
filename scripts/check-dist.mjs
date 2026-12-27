import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const adsHash =
  '0ad9e911106983d41edbfdecfc0bb580711e02cc230284173189c0ea46a7702c';
const appAdsHash =
  '03bcab9c39e359072f6f8282f1ea421bc3a57f256a133b7e5a750e2648facabb';

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, files);
    else files.push(path);
  }
  return files;
}

const required = [
  'dist/index.html',
  'dist/en/index.html',
  'dist/ru/index.html',
  'dist/ads.txt',
  'dist/app-ads.txt',
  'dist/favicon.png',
  'dist/googlefd374077928e1f42.html',
];

for (const path of required) {
  statSync(path);
}

if (sha256('dist/ads.txt') !== adsHash) {
  throw new Error('dist/ads.txt hash mismatch');
}
if (sha256('dist/app-ads.txt') !== appAdsHash) {
  throw new Error('dist/app-ads.txt hash mismatch');
}
if (sha256('public/ads.txt') !== adsHash) {
  throw new Error('public/ads.txt hash mismatch');
}
if (sha256('public/app-ads.txt') !== appAdsHash) {
  throw new Error('public/app-ads.txt hash mismatch');
}

const pdfs = walk('dist').filter((path) => path.toLowerCase().endsWith('.pdf'));
if (pdfs.length > 0) {
  throw new Error(`PDF files found in dist: ${pdfs.join(', ')}`);
}

const root = readFileSync('dist/index.html', 'utf8');
if (
  !root.includes('navigator.languages?.[0]') ||
  !root.includes('location.replace') ||
  !root.includes('/en/')
) {
  throw new Error('root locale detector is missing');
}

const en = readFileSync('dist/en/index.html', 'utf8');
const ru = readFileSync('dist/ru/index.html', 'utf8');
if (!en.includes('lang="en"') || !ru.includes('lang="ru"')) {
  throw new Error('localized html lang is missing');
}
if (
  !en.includes('id="screenshot-dialog"') ||
  !ru.includes('id="screenshot-dialog"')
) {
  throw new Error('screenshot dialog is missing');
}
if (
  !en.includes('data-screenshot-open') ||
  !ru.includes('data-screenshot-open')
) {
  throw new Error('screenshot open controls are missing');
}
if (
  !en.includes('data-screenshot-prev') ||
  !en.includes('data-screenshot-next') ||
  !ru.includes('data-screenshot-prev') ||
  !ru.includes('data-screenshot-next')
) {
  throw new Error('screenshot dialog navigation is missing');
}
if (!en.includes('>Support<') || !ru.includes('>Поддержать<')) {
  throw new Error('localized support label is missing');
}
if (
  !en.includes('fetchpriority="high"') ||
  !ru.includes('fetchpriority="high"')
) {
  throw new Error('priority cover image is missing');
}
if (
  !en.includes('tugtainer: Screenshot 1') ||
  !ru.includes('tugtainer: Скриншот 1')
) {
  throw new Error('localized screenshot thumb labels are missing');
}
if (
  !ru.includes(
    'Приложение для автоматического обновления контейнеров Docker/Podman с веб-интерфейсом',
  )
) {
  throw new Error('updated tugtainer copy is missing');
}
if (
  !en.includes(
    'Lightweight Google Antigravity patcher for macOS, Linux, and Windows without extra dependencies.',
  ) ||
  !ru.includes(
    'Легковесный патчер Google Antigravity для macOS, Linux и Windows без лишних зависимостей',
  )
) {
  throw new Error('updated antigravity-patcher copy is missing');
}
if (en.includes('(bash, powershell)') || ru.includes('(bash, powershell)')) {
  throw new Error(
    'antigravity-patcher description still mentions bash/powershell',
  );
}
if (
  !en.includes('>TypeScript<') ||
  !en.includes('>Swift<') ||
  !en.includes('>Java<') ||
  !ru.includes('>TypeScript<') ||
  !ru.includes('>Swift<') ||
  !ru.includes('>Java<')
) {
  throw new Error('capacitor-yandex-ads tags are missing');
}
if (
  ru.includes('Python (FastAPI) + Angular') ||
  en.includes('Python (FastAPI) + Angular')
) {
  throw new Error('project descriptions still mention technologies in prose');
}

console.log('dist checks passed');
