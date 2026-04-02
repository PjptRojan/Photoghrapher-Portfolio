"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Image as ImageIcon,
  MessageSquare,
  Settings,
  LogOut,
  Camera,
} from "lucide-react";

const adminLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/photos", label: "Photos", icon: ImageIcon },
  { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-dark">
      {/* Sidebar */}
      <aside className="w-64 bg-dark-lighter border-r border-dark-border/30 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-dark-border/30">
          <Link href="/" className="flex items-center gap-3">
            <Camera size={24} className="text-gold" />
            <div>
              <h2 className="text-sm font-heading font-bold text-light tracking-wider">
                ADMIN
              </h2>
              <p className="text-[10px] text-muted tracking-wider">Dashboard</p>
            </div>
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 p-4 space-y-1">
          {adminLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-sm text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-gold/10 text-gold border-l-2 border-gold"
                    : "text-muted hover:text-light hover:bg-dark-card"
                }`}
              >
                <Icon size={18} />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-dark-border/30">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 text-sm text-muted hover:text-light transition-colors"
          >
            <LogOut size={18} />
            Back to Site
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
