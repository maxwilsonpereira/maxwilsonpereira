export const showMusic = [
  { number: 2, title: 'Some Enchanted Evening', tracks: [
    { description: 'Instrumental Piano (C)', filename: 'Some Enchanted Evening - Instrumental Piano (C).mp3' },
    { description: 'Max Wilson (Db - Max canta em C no show)', filename: 'Some enchanted evening - Max Wilson (Db - Max canta em C no show).mp3' },
  ] },
  { number: 4, title: 'Eu Nunca Mais Vou te Esquecer', tracks: [
    { description: 'Max Wilson', filename: 'Eu nunca mais vou te esquecer - Max Wilson.mp3' },
  ] },
  { number: 6, title: 'Somewhere', tracks: [
    { description: 'West Side Story (Geraldo e Max como DuplAlquimia)', filename: 'Somewhere - West Side Story - (Geraldo e Max como DuplAlquimia).mp3' },
    { description: 'Instrumental (F - Geraldo e Max como DuplAlquimia)', filename: 'Somewhere - West Side Story - Instrumental (F - Geraldo e Max como DuplAlquimia).mp3' },
  ] },
  { number: 10, title: 'Il Mondo', tracks: [
    { description: 'Il Volo (D to Eb) - Instrumental', filename: 'Il Mondo - Il Volo (D to Eb) - Instrumental .mp3' },
  ] },
  { number: 13, title: 'All I Ask of You', tracks: [
    { description: 'Instrumental', filename: 'All I Ask Of You - Instrumental .mp3' },
    { description: 'Max Wilson e Marina Elali', filename: 'All I Ask of You - Max Wilson e Marina Elali.mp3' },
  ] },
  { number: 14, title: 'Feeling Good', tracks: [
    { description: '(Dm audio meio tom abaixo do gravado, Geraldo e Max como DuplAlquimia)', filename: 'Feeling Good (Dm audio meio tom abaixo do gravado, Geraldo e Max como DuplAlquimia).mp3' },
  ] },
  { number: 15, title: 'Hero', tracks: [
    { description: 'Instrumental (G)', filename: 'Hero - Instrumental (G).mp3' },
  ] },
  { number: 16, title: 'Eu Sei que Vou te Amar', tracks: [
    { description: '(D) - Silvia e Max', filename: 'Eu sei que vou te amar (D) - Silvia e Max.mp3' },
    { description: 'Instrumental (D)', filename: 'Eu sei que vou te amar - Instrumental (D).mp3' },
  ] },
  { number: 17, title: 'Libiamo, ne’ lieti calici', tracks: [
    { description: '(La Traviata) - Instrumental', filename: 'Libiamo nei lieti calici (La Traviata) - Instrumental .mp3' },
  ] },
];

export const showAudioPath = (filename: string) => '/assets/show/mp3/' + filename
  .replace(/\.mp3$/i, '')
  .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.mp3';
