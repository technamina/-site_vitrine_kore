"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/collections", label: "Collections" },
  { href: "/notre-histoire", label: "Notre histoire" },
  { href: "/savoir-faire", label: "Savoir-faire" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <Link href="/" className="brand-mark" aria-label="KÔRÉ, accueil">
        <span className="brand-symbol">K</span>
        <span className="brand-word">KÔRÉ<span>.</span></span>
      </Link>

      <nav className="desktop-nav" aria-label="Navigation principale">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>{link.label}</Link>
        ))}
      </nav>

      <Link href="/contact" className="header-cta">
        Parlons de votre projet <ArrowUpRight size={14} />
      </Link>

      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-menu" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }} aria-label="Navigation mobile">
            <div className="mobile-menu-inner">
              {links.map((link, index) => (
                <motion.div key={link.href} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: index * 0.07 }}>
                  <Link href={link.href} onClick={() => setOpen(false)}><span>0{index + 1}</span>{link.label}<ArrowUpRight /></Link>
                </motion.div>
              ))}
              <p>Bamako, Mali · L'artisanat, autrement.</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}