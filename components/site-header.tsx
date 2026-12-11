"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/portfolio-data";

const links = [{ href: "/work", label: "Work" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" href="/" aria-label="Galih Wibisono home" onClick={close}><strong>GW</strong><span /><b>Galih Wibisono</b></Link>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}><i /><i /><i /></button>
    <nav id="primary-nav" className={`primary-nav${open ? " is-open" : ""}`} aria-label="Main navigation">
      {links.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            className={`nav-link${href === "/contact" ? " nav-contact-link" : ""}${active ? " active" : ""}`}
            aria-current={active ? "page" : undefined}
            href={href}
            onClick={close}
          >
            {label}
          </Link>
        );
      })}
      <Link
        className="nav-resume"
        href={site.resumePage}
        aria-current={pathname === site.resumePage ? "page" : undefined}
        onClick={close}
      >
        Résumé
      </Link>
    </nav>
  </div></header>;
}
