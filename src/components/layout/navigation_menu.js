"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuItems } from "@/components/layout/menu_items";
import { texts } from "@/content/texts";

// Menu principal em linha, usado nas telas largas. Roda no navegador só
// para destacar o item da página atual.
export default function NavigationMenu() {
  const currentPath = usePathname();

  return (
    <nav aria-label={texts.menu.label}>
      <ul className="flex items-center gap-8">
        {menuItems.map((item) => {
          const isCurrent = currentPath === item.href;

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
