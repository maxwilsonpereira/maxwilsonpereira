import { repertoire, encores, aiSeEuTePegoScoreNotice } from './show-repertoire.ts';

interface ShowScore {
  number: number;
  title: string;
  files: { label: string; file: string; highlight?: boolean }[];
  note?: string;
  unavailableNotice?: string;
}

const availableScores: ShowScore[] = [
  { number: 2, title: 'Some Enchanted Evening', files: [
    { label: 'Partitura · Tom C', file: 'some-enchanted-evening-c.pdf' },
  ] },
  { number: 3, title: 'The Way You Look Tonight', files: [
    { label: 'Letra com estrutura musical para o arranjo.', file: 'the-way-you-look-tonight-letra-arranjo.pdf', highlight: true },
    { label: 'Partitura · Tom Eb', file: 'the-way-you-look-tonight-eb.pdf' },
    { label: 'Partitura · Tom F', file: 'the-way-you-look-tonight-f.pdf' },
  ] },
  { number: 6, title: 'Somewhere', files: [
    { label: 'Partitura · Tom F', file: 'somewhere-west-side-story-il-divo-f.pdf' },
    { label: 'Letra · Max e Juliana', file: 'somewhere.pdf' },
  ] },
  { number: 7, title: 'Nella Fantasia', files: [
    { label: 'Partitura · Il Divo', file: 'nella-fantasia-il-divo.pdf' },
  ] },
  { number: 8, title: 'Hero', files: [
    { label: 'Partitura · Il Divo', file: 'hero-il-divo.pdf' },
    { label: 'Letra · Max e Juliana', file: 'hero.pdf' },
  ] },
  { number: 10, title: 'She', files: [
    { label: 'Partitura · Tom Db', file: 'she-elvis-costello-db.pdf' },
  ] },
  { number: 11, title: 'Now We Are Free', files: [
    { label: 'Partitura · Gladiator (Hans Zimmer)', file: 'now-we-are-free-gladiator-hans-zimmer.pdf' },
  ] },
  { number: 12, title: 'Think Of Me', files: [
    { label: 'Partitura · The Phantom of the Opera', file: 'think-of-me-phantom-of-the-opera.pdf' },
  ] },
  { number: 13, title: 'All I Ask Of You', note: 'Também no bis, número 18.', files: [
    { label: 'Partitura', file: 'all-i-ask-of-you.pdf' },
  ] },
  { number: 17, title: 'My Way', files: [
    { label: 'Partitura · Mi bemol maior (Eb) · Tom do show', file: 'my-way-eb.pdf' },
  ] },
];

export const showScores: ShowScore[] = [...repertoire, ...encores].map((song, index) => {
  const available = availableScores.find((score) => score.title === song.title);
  return {
    ...available,
    number: index + 1,
    title: song.title,
    files: available?.files ?? [],
    note: index >= repertoire.length ? 'Bis · mesma partitura do número 13.' : available?.note,
    unavailableNotice: available ? undefined : song.title === 'Ai Se Eu Te Pego'
      ? aiSeEuTePegoScoreNotice : 'Partitura não disponível.',
  };
});

export const completeLyrics = 'show-max-letras-lyrics.pdf';

export const scoreAssetPath = (file: string) => `/assets/show/letras-partituras/${file}`;
