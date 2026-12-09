"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "https://cdn.sanity.io/images/eeuefmhu/production/0c4c13e4f91dc2199ca2e839baa02750d55c8131-1536x864.webp", alt: "Chaman Law Firm team standing together in barristers’ attire" },
  { src: "https://cdn.sanity.io/images/eeuefmhu/production/b4fe5f55b6fcbaccb144648d10a2f9aec41eab06-1536x864.webp", alt: "Chaman Law Firm team in formal legal robes" },
  { src: "https://cdn.sanity.io/images/eeuefmhu/production/d6662110c10b98adc2464d04cad3cefa5f24ef35-1672x941.png?fm=webp&q=85", alt: "Chaman Law Firm seated and standing team portrait" },
];

export function HomepageCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [explicitPlay, setExplicitPlay] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [loaded, setLoaded] = useState<number[]>([0]);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotionAllowed(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (paused || (!explicitPlay && (hovered || !motionAllowed))) return;
    const timer = window.setTimeout(() => setActive(i => (i + 1) % slides.length), 7000);
    return () => window.clearTimeout(timer);
  }, [active, paused, hovered, explicitPlay, motionAllowed]);
  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(old => Array.from(new Set([...old, active, (active + 1) % slides.length]))), 1200);
    return () => window.clearTimeout(timer);
  }, [active]);
  const select = (i: number) => { setPaused(true); setExplicitPlay(false); setActive((i + slides.length) % slides.length); };
  return (
    <div className="relative w-full lg:order-2" role="region" aria-roledescription="carousel" aria-label="Chaman Law Firm team photographs"
      onPointerEnter={e => { if (e.pointerType === "mouse") setHovered(true); }} onPointerLeave={() => setHovered(false)}>
      <div className="relative aspect-video w-full min-h-[180px] overflow-hidden bg-luxuryBlack">
        {slides.map((slide, i) => (loaded.includes(i) || active === i) && (
          <div key={slide.src} aria-hidden={active !== i} className={"absolute inset-0 motion-safe:transition-opacity motion-safe:duration-700 " + (active === i ? "opacity-100" : "opacity-0 pointer-events-none")}>
            <Image src={slide.src} alt={slide.alt} fill priority={i === 0} loading={i === 0 ? undefined : "eager"} sizes="(min-width: 1024px) 60vw, 100vw" className="object-contain" />
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 py-3 text-ivory">
        <button type="button" onClick={() => select(active - 1)} aria-label="Previous photograph" className="rounded-full border border-royalGold/40 px-3 py-1">‹</button>
        {slides.map((_, i) => <button key={i} type="button" onClick={() => select(i)} aria-label={`Show photograph ${i + 1}`} aria-current={active === i ? "true" : undefined} className={"rounded-full border border-royalGold px-3 py-1 text-xs " + (active === i ? "bg-royalGold text-luxuryBlack" : "text-ivory")}>{i + 1}</button>)}
        <button type="button" onClick={() => select(active + 1)} aria-label="Next photograph" className="rounded-full border border-royalGold/40 px-3 py-1">›</button>
        <button type="button" onClick={() => { if (paused || (!motionAllowed && !explicitPlay)) { setPaused(false); setExplicitPlay(true); } else { setPaused(true); setExplicitPlay(false); } }} className="rounded-full border border-royalGold/40 px-3 py-1 text-xs">{paused || (!motionAllowed && !explicitPlay) ? "Play" : "Pause"}</button>
      </div>
    </div>
  );
}
