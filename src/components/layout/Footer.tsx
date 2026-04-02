"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { photographerInfo } from "@/lib/mock-data";

const InstagramIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function Footer() {
  const pathname = usePathname();

  // Don't show footer on admin pages
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-dark-border/30 bg-dark">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Divider line */}
        <div className="w-full h-[1px] bg-dark-border/30 mb-10" />

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <a
            href={photographerInfo.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 border border-dark-border rounded-full flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all duration-300"
          >
            <InstagramIcon />
          </a>
          <a
            href={photographerInfo.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 border border-dark-border rounded-full flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all duration-300"
          >
            <FacebookIcon />
          </a>
          <a
            href={photographerInfo.social.pinterest}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 border border-dark-border rounded-full flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all duration-300"
          >
            <TwitterIcon />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-xs text-muted tracking-[0.15em]">
            Copyright © {new Date().getFullYear()}{" "}
            <Link href="/" className="hover:text-gold transition-colors">
              {photographerInfo.name}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
