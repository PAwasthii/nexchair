"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { whatsappHref } from "@/lib/site";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Product Range", href: "/product-range" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Close on Escape key
  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeMenu();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, closeMenu]);

  // Close when route changes
  useEffect(() => { closeMenu(); }, [pathname, closeMenu]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#D9CDBF]/60 bg-[#F8F2E9]">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-[5%] py-4 lg:py-5">
        {/* Logo */}
        <Link href="/" onClick={closeMenu}>
          <Image
            src="/images/site/nexchaire-logo.png"
            alt="NexChaire"
            width={172}
            height={36}
            style={{ height: "36px", width: "auto" }}
            priority
          />
        </Link>

        {/* Desktop navigation — hidden below 1024 px to prevent crowding at 768 px */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[16px] font-semibold transition-colors duration-200 ${
                  active
                    ? "text-[#D85B13]"
                    : "text-[#0E3159] hover:text-[#D85B13]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-full border border-[#1aad4b] px-4 py-2.5 text-sm font-semibold text-[#1aad4b] transition hover:bg-[#1aad4b]/10"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            WhatsApp
          </a>

          <Link
            href="/contact"
            className="rounded-full bg-[#D85B13] px-5 py-[9px] text-[14px] font-bold text-white transition-all duration-200 hover:bg-[#c0500f] active:scale-[0.98]"
            style={{ boxShadow: "0 4px 16px rgba(216,91,19,0.38), 0 1px 4px rgba(0,0,0,0.10)" }}
          >
            Request a quote
          </Link>
        </div>

        {/* Mobile/tablet menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9CDBF] text-[#0E3159] lg:hidden"
        >
          <span className="text-lg leading-none" aria-hidden="true">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </div>

      {/* Mobile/tablet menu */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-[#D9CDBF]/60 bg-[#F8F2E9] px-6 py-5 lg:hidden"
        >
          <nav className="flex flex-col gap-1">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3 py-3 text-sm font-semibold transition ${
                    active
                      ? "text-[#D85B13]"
                      : "text-[#0E3159] hover:bg-[#E8AD4D]/10 hover:text-[#D85B13]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-[#D9CDBF]/60 pt-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-[#1aad4b] px-4 py-3 text-center text-sm font-semibold text-[#1aad4b] transition hover:bg-[#1aad4b]/10"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>

            <Link
              href="/contact"
              onClick={closeMenu}
              className="rounded-full bg-[#D85B13] px-5 py-3 text-center text-[14px] font-bold text-white transition-all duration-200 hover:bg-[#c0500f] active:scale-[0.98]"
              style={{ boxShadow: "0 4px 16px rgba(216,91,19,0.38), 0 1px 4px rgba(0,0,0,0.10)" }}
            >
              Request a quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
