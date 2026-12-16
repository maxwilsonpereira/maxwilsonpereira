export const showMusic = [
  { number: 2, title: 'Some Enchanted Evening', tracks: [
    { description: 'Max Wilson (Db - Max canta em C no show)', filename: 'Some enchanted evening - Max Wilson (Db - Max canta em C no show).mp3' },
    { description: 'Instrumental Piano (C)', filename: 'Some Enchanted Evening - Instrumental Piano (C).mp3' },
  ] },
  { number: 4, title: 'Eu Nunca Mais Vou te Esquecer', tracks: [
    { description: 'Max Wilson', filename: 'Eu nunca mais vou te esquecer - Max Wilson.mp3' },
  ] },
  { number: 5, title: 'Ai Se Eu Te Pego', tracks: [
    { description: 'Max Wilson · Versão romântica · Fá maior (F) · Áudio transposto digitalmente um tom abaixo para o tom do show. Por esse motivo, o timbre original da gravação está alterado.', filename: 'Ai Se Eu Te Pego versão romântica - Max Wilson (F, TRANSPOSED DOWN A TONE).mp3' },
  ] },
  { number: 6, title: 'Somewhere', tracks: [
    { description: 'West Side Story (Geraldo e Max como DuplAlquimia)', filename: 'Somewhere - West Side Story - (Geraldo e Max como DuplAlquimia).mp3' },
    { description: 'Instrumental (F - Geraldo e Max como DuplAlquimia)', filename: 'Somewhere - West Side Story - Instrumental (F - Geraldo e Max como DuplAlquimia).mp3' },
    { description: 'Segunda voz · Referência para estudo', filename: 'Somewhere - Second Voice Reference.mp3' },
  ] },
  { number: 8, title: 'Hero', tracks: [
    { description: 'Max Wilson, Tatiana Anderson e Fernando Hernandez (2023)', filename: 'Hero (Mariah Carey) - Max Wilson, Tatiana Anderson e Fernando Hernandez (2023).mp3' },
    { description: 'Segunda voz · Referência para estudo', filename: 'Hero - Second Voice Reference.mp3' },
    { description: 'Segunda voz · Referência para estudo (2ª opção)', filename: 'Hero - Second Voice Reference (2nd option).mp3' },
    { description: 'Instrumental (G)', filename: 'Hero - Instrumental (G).mp3' },
  ] },
  { number: 10, title: 'She', tracks: [
    { description: 'Max', filename: 'She (Charles Aznavour) - Max Wilson (2019).mp3' },
  ] },
  { number: 13, title: 'All I Ask of You', tracks: [
    { description: 'Max Wilson e Marina Elali', filename: 'All I Ask of You - Max Wilson e Marina Elali.mp3' },
    { description: 'Instrumental', filename: 'All I Ask Of You - Instrumental .mp3' },
  ] },
  { number: 14, title: 'La Vie En Rose', tracks: [
    { description: 'Sylvia Massari · Musical Chatô', filename: 'La Vie En Rose (Musical Chatô) - Sylvia Massari.mp3' },
  ] },
  { number: 16, title: 'Eu Sei que Vou te Amar', tracks: [
    { description: '(D) - Silvia e Max', filename: 'Eu sei que vou te amar (D) - Silvia e Max.mp3' },
    { description: 'Instrumental (D)', filename: 'Eu sei que vou te amar - Instrumental (D).mp3' },
  ] },
  { number: 17, title: 'My Way', tracks: [
    { description: 'Max Wilson · Mi bemol maior (Eb) · Áudio transposto digitalmente um semitom abaixo para o tom do show. Por esse motivo, o timbre original da gravação está alterado.', filename: 'My Way - Max Wilson (Eb, TRANSPOSED DOWN A SEMITONE).mp3' },
  ] },
];

export const showAudioPath = (filename: string) => '/assets/show/mp3/' + filename
  .replace(/\.mp3$/i, '')
  .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.mp3';

export const showAudioTrackId = (filename: string) => 'show-track-' + showAudioPath(filename).split('/').pop()!.replace(/\.mp3$/, '');

export const getShowAudioReference = (title: string) => {
  const song = showMusic.find((song) => song.title.toLowerCase() === title.toLowerCase());
  if (!song) return undefined;
  const track = song.tracks[0];
  return { track, instrumental: /instrumental/i.test(track.description) };
};
