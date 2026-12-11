"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { getFirebaseServices } from "@/lib/firebase";

const menuItems = [
  { label: "I Am New", href: "/i-am-new" },
  { label: "How Do I?", href: "/how-do-i" },
  { label: "About", href: "/about" },
  { label: "Sacraments", href: "/services#sacraments" },
  { label: "Formation", href: "/catechism" },
  { label: "Parish Life", href: "/ministries" },
  { label: "Giving", href: "/giving" },
  { label: "Stay Connected", href: "/contact" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const [logoUrl, setLogoUrl] = useState("/logo.svg");

  useEffect(() => {
    const services = getFirebaseServices();
    if (!services) return;
    const { db } = services;
    const unsubscribe = onSnapshot(
      doc(db, "siteAssets", "assets"),
      (snapshot) => {
        const logo = snapshot.data()?.logo;
        if (typeof logo === "string" && logo) setLogoUrl(logo);
      },
      () => setLogoUrl("/logo.svg")
    );
    return unsubscribe;
  }, []);

  return (
    <header className="site-header">
      <div className="address-banner">
        <div className="address-banner-inner">
          <Link href="/photo-manager">Manage Photos</Link>
          <Link href="/contact#find-us">3221 N 24th Street, Phoenix, AZ 85016</Link>
        </div>
      </div>
      <nav className="nav" aria-label="Primary navigation">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brand-logo" src={logoUrl} alt="Holy Family Syro-Malabar Catholic Church logo" />
          <span>
            <strong>Holy Family</strong>
            <small>Syro-Malabar Catholic Church</small>
          </span>
        </Link>
        <ul id="nav-menu" className="nav-menu">
          {menuItems.map((item) => {
            const active = pathname === item.href.split("#")[0];
            return (
              <li key={item.href}>
                <Link className={active ? "active" : undefined} href={item.href}>
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <a
              className="facebook-link"
              href="https://www.facebook.com/syromalabaraz"
              target="_blank"
              rel="noopener"
              aria-label="Facebook"
            >
              <span className="facebook-icon" aria-hidden="true">f</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
