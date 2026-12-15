export interface ShowSong {
  title: string;
  note: string;
  performers: string;
  duration: string;
  key: string;
}

export const repertoire: ShowSong[] = [
  { title: 'Overture orquestra', note: '', performers: 'Orquestra', duration: '4 min', key: '' },
  { title: 'Some Enchanted Evening', note: '', performers: 'Solo · Max', duration: '3 min 30 s', key: 'C' },
  { title: 'The Way You Look Tonight', note: '', performers: 'Solo · Max', duration: '3 min 30 s', key: 'Eb' },
  { title: 'Eu Nunca Mais Vou Te Esquecer', note: '', performers: 'Solo · Max', duration: '3 min 30 s', key: '' },
  { title: 'Ai Se Eu Te Pego', note: 'versão romântica', performers: 'Solo · Max', duration: '1 min 30 s', key: 'F' },
  { title: 'Somewhere', note: '', performers: 'Dueto · Max e Juliana', duration: '3 min', key: 'F' },
  { title: 'Nella Fantasia', note: '', performers: 'Solo · Juliana', duration: 'A definir', key: '' },
  { title: 'Hero', note: '', performers: 'Dueto · Max e Juliana', duration: '4 min', key: '' },
  { title: 'Intermezzo orquestra', note: 'Cinema Paradiso, já emendando no próximo número', performers: 'Orquestra', duration: '4 min', key: '' },
  { title: 'She', note: '', performers: 'Solo · Max', duration: '4 min', key: 'Db' },
  { title: 'Now We Are Free', note: '', performers: 'Solo · Juliana', duration: '3 min 40 s', key: '' },
  { title: 'Think Of Me', note: '', performers: 'Solo · Juliana', duration: '3 min 40 s', key: '' },
  { title: 'All I Ask Of You', note: '', performers: 'Dueto · Max e Juliana', duration: '3 min 40 s', key: '' },
  { title: 'La Vie En Rose', note: '', performers: 'Solo · Sylvia', duration: '3 min 40 s', key: '' },
  { title: 'Ave Maria No Morro', note: '', performers: 'Solo · Sylvia', duration: '3 min 30 s', key: '' },
  { title: 'Eu Sei Que Vou Te Amar', note: '', performers: 'Dueto · Max e Sylvia', duration: '1 min 40 s', key: 'D' },
  { title: 'My Way', note: 'Frank Sinatra', performers: 'Solo · Max', duration: '3 min 40 s', key: 'Eb' },
];

export const encores: ShowSong[] = [
  { title: 'All I Ask Of You', note: '', performers: 'Dueto · Max e Juliana', duration: '3 min 30 s', key: '' },
];

export const songReferences: Record<string, string> = {
  'Hero': 'https://youtu.be/bw-21fF5r9A?si=cJp4-qZaRsWctQEn',
  'She': 'https://youtu.be/9mADagwx63w?si=FENa_hNqlyyLiMZG',
  'Now We Are Free': 'https://youtu.be/QpbzTvwPo9k?si=8lC_RSXgc_leUqHg',
  'My Way': 'https://youtu.be/3OcUY6PW8Z8?si=drPQjmv8Dpwm49OV',
};

export const myWayNotice = 'Atenção: o vídeo de referência está em Fá maior (F). No show, Max cantará em Mi bemol maior (Eb), conforme a partitura disponibilizada. A estrutura será exatamente a mesma do vídeo de referência.';
export const aiSeEuTePegoNotice = 'Atenção: o áudio de referência está em Sol maior (G). No show, Max cantará em Fá maior (F).';
export const aiSeEuTePegoScoreNotice = 'Não existe partitura desta versão de Ai Se Eu Te Pego, pois ela foi criada com SUNO AI.';
