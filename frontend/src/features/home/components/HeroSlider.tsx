"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "hugeicons-react";
import { heroSlides } from "../config/hero-slides";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const slide = heroSlides[index];

  function advance(offset: number) {
    setIndex((current) => (current + offset + heroSlides.length) % heroSlides.length);
  }

  return (
    <section aria-label="مختارات المتجر" className="border-b border-line bg-paper">
      <div className="mx-auto grid max-w-[1680px] md:grid-cols-[0.92fr_1.08fr]">
        <div className="flex flex-col justify-between px-5 py-8 sm:px-10 md:py-12 lg:px-16 xl:px-20">
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="h-px w-10 bg-ink" aria-hidden="true" />
            {slide.eyebrow}
          </div>
          <div aria-live="polite" className="my-5 md:my-8">
            <h1 className="max-w-xl text-[clamp(2.5rem,4.8vw,5rem)] font-extrabold leading-[1.16]">
              {slide.title}
            </h1>
            <p dir="auto" className="mt-2 text-right font-latin text-[clamp(1.4rem,2.9vw,3rem)] font-medium leading-tight">
              {slide.titleAccent}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">{slide.subtitle}</p>
            <Link href={slide.href} className="action-primary mt-6 inline-flex min-h-12 items-center gap-6 px-6 text-sm font-bold">
              {slide.cta}<ArrowLeft01Icon size={18} />
            </Link>
          </div>
          <div className="flex items-center justify-between border-t border-line pt-4">
            <span className="font-latin text-xs tracking-widest" dir="ltr">
              {String(index + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
            </span>
            <div className="flex gap-2">
              <button type="button" className="slide-control" aria-label="العرض السابق" onClick={() => advance(-1)}><ArrowRight01Icon size={17} /></button>
              <button type="button" className="slide-control" aria-label="العرض التالي" onClick={() => advance(1)}><ArrowLeft01Icon size={17} /></button>
            </div>
          </div>
        </div>
        <figure className="relative order-first min-h-52 overflow-hidden bg-ink md:order-none md:min-h-[440px]">
          <Image src={slide.image} alt={slide.alt} fill preload={index === 0} sizes="(min-width: 768px) 54vw, 100vw" className="object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/90 to-transparent px-6 pb-6 pt-16 text-xs font-semibold text-white md:px-8">
            <span>{slide.badge}</span><span>{slide.priceNote}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
