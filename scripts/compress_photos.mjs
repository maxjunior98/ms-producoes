// Prepara fotos novas para a galeria. Uso: `npm run photos`.
//
//   1. Coloque os arquivos originais na pasta new_photos/, na raiz do projeto
//      (ela não vai para o repositório nem para o site).
//   2. Rode `npm run photos`.
//   3. Escreva a descrição (`alt`) de cada foto nova em
//      src/content/photo_list.js.
//
// Para cada original, o comando gera dois arquivos em
// public/photos/gallery/ e inclui a foto no início da lista:
//   <id>_s.jpg  800 px de largura, usada na grade
//   <id>_l.jpg  2000 px no lado maior, usada na foto ampliada
//
// O `id` vem do nome do arquivo (IMG_7126.JPG vira img_7126); renomeie o
// original antes de rodar se quiser um nome que descreva a foto. Uma foto
// cujo `id` já está na lista é pulada. As versões geradas saem na orientação
// certa e sem os metadados da câmera (data, aparelho, localização).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const sourceFolder = "new_photos";
const targetFolder = path.join("public", "photos", "gallery");
const listFile = path.join("src", "content", "photo_list.js");
const listStart = "export const photoList = [\n";
const pendingAlt = "Foto da galeria";
const acceptedExtensions = [".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"];

const smallWidth = 800;
const largeSide = 2000;

function buildId(fileName) {
  return path
    .parse(fileName)
    .name.normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function formatSize(bytes) {
  return bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
}

function buildListEntry(id, small, large) {
  return [
    "  {",
    `    id: "${id}",`,
    `    alt: "${pendingAlt}", // DESCREVER A FOTO`,
    `    width: ${small.width},`,
    `    height: ${small.height},`,
    `    largeWidth: ${large.width},`,
    `    largeHeight: ${large.height},`,
    "  },",
    "",
  ].join("\n");
}

async function compressPhoto(fileName, id) {
  const input = path.join(sourceFolder, fileName);

  const small = await sharp(input)
    .rotate()
    .resize({ width: smallWidth, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(path.join(targetFolder, `${id}_s.jpg`));

  const large = await sharp(input)
    .rotate()
    .resize({ width: largeSide, height: largeSide, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(targetFolder, `${id}_l.jpg`));

  const originalSize = fs.statSync(input).size;
  console.log(
    `${fileName} (${formatSize(originalSize)}) -> ${id}_s.jpg (${formatSize(small.size)}) e ${id}_l.jpg (${formatSize(large.size)})`,
  );

  return buildListEntry(id, small, large);
}

async function run() {
  if (!fs.existsSync(sourceFolder)) {
    fs.mkdirSync(sourceFolder);
  }

  const fileNames = fs
    .readdirSync(sourceFolder)
    .filter((fileName) => acceptedExtensions.includes(path.extname(fileName).toLowerCase()))
    .sort();

  if (fileNames.length === 0) {
    console.log(`Nenhuma foto em ${sourceFolder}/. Coloque os originais nessa pasta e rode de novo.`);
    return;
  }

  let listText = fs.readFileSync(listFile, "utf8").replace(/\r\n/g, "\n");
  if (!listText.includes(listStart)) {
    throw new Error(`Não encontrei o início da lista em ${listFile}.`);
  }

  const newEntries = [];
  const usedIds = new Set();

  for (const fileName of fileNames) {
    const id = buildId(fileName);

    if (!id) {
      console.log(`${fileName}: pulada, o nome do arquivo não tem letras nem números.`);
      continue;
    }
    if (listText.includes(`id: "${id}"`) || usedIds.has(id)) {
      console.log(`${fileName}: pulada, "${id}" já está na lista.`);
      continue;
    }

    usedIds.add(id);
    newEntries.push(await compressPhoto(fileName, id));
  }

  if (newEntries.length === 0) {
    console.log("Nenhuma foto nova.");
    return;
  }

  listText = listText.replace(listStart, listStart + newEntries.join(""));
  fs.writeFileSync(listFile, listText);

  console.log(`\n${newEntries.length} foto(s) incluída(s) no início de ${listFile}.`);
  console.log('Falta escrever a descrição de cada uma: procure por "DESCREVER A FOTO" nesse arquivo.');
  console.log(`Os originais continuam em ${sourceFolder}/ e podem ser apagados.`);
}

run().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
