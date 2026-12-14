"use client";

import Link from "next/link";
import { useState } from "react";
import { psNav } from "@/lib/preStressing";

export function PreStressingHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="ps-header">
      <Link href="/" className="ps-brand">
        <img
          src="/pre-stressing/f9520c1872ec98bf.svg"
          alt=""
          width={39.216}
          height={33.891}
          className="ps-mark"
        />
        <span>Yesar Prestressing</span>
      </Link>
      <div className="ps-nav-wrap">
        <nav className="ps-nav" aria-label="Primary">
          {psNav.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="ps-solid">
          EMAIL US
        </a>
      </div>
      <button
        type="button"
        className="ps-menu"
        aria-expanded={open}
        aria-controls="ps-nav"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span className="ps-menu-icon" aria-hidden>
          <span className={open ? "ps-bar ps-bar-a" : "ps-bar"} />
          <span className={open ? "ps-bar ps-bar-b" : "ps-bar"} />
          <span className={open ? "ps-bar ps-bar-c" : "ps-bar"} />
        </span>
      </button>
      {open ? (
        <nav id="ps-nav" className="ps-mobile" aria-label="Mobile">
          {psNav.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="#contact" className="ps-solid" onClick={() => setOpen(false)}>
            EMAIL US
          </a>
        </nav>
      ) : null}
    </header>
  );
}
