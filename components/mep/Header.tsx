"use client";

import Link from "next/link";
import { useState } from "react";
import { mepNav } from "@/lib/mep";

export function MepHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="mep-header">
      <Link href="/" className="mep-brand">
        <img
          src="/mep/efe658fba08d672c.svg"
          alt=""
          width={39.216}
          height={33.891}
          className="mep-mark"
        />
        <span>YESAR MEP</span>
      </Link>
      <div className="mep-nav-wrap">
        <nav className="mep-nav" aria-label="Primary">
          {mepNav.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="mep-solid">
          REQUEST A QUOTE
        </a>
      </div>
      <button
        type="button"
        className="mep-menu"
        aria-expanded={open}
        aria-controls="mep-nav"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <span className="mep-menu-icon" aria-hidden>
          <span className={open ? "mep-bar mep-bar-a" : "mep-bar"} />
          <span className={open ? "mep-bar mep-bar-b" : "mep-bar"} />
          <span className={open ? "mep-bar mep-bar-c" : "mep-bar"} />
        </span>
      </button>
      {open ? (
        <nav id="mep-nav" className="mep-mobile" aria-label="Mobile">
          {mepNav.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="#contact" className="mep-solid" onClick={() => setOpen(false)}>
            REQUEST A QUOTE
          </a>
        </nav>
      ) : null}
    </header>
  );
}
