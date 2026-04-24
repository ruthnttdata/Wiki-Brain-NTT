'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Dashboard' },
  { href: '/oportunidades', label: 'Oportunidades' },
  { href: '/proyectos', label: 'Proyectos' },
  { href: '/reuniones', label: 'Reuniones' },
  { href: '/tareas', label: 'Tareas' }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="brand">Wiki Brain NTT</div>
      <nav>
        {links.map((link) => {
          const active =
            link.href === '/'
              ? pathname === '/' || pathname === '/dashboard'
              : pathname === link.href || pathname.startsWith(`${link.href}/`);

          return (
            <Link key={link.href} href={link.href} className={`navLink ${active ? 'active' : ''}`}>
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
