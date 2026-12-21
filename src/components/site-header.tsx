"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/partnerships", label: "GATAC & Partnerships" },
  { href: "/gallery", label: "Gallery" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header">
      <div className="topline">
        <div className="container-xl shell topline-inner">
          <span>Dubai · Africa · Global markets</span>
          <a href="mailto:babeprince88@gmail.com">
            Independent advice. Enduring partnerships.
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="nav-wrap">
        <div className="container-xl shell nav-inner">
          <Link
            href="/"
            className="brand-link"
            aria-label="GATAG home"
            onClick={() => setMenuOpen(false)}
          >
            <BrandMark inverse />
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav
            id="primary-navigation"
            className={`primary-nav${menuOpen ? " primary-nav-open" : ""}`}
            aria-label="Primary navigation"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={isActive(link.href) ? "nav-link nav-link-active" : "nav-link"}
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="btn button button-dark nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
