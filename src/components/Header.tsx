"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Início", href: "#" },
  { label: "Serviços", href: "#servicos" },
  { label: "Planos", href: "#planos" },
  { label: "Sobre nós", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/95"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="Fisco Fácil" width={48} height={48} className="h-10 w-auto" />
          <span className="text-xl font-bold text-primary-blue">Fisco Fácil</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary-blue"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#planos"
            className="rounded-lg bg-primary-green px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-green"
          >
            Abra sua empresa
          </a>
          <a
            href="#"
            className="rounded-lg border-2 border-primary-blue px-5 py-2.5 text-sm font-semibold text-primary-blue transition-colors hover:bg-primary-blue hover:text-white"
          >
            Área do Cliente
          </a>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t bg-white lg:hidden"
          >
            <div className="flex flex-col gap-4 px-4 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-foreground/80 hover:text-primary-blue"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#planos"
                className="rounded-lg bg-primary-green px-5 py-2.5 text-center text-sm font-semibold text-white"
              >
                Abra sua empresa
              </a>
              <a
                href="#"
                className="rounded-lg border-2 border-primary-blue px-5 py-2.5 text-center text-sm font-semibold text-primary-blue"
              >
                Área do Cliente
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
