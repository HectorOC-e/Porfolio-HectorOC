export const ADMIN_NAV = [
  { key: "dashboard", label: "Dashboard", href: "/admin" },
  { key: "hero", label: "Landing / Hero", href: "/admin/hero" },
  { key: "stack", label: "Stack", href: "/admin/stack" },
  { key: "experience", label: "Experiencia", href: "/admin/experience" },
  { key: "projects", label: "Proyectos", href: "/admin/projects" },
  { key: "contact", label: "Contacto", href: "/admin/contact" },
  { key: "messages", label: "Mensajes", href: "/admin/messages" },
] as const;

export function isActive(pathname: string, href: string): boolean {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}
