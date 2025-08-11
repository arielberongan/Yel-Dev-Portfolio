'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, GraduationCap, Briefcase, LayoutGrid, Wrench, Mail } from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/about', label: 'About', icon: User },
  { href: '/education', label: 'Education', icon: GraduationCap },
  { href: '/experience', label: 'Experience', icon: Briefcase },
  { href: '/portfolio', label: 'Portfolio', icon: LayoutGrid },
  { href: '/skills', label: 'Skills', icon: Wrench },
  { href: '/contact', label: 'Contact', icon: Mail },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={{children: item.label}}
          >
            <Link href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
