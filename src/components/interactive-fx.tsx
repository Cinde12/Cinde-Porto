"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";

const CARD = ".project-card, .certificate-card, .featured-mini";
const INTERACTIVE = "a, button, [role='button'], .project-card, .certificate-card, .featured-mini";
const MAGNET = "header a.rounded-full, #contact a.rounded-full, .project-card a.rounded-full";

export default function InteractiveFx() {
  const pathname = usePathname();
  const admin = pathname?.startsWith("/admin") ?? false;
  const bar = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    if (admin) return;
    const root = document.documentElement;
    const motionOK =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
      setShowTop(window.scrollY > 700);
      const line = window.innerHeight * 0.35;
      let current = "";
      const links = document.querySelectorAll<HTMLAnchorElement>('header nav a[href^="#"]');
      links.forEach((a) => {
        const id = (a.getAttribute("href") || "").slice(1);
        const el = id ? document.getElementById(id) : null;
        if (el && el.getBoundingClientRect().top <= line) current = "#" + id;
      });
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === current));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    let teardown = () => {};
    if (motionOK) {
      let mx = window.innerWidth / 2;
      let my = window.innerHeight / 2;
      let gx = mx, gy = my, rx = mx, ry = my;
      let hx = 0, hy = 0;
      let target: Element | null = null;
      let card: HTMLElement | null = null;
      let magnet: HTMLElement | null = null;
      let raf = 0;
      let last = 0;
      let needsHit = false;

      const resetCard = (c: HTMLElement | null) => {
        if (!c) return;
        c.classList.remove("is-hot");
        c.style.setProperty("--rx", "0deg");
        c.style.setProperty("--ry", "0deg");
      };

      const tick = () => {
        raf = 0;
        if (needsHit) {
          target = document.elementFromPoint(mx, my);
          needsHit = false;
        }
        gx += (mx - gx) * 0.16; gy += (my - gy) * 0.16;
        rx += (mx - rx) * 0.2;  ry += (my - ry) * 0.2;

        glow.current?.style.setProperty("--fx-x", gx.toFixed(1) + "px");
        glow.current?.style.setProperty("--fx-y", gy.toFixed(1) + "px");
        if (ring.current) ring.current.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
        if (dot.current) dot.current.style.transform = `translate3d(${mx}px,${my}px,0)`;

        const hover = target?.closest(INTERACTIVE) ? "1" : "0";
        if (root.dataset.hover !== hover) root.dataset.hover = hover;

        const c = (target?.closest(CARD) as HTMLElement | null) ?? null;
        if (c !== card) { resetCard(card); card = c; }
        if (card) {
          const r = card.getBoundingClientRect();
          card.classList.add("is-hot");
          card.style.setProperty("--mx", (mx - r.left).toFixed(1) + "px");
          card.style.setProperty("--my", (my - r.top).toFixed(1) + "px");
          card.style.setProperty("--ry", (((mx - r.left) / r.width - 0.5) * 8).toFixed(2) + "deg");
          card.style.setProperty("--rx", ((0.5 - (my - r.top) / r.height) * 8).toFixed(2) + "deg");
        }

        const m = (target?.closest(MAGNET) as HTMLElement | null) ?? null;
        if (m !== magnet) { if (magnet) magnet.style.translate = ""; magnet = m; }
        if (magnet) {
          const r = magnet.getBoundingClientRect();
          const dx = mx - (r.left + r.width / 2);
          const dy = my - (r.top + r.height / 2);
          magnet.style.translate = `${(dx * 0.25).toFixed(1)}px ${(dy * 0.25).toFixed(1)}px`;
        }

        const art = document.querySelector<HTMLElement>(".profile-art");
        const tx = art && window.scrollY < window.innerHeight ? mx / window.innerWidth - 0.5 : 0;
        const ty = art && window.scrollY < window.innerHeight ? my / window.innerHeight - 0.5 : 0;
        hx += (tx - hx) * 0.1; hy += (ty - hy) * 0.1;
        art?.style.setProperty("--hx", hx.toFixed(3));
        art?.style.setProperty("--hy", hy.toFixed(3));

        const moving = performance.now() - last < 150;
        const settling =
          Math.abs(mx - gx) + Math.abs(my - gy) + Math.abs(mx - rx) + Math.abs(my - ry) > 0.5 ||
          Math.abs(tx - hx) + Math.abs(ty - hy) > 0.002;
        if (moving || settling) raf = requestAnimationFrame(tick);
      };
      const kick = () => { last = performance.now(); if (!raf) raf = requestAnimationFrame(tick); };

      const onMove = (e: MouseEvent) => {
        mx = e.clientX; my = e.clientY; target = e.target as Element;
        root.dataset.fx = "on";
        kick();
      };
      const onLeave = () => { root.dataset.fx = "off"; };
      const onDown = () => { root.dataset.press = "1"; };
      const onUp = () => { root.dataset.press = "0"; };
      const onScrollFx = () => { needsHit = true; kick(); };

      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("scroll", onScrollFx, { passive: true });
      window.addEventListener("mousedown", onDown);
      window.addEventListener("mouseup", onUp);
      root.addEventListener("mouseleave", onLeave);

      teardown = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("scroll", onScrollFx);
        window.removeEventListener("mousedown", onDown);
        window.removeEventListener("mouseup", onUp);
        root.removeEventListener("mouseleave", onLeave);
        if (raf) cancelAnimationFrame(raf);
        resetCard(card);
        if (magnet) magnet.style.translate = "";
        delete root.dataset.fx; delete root.dataset.hover; delete root.dataset.press;
      };
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      teardown();
    };
  }, [admin]);

  if (admin) return null;
  return (
    <>
      <div ref={bar} className="fx-progress" aria-hidden="true" />
      <div ref={glow} className="fx-glow" aria-hidden="true" />
      <div ref={ring} className="fx-ring" aria-hidden="true" />
      <div ref={dot} className="fx-dot" aria-hidden="true" />
      <button
        type="button"
        aria-label="Kembali ke atas"
        className={`fx-top ${showTop ? "show" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={16} />
      </button>
    </>
  );
}