// Fotos da galeria, na ordem de exibição. As fotos usadas na Home são
// escolhidas em home_photos.js.
//
// Cada foto tem dois arquivos em public/photos/gallery/:
//   <id>_s.jpg  versão pequena (800 px de largura), usada na grade
//   <id>_l.jpg  versão grande (2000 px no lado maior), usada na foto ampliada
//
// `width` e `height` são as medidas reais do arquivo pequeno;
// `largeWidth` e `largeHeight`, as do arquivo grande. Medida errada
// distorce a foto na tela.
//
// Foto nova: coloque o original em new_photos/ e rode `npm run photos`. O
// comando gera os dois arquivos e inclui a foto no início desta lista; depois
// é só escrever o `alt`. O arquivo original não fica no projeto.
const cameraLandscape = { width: 800, height: 449, largeWidth: 2000, largeHeight: 1123 };
const cameraPortrait = { width: 800, height: 1425, largeWidth: 1123, largeHeight: 2000 };

// PROVISÓRIO: as fotos "placeholder" são imagens de teste.
const landscape = { width: 800, height: 533, largeWidth: 2000, largeHeight: 1333 };
const portrait = { width: 800, height: 1200, largeWidth: 1333, largeHeight: 2000 };

export const photoList = [
  {
    id: "dj_crowd",
    alt: "DJ tocando em uma festa à noite, visto por trás do público, com luzes vermelhas e azuis",
    width: 800,
    height: 449,
    largeWidth: 2000,
    largeHeight: 1123,
  },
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
  return `/photos/gallery/${id}_s.jpg`;
}

export function largePath(id) {
  return `/photos/gallery/${id}_l.jpg`;
}
