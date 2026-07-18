"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { articles, type ColumnSlug } from "../data";
import { BrandLockup } from "./brand";

type NavigationItem = {
  label: string;
  href: string;
  field: string;
  tone?: ColumnSlug;
};

const navigation: NavigationItem[] = [
  { label: "Reviews", href: "/reviews", field: "Criticism", tone: "ragnars-review" },
  { label: "Standing Wave", href: "/standing-wave", field: "Technical", tone: "standing-wave" },
  { label: "Transmission", href: "/transmission", field: "Story", tone: "transmission" },
  { label: "Blueprint", href: "/blueprint", field: "Future", tone: "blueprint" },
  { label: "From the Node", href: "/from-the-node", field: "Field", tone: "from-the-node" },
  { label: "Manifesto", href: "/about", field: "Standard" },
];

const currentIssue = articles[0];
const issueHighlights = articles.slice(0, 3);

const isActivePath = (pathname: string, href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstMenuLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstMenuLink.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" data-menu-open={menuOpen ? "true" : "false"}>
        <div className="shell header-primary">
          <Link className="brand" href="/" aria-label="Ragnar’s Review home"><BrandLockup /></Link>
          <div className="header-edition" aria-label="Current edition">
            <span>Issue 001 · July 2026</span><em>Independent cultural criticism</em>
          </div>
          <div className="header-actions">
            <Link className="header-review" href="/reviews">Reviews</Link>
            <Link className="header-search" href="/search">Search</Link>
            <Link className="header-subscribe" href="/subscribe">Subscribe <span aria-hidden="true">✦</span></Link>
            <button ref={menuButton} className="menu-trigger" type="button" aria-expanded={menuOpen} aria-controls="section-navigation" onClick={() => setMenuOpen((open) => !open)}>
              <span>{menuOpen ? "Close" : "Sections"}</span><i aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="issue-pulse">
          <div className="shell issue-pulse-inner">
            <span className="issue-pulse-label"><i aria-hidden="true" /> Current issue</span>
            <div className="issue-pulse-track">
              <Link href={currentIssue.href} data-tone={currentIssue.columnSlug}>
                <span>{currentIssue.statusLabel}</span><strong>{currentIssue.title}</strong>
              </Link>
            </div>
          </div>
        </div>

        <div className="section-navigation" id="section-navigation" hidden={!menuOpen}>
          <nav aria-label="Publication sections">
            {navigation.map((item, index) => (
              <Link ref={index === 0 ? firstMenuLink : undefined} href={item.href} data-active={isActivePath(pathname, item.href) ? "true" : "false"} data-tone={item.tone} key={item.href} onClick={() => setMenuOpen(false)}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item.label}</strong><em>{item.field}</em>
              </Link>
            ))}
          </nav>
          <div className="mobile-issue">
            <p>Inside issue 001</p>
            {issueHighlights.map((article) => <Link href={article.href} key={article.slug} onClick={() => setMenuOpen(false)}><span>{article.statusLabel}</span>{article.title}</Link>)}
          </div>
          <Link className="button button-solid mobile-subscribe" href="/subscribe" onClick={() => setMenuOpen(false)}>Enter the dispatch <span aria-hidden="true">→</span></Link>
        </div>
      </header>
    </>
  );
}
