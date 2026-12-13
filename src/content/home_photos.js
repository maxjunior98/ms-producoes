import { photoList } from "@/content/photo_list";

// Fotos mostradas na Home, três por seção. Cada `id` é o de uma foto de
// photo_list.js; para trocar uma foto da Home, basta trocar o `id` aqui.
// A primeira de cada lista é a de destaque (aparece maior).

// Abertura (primeira seção).
export const heroPhotoIds = ["party_group", "dj_performance", "dj_crowd"];

// Seção "Sobre a empresa".
// PROVISÓRIO: as duas últimas repetem fotos da abertura, até a galeria ter
// mais fotos.
export const aboutPhotoIds = ["party_friends", "dj_crowd", "party_group"];

// Devolve as fotos da lista, na ordem pedida. Um `id` que não existe na
// lista é ignorado.
export function findPhotos(ids) {
  return ids.map((id) => photoList.find((photo) => photo.id === id)).filter(Boolean);
}
