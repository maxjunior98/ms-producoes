"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { texts } from "@/content/texts";

// "Sobre" é uma seção da Home, não uma página; por isso nunca fica marcado.
const menuItems = [
  { label: texts.menu.home, href: "/", canBeCurrent: true },
  { label: texts.menu.about, href: "/#about", canBeCurrent: false },
  { label: texts.menu.portfolio, href: "/portfolio", canBeCurrent: true },
  { label: texts.menu.contact, href: "/contact", canBeCurrent: true },
];

// Menu principal. Roda no navegador só para destacar o item da página atual.
export default function NavigationMenu() {
  const currentPath = usePathname();

  return (
    <nav aria-label={texts.menu.label}>
      <ul className="flex items-center gap-8">
        {menuItems.map((item) => {
          const isCurrent = item.canBeCurrent && currentPath === item.href;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`text-body transition-colors hover:text-foreground ${
                  isCurrent ? "font-medium text-foreground" : "text-muted"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
