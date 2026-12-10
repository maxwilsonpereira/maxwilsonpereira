export const showScores = [
  { number: 2, title: 'Some Enchanted Evening', files: [
    { label: 'Partitura · Tom C', file: 'some-enchanted-evening-c.pdf' },
  ] },
  { number: 3, title: 'The Way You Look Tonight', files: [
    { label: 'Partitura · Tom Eb', file: 'the-way-you-look-tonight-eb.pdf' },
    { label: 'Partitura · Tom F (alternativa)', file: 'the-way-you-look-tonight-f.pdf' },
  ] },
  { number: 6, title: 'Somewhere', files: [
    { label: 'Partitura · Tom F', file: 'somewhere-west-side-story-il-divo-f.pdf' },
    { label: 'Letra', file: 'somewhere.pdf' },
  ] },
  { number: 7, title: 'Let Me Fall', files: [
    { label: 'Partitura · Josh Groban', file: 'let-me-fall-josh-groban.pdf' },
  ] },
  { number: 8, title: 'Tonight', files: [
    { label: 'Partitura · West Side Story', file: 'tonight-west-side-story.pdf' },
  ] },
  { number: 9, title: 'Nella Fantasia', files: [
    { label: 'Partitura · Il Divo', file: 'nella-fantasia-il-divo.pdf' },
  ] },
  { number: 10, title: 'Il Mondo', files: [
    { label: 'Partitura · Tom D', file: 'il-mondo-g-meccia-e-sbriccoli-c-pes-i-greco-d.pdf' },
    { label: 'Letra', file: 'il-mondo.pdf' },
  ] },
  { number: 12, title: 'The Phantom of the Opera', files: [
    { label: 'Partitura · Dueto', file: 'the-phantom-of-the-opera-duet-andrew-lloyd-webber.pdf' },
  ] },
  { number: 13, title: 'All I Ask of You', files: [
    { label: 'Partitura', file: 'all-i-ask-of-you.pdf' },
  ] },
  { number: 14, title: 'Feeling Good', files: [
    { label: 'Partitura · Tom Dm', file: 'feeling-good-michael-buble-dm.pdf' },
    { label: 'Letra', file: 'feeling-good.pdf' },
  ] },
  { number: 15, title: 'Hero', files: [
    { label: 'Partitura · Il Divo', file: 'hero-il-divo.pdf' },
    { label: 'Letra', file: 'hero.pdf' },
  ] },
  { number: 17, title: 'Libiamo, ne’ lieti calici', files: [
    { label: 'Partitura · La Traviata', file: 'libiamo-brindisi-la-traviata-verdi.pdf' },
    { label: 'Letra · Brindisi', file: 'brindisi.pdf' },
  ] },
];

export const completeLyrics = 'show-max-letras-lyrics.pdf';
export const additionalScore = 'non-ti-scordar-di-me.pdf';
export const scoreAssetPath = (file: string) => `/assets/show/letras-partituras/${file}`;
