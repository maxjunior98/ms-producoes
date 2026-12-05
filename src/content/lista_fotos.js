// Fotos do portfólio, na ordem de exibição. A prévia da Home usa as primeiras.
//
// Cada foto tem dois arquivos em public/fotos/portfolio/:
//   <id>_p.jpg  versão pequena (800 px de largura), usada na grade
//   <id>_g.jpg  versão grande (2000 px no lado maior), usada na foto ampliada
//
// `largura` e `altura` são as medidas reais do arquivo pequeno;
// `larguraGrande` e `alturaGrande`, as do arquivo grande. Medida errada
// distorce a foto na tela.
//
// PROVISÓRIO: todas as fotos abaixo são imagens de teste.
const horizontal = { largura: 800, altura: 533, larguraGrande: 2000, alturaGrande: 1333 };
const vertical = { largura: 800, altura: 1200, larguraGrande: 1333, alturaGrande: 2000 };

export const listaFotos = [
  { id: "provisoria_01", alt: "Foto provisória 1", ...horizontal },
  { id: "provisoria_02", alt: "Foto provisória 2", ...vertical },
  { id: "provisoria_03", alt: "Foto provisória 3", ...horizontal },
  { id: "provisoria_04", alt: "Foto provisória 4", ...vertical },
  { id: "provisoria_05", alt: "Foto provisória 5", ...horizontal },
  { id: "provisoria_06", alt: "Foto provisória 6", ...vertical },
  { id: "provisoria_07", alt: "Foto provisória 7", ...horizontal },
  { id: "provisoria_08", alt: "Foto provisória 8", ...vertical },
  { id: "provisoria_09", alt: "Foto provisória 9", ...horizontal },
  { id: "provisoria_10", alt: "Foto provisória 10", ...vertical },
  { id: "provisoria_11", alt: "Foto provisória 11", ...horizontal },
  { id: "provisoria_12", alt: "Foto provisória 12", ...vertical },
];

export function caminhoPequena(id) {
  return `/fotos/portfolio/${id}_p.jpg`;
}

export function caminhoGrande(id) {
  return `/fotos/portfolio/${id}_g.jpg`;
}
