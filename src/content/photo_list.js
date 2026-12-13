// Fotos do portfólio, na ordem de exibição. A prévia da Home usa as primeiras.
//
// Cada foto tem dois arquivos em public/photos/portfolio/:
//   <id>_s.jpg  versão pequena (800 px de largura), usada na grade
//   <id>_l.jpg  versão grande (2000 px no lado maior), usada na foto ampliada
//
// `width` e `height` são as medidas reais do arquivo pequeno;
// `largeWidth` e `largeHeight`, as do arquivo grande. Medida errada
// distorce a foto na tela.
//
// As fotos da câmera (6000 x 3368 px) são reduzidas antes de entrar aqui;
// o arquivo original não fica no projeto.
const cameraLandscape = { width: 800, height: 449, largeWidth: 2000, largeHeight: 1123 };
const cameraPortrait = { width: 800, height: 1425, largeWidth: 1123, largeHeight: 2000 };

// PROVISÓRIO: as fotos "placeholder" são imagens de teste.
const landscape = { width: 800, height: 533, largeWidth: 2000, largeHeight: 1333 };
const portrait = { width: 800, height: 1200, largeWidth: 1333, largeHeight: 2000 };

export const photoList = [
  {
    id: "party_group",
    alt: "Grupo de amigos reunido em uma festa universitária, sorrindo para a câmera com copos na mão",
    ...cameraLandscape,
  },
  {
    id: "dj_performance",
    alt: "DJ concentrado na mesa de som, com um painel iluminado em azul e roxo ao fundo",
    ...cameraPortrait,
  },
  {
    id: "party_friends",
    alt: "Quatro amigos posando em um evento durante o dia, dois deles com camisas de beisebol",
    ...cameraLandscape,
  },
  { id: "placeholder_01", alt: "Foto provisória 1", ...landscape },
  { id: "placeholder_02", alt: "Foto provisória 2", ...portrait },
  { id: "placeholder_03", alt: "Foto provisória 3", ...landscape },
  { id: "placeholder_04", alt: "Foto provisória 4", ...portrait },
  { id: "placeholder_05", alt: "Foto provisória 5", ...landscape },
  { id: "placeholder_06", alt: "Foto provisória 6", ...portrait },
  { id: "placeholder_07", alt: "Foto provisória 7", ...landscape },
  { id: "placeholder_08", alt: "Foto provisória 8", ...portrait },
  { id: "placeholder_09", alt: "Foto provisória 9", ...landscape },
  { id: "placeholder_10", alt: "Foto provisória 10", ...portrait },
  { id: "placeholder_11", alt: "Foto provisória 11", ...landscape },
  { id: "placeholder_12", alt: "Foto provisória 12", ...portrait },
];

export function smallPath(id) {
  return `/photos/portfolio/${id}_s.jpg`;
}

export function largePath(id) {
  return `/photos/portfolio/${id}_l.jpg`;
}
