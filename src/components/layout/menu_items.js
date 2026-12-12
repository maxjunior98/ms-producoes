import { texts } from "@/content/texts";

// Itens do menu principal, na ordem em que aparecem. A lista é usada pelo
// menu em linha (telas largas) e pelo menu do celular.
export const menuItems = [
  { label: texts.menu.home, href: "/" },
  { label: texts.menu.about, href: "/about" },
  { label: texts.menu.portfolio, href: "/portfolio" },
  { label: texts.menu.contact, href: "/contact" },
];
