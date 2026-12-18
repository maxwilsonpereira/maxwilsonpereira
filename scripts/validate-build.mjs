import fs from 'node:fs/promises';
import path from 'node:path';
import { showScores as showScoreCatalogue, completeLyrics, scoreAssetPath } from '../src/data/show-scores.ts';
import { showMusic as showMusicCatalogue, showAudioPath } from '../src/data/show-music.ts';

const output = path.resolve('dist');
const locales = ['', 'en/', 'es/', 'de/'];
const translated = [
  'index.html',
  'pages/biografia.html',
  'pages/concerto.html',
  'pages/albums.html',
  'pages/videos.html',
  'pages/albums/tenori-amici.html',
  'pages/albums/quattro-sony.html',
  'pages/albums/so-in-love.html',
];
const portugueseOnly = [
  'pages/apoio-pix.html',
  'pages/albums/so-in-love-pix.html',
];
const showIntro = 'pages/infos-show.html';
const showMaterials = 'pages/infos-show/material-de-divulgacao.html';
const showScores = 'pages/infos-show/letras-e-partituras.html';
const showMusic = 'pages/infos-show/musicas-mp3.html';
const showScript = 'pages/infos-show/roteiro-de-palco.html';
const unlisted = [showIntro, showMaterials, showScores, showMusic, showScript];
const indexableTranslated = translated.filter((route) => route !== 'pages/albums/so-in-love.html');
const expected = [...locales.flatMap((locale) => translated.map((route) => `${locale}${route}`)), ...portugueseOnly, ...unlisted, '404.html'];
const issues = [];
const canonicalOwners = new Map();

async function exists(file) {
  try { await fs.access(file); return true; } catch { return false; }
}

for (const route of expected) {
  const file = path.join(output, ...route.split('/'));
  if (!(await exists(file))) { issues.push(`Missing route: /${route}`); continue; }
  const html = await fs.readFile(file, 'utf8');
  const count = (pattern) => [...html.matchAll(pattern)].length;
  if (count(/<title>[^<]+<\/title>/giu) !== 1) issues.push(`${route}: expected one title`);
  if (count(/<h1\b/giu) !== 1) issues.push(`${route}: expected one h1`);
  if (count(/<html\s+lang="[^"]+"/giu) !== 1) issues.push(`${route}: missing html lang`);
  if (route !== '404.html' && !unlisted.includes(route)) {
    if (count(/<meta\s+name="description"/giu) !== 1) issues.push(`${route}: expected one description`);
    if (count(/<link\s+rel="canonical"/giu) !== 1) issues.push(`${route}: expected one canonical`);
    if (count(/<meta\s+name="robots"/giu) !== 1) issues.push(`${route}: expected one robots directive`);
    for (const property of ['og:url', 'og:title', 'og:description', 'og:image', 'og:image:secure_url', 'og:image:type', 'og:image:width', 'og:image:height', 'og:image:alt']) {
      if (count(new RegExp(`<meta\\s+property="${property}"`, 'giu')) !== 1) issues.push(`${route}: expected one ${property}`);
    }
    for (const name of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
      if (count(new RegExp(`<meta\\s+name="${name}"`, 'giu')) !== 1) issues.push(`${route}: expected one ${name}`);
    }
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/iu)?.[1];
    const expectedPath = route.endsWith('index.html') ? route.slice(0, -'index.html'.length) : route;
    const expectedCanonical = `https://maxwilsonpereira.com.br/${expectedPath}`;
    if (canonical !== expectedCanonical) issues.push(`${route}: canonical mismatch (${canonical ?? 'missing'})`);
    if (canonical) {
      if (canonicalOwners.has(canonical)) issues.push(`${route}: duplicate canonical also used by ${canonicalOwners.get(canonical)}`);
      canonicalOwners.set(canonical, route);
    }
    const ogUrl = html.match(/<meta\s+property="og:url"\s+content="([^"]+)"/iu)?.[1];
    if (ogUrl !== canonical) issues.push(`${route}: og:url must match canonical`);
    const robots = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/iu)?.[1] ?? '';
    const shouldNoindex = route.endsWith('pages/albums/so-in-love.html') || unlisted.includes(route);
    if (shouldNoindex ? !robots.includes('noindex') : !robots.includes('index')) issues.push(`${route}: incorrect robots directive`);
    const isTranslated = translated.some((candidate) => route.endsWith(candidate));
    if (isTranslated && count(/<link\s+rel="alternate"\s+hreflang=/giu) !== 5) issues.push(`${route}: expected five hreflang links`);
    if (isTranslated && count(/<meta\s+property="og:locale:alternate"/giu) !== 3) issues.push(`${route}: expected three Open Graph locale alternates`);
    const jsonLd = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/giu)];
    if (jsonLd.length !== 1) issues.push(`${route}: expected one JSON-LD graph`);
    for (const match of jsonLd) {
      try { JSON.parse(match[1]); } catch { issues.push(`${route}: invalid JSON-LD`); }
    }
  }
  if (/<img\b(?![^>]*\balt=)[^>]*>/giu.test(html)) issues.push(`${route}: image missing alt text`);

  const isAlbumSection = /(?:^|\/)pages\/albums(?:\/[^/]+)?\.html$/u.test(route);
  if (isAlbumSection) {
    const localePrefix = route.match(/^(en|es|de)\//u)?.[1];
    const expectedAlbumsHref = `${localePrefix ? `/${localePrefix}` : ''}/pages/albums.html`;
    const activeNav = html.match(/<a\s+class="site-nav-link is-active"\s+href="([^"]+)"\s+aria-current="([^"]+)"/iu);
    const expectedCurrentState = route.endsWith('pages/albums.html') ? 'page' : 'location';
    if (activeNav?.[1] !== expectedAlbumsHref || activeNav?.[2] !== expectedCurrentState) {
      issues.push(`${route}: Albums navigation item must be active with aria-current="${expectedCurrentState}"`);
    }
  }

  if (route === 'pages/albums/so-in-love.html') {
    const dialogTag = html.match(/<dialog\b[^>]*id="payment-thank-you-modal"[^>]*>/iu)?.[0] ?? '';
    const dialogIndex = html.indexOf('id="payment-thank-you-modal"');
    const upgradeIndex = html.indexOf('supportDialog.showModal()');
    const mainIndex = html.indexOf('<main');
    if (!/\bopen\b/iu.test(dialogTag)) issues.push(`${route}: support dialog must be present and initially open`);
    if (dialogIndex < 0 || upgradeIndex < 0 || mainIndex < 0 || dialogIndex > upgradeIndex || upgradeIndex > mainIndex) {
      issues.push(`${route}: support dialog and modal upgrade must render before main content`);
    }
  }

  if (/^(?:en|es|de)\/pages\/albums\/so-in-love\.html$/u.test(route) && html.includes('payment-thank-you-modal')) {
    issues.push(`${route}: Portuguese support dialog must not render on international download routes`);
  }

  for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/giu)) {
    const value = match[1].split(/[?#]/u, 1)[0];
    if (!value || /^(?:[a-z]+:|\/\/|#)/iu.test(value)) continue;
    const target = value.startsWith('/')
      ? path.join(output, ...value.slice(1).split('/'))
      : path.resolve(path.dirname(file), value);
    if (!(await exists(target))) issues.push(`${route}: broken local reference ${value}`);
  }
}

for (const required of ['CNAME', 'robots.txt', 'llms.txt', 'sitemap.xml']) {
  if (!(await exists(path.join(output, required)))) issues.push(`Missing public file: ${required}`);
}

const sitemap = await fs.readFile(path.join(output, 'sitemap.xml'), 'utf8');
for (const route of [...locales.flatMap((locale) => indexableTranslated.map((item) => `${locale}${item}`)), ...portugueseOnly]) {
  const publicRoute = route.replace(/index\.html$/u, '');
  if (!sitemap.includes(`https://maxwilsonpereira.com.br/${publicRoute}`)) issues.push(`Sitemap missing /${publicRoute}`);
}
if (sitemap.includes('/pages/albums/so-in-love.html')) issues.push('Protected download route must not be in sitemap');
for (const route of unlisted) {
  if (sitemap.includes(`/${route}`)) issues.push(`${route}: unlisted route must not be in sitemap`);
}
if ([...sitemap.matchAll(/<url>/giu)].length !== 30) issues.push('Sitemap must contain exactly 30 indexable canonical URLs');

for (const route of unlisted) {
const showPage = await fs.readFile(path.join(output, ...route.split('/')), 'utf8');
if (!showPage.includes('content="noindex, nofollow, noarchive, nosnippet"')) issues.push('Unlisted show route must be noindex');
for (const pattern of [/<meta\s+name="description"/iu, /<link\s+rel="canonical"/iu, /<link\s+rel="alternate"\s+hreflang=/iu, /<meta\s+property="og:/iu, /<meta\s+name="twitter:/iu, /<script\s+type="application\/ld\+json"/iu]) {
  if (pattern.test(showPage)) issues.push(`Unlisted show route contains SEO markup: ${pattern}`);
}
if (showPage.includes('class="hero-bg"')) issues.push('Unlisted show route must not render a hero background');
}
if (await exists(path.join(output, 'pages', 'infos-show-21-dezembre.html'))) issues.push('Old show route must not exist');
if (await exists(path.join(output, 'pages', 'infos-show-21-dez.html'))) issues.push('Renamed show route must not exist at its old URL');
if (await exists(path.join(output, 'pages', 'infos-show-21-dez'))) issues.push('Renamed show materials directory must not exist at its old URL');
const introPage = await fs.readFile(path.join(output, ...showIntro.split('/')), 'utf8');
const showPage = await fs.readFile(path.join(output, ...showMaterials.split('/')), 'utf8');
const scoresPage = await fs.readFile(path.join(output, ...showScores.split('/')), 'utf8');
const scoreFiles = [...new Set([...scoresPage.matchAll(/href="(\/assets\/show\/letras-partituras\/[^"]+\.pdf)"/giu)].map((match) => match[1]))];
const expectedScoreFiles = [completeLyrics, ...showScoreCatalogue.flatMap((song) => song.files.map((file) => file.file))];
for (const file of expectedScoreFiles) {
  if (!scoreFiles.includes(scoreAssetPath(file))) issues.push(`Show scores must link to repertoire PDF: ${file}`);
}
if (scoreFiles.length !== new Set(expectedScoreFiles).size) issues.push('Show scores must only link to repertoire PDFs');
for (const asset of scoreFiles) {
  if (!scoresPage.includes(`href="${asset}" target="_blank"`) || !scoresPage.includes(`href="${asset}" download=`)) {
    issues.push(`Show score needs preview and download: ${asset}`);
  }
}
for (const route of unlisted) {
  const html = await fs.readFile(path.join(output, ...route.split('/')), 'utf8');
  const nav = html.match(/<nav\b[^>]*class="show-info-nav"[^>]*>([\s\S]*?)<\/nav>/iu)?.[1] ?? '';
  const links = [...nav.matchAll(/href="([^"]+)"/giu)].map((match) => match[1]);
  if (links.join(',') !== [showIntro, showScores, showScript, showMaterials].map((item) => `/${item}`).join(',')) {
    issues.push(`${route}: musician tabs must be Information, Musical material, Stage script, Promotion`);
  }
}
const musicPage = await fs.readFile(path.join(output, ...showMusic.split('/')), 'utf8');
const expectedMusicAssets = showMusicCatalogue.flatMap((song) => song.tracks.map((track) => showAudioPath(track.filename)));
for (const [name, html] of [['Material', scoresPage], ['Legacy music', musicPage]]) {
  const musicAssets = [...html.matchAll(/<a\b[^>]*\bdata-src="([^"]+\.mp3)"/giu)].map((match) => match[1]);
  if (musicAssets.length !== expectedMusicAssets.length || expectedMusicAssets.some((asset) => !musicAssets.includes(asset))) issues.push(name + ': must contain all catalogue MP3s once');
  if ([...html.matchAll(/<audio\b/giu)].length !== 1 || !html.includes('id="show-audio-dialog"')) issues.push(name + ': needs one modal audio player');
  for (const asset of expectedMusicAssets) {
    if (!html.includes('href="' + asset + '" download')) issues.push(name + ': audio needs download: ' + asset);
  }
  for (const file of expectedScoreFiles) {
    if (!html.includes('href="' + scoreAssetPath(file) + '"')) issues.push(name + ': missing PDF ' + file);
  }
  const song = html.match(/<li value="5"[^>]*>([\s\S]*?)<\/li>/u)?.[1] ?? '';
  if (song.includes('Sol maior (G)') || !song.includes('Fá maior (F)') || !song.includes('pois ela foi criada com SUNO AI.')) issues.push(name + ': Ai Se Eu Te Pego must use the F-major audio and retain its score notice without the outdated G-major warning');
}
if (!introPage.includes(`href="/${showMaterials}"`)) issues.push('Show intro must link to materials');
if (!showPage.includes(`href="/${showIntro}"`)) issues.push('Show materials must link back to intro');
if (introPage.includes('/assets/show-21-dezembro/')) issues.push('Show intro must not include promotional images');
for (const filename of ['BANNER_16x9.png', 'BANNER_IG_9x16.png']) {
  const assetPath = `/assets/show-21-dezembro/${filename}`;
  if (!(await exists(path.join(output, ...assetPath.slice(1).split('/'))))) issues.push(`Missing show image: ${assetPath}`);
  if (!showPage.includes(`src="${assetPath}"`) || !showPage.includes(`href="${assetPath}" download="${filename}"`)) {
    issues.push(`Show image lacks preview or download: ${filename}`);
  }
}
for (const route of expected.filter((route) => !unlisted.includes(route))) {
  const html = await fs.readFile(path.join(output, ...route.split('/')), 'utf8');
  if (unlisted.some((item) => html.includes(item))) issues.push(`${route}: link to unlisted show route`);
}

const robots = await fs.readFile(path.join(output, 'robots.txt'), 'utf8');
for (const required of ['User-agent: OAI-SearchBot', 'User-agent: ChatGPT-User', 'User-agent: *', 'Sitemap: https://maxwilsonpereira.com.br/sitemap.xml']) {
  if (!robots.includes(required)) issues.push(`robots.txt missing: ${required}`);
}

const llms = await fs.readFile(path.join(output, 'llms.txt'), 'utf8');
for (const required of ['https://maxwilsonpereira.com.br/', 'https://maxwilsonpereira.com.br/en/', 'https://maxwilsonpereira.com.br/es/', 'https://maxwilsonpereira.com.br/de/']) {
  if (!llms.includes(required)) issues.push(`llms.txt missing: ${required}`);
}

if (issues.length) {
  console.error(issues.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Validated ${expected.length} HTML routes, metadata, JSON-LD, local references, and sitemap coverage.`);
}
