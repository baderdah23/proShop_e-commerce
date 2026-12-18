"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft01Icon, ArrowRight01Icon, ShoppingBag01Icon } from "hugeicons-react";
import { heroSlides } from "../config/hero-slides";

/** Manual, cyclic product campaigns. <HeroSlider /> links to matching live inventory. */
export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const slide = heroSlides[index];

  function advance(offset: number) {
    setIndex((current) => (current + offset + heroSlides.length) % heroSlides.length);
  }

  return (
    <section aria-label="عروض المنتجات" aria-roledescription="عارض شرائح"
      className="relative isolate flex w-full aspect-[1.72] min-h-44 items-center overflow-hidden rounded-2xl bg-paper sm:aspect-[3] sm:min-h-60 lg:min-h-72 lg:rounded-3xl">
      <Image key={slide.image} src={slide.image} alt="" priority={index === 0} unoptimized fill
        className={`-z-20 object-cover ${slide.position}`} />
      {slide.dark && <div className="absolute inset-0 -z-10 bg-linear-to-l from-black/85 via-black/55 to-transparent" />}
      <div aria-live="polite" aria-atomic="true" className={`w-[55%] pb-6 text-center sm:pb-0 ${slide.dark ? "text-white" : "text-ink"}`}>
        <h1 className="text-[clamp(1.05rem,5.2vw,4.3rem)] font-bold leading-tight">{slide.title}</h1>
        <p dir="ltr" className="mt-2 text-[clamp(0.68rem,1.75vw,1.5rem)] font-bold tracking-tight">{slide.model}</p>
        <Link href={`/products?search=${encodeURIComponent(slide.search)}`}
          className={`mt-3 inline-flex min-h-10 items-center gap-3 rounded-full px-5 text-xs font-bold transition-colors sm:mt-6 sm:h-[54px] sm:px-8 sm:text-base ${slide.dark ? "bg-white text-ink hover:bg-peach" : "action-primary"}`}>
          تسوّق الآن <ShoppingBag01Icon size={17} aria-hidden />
        </Link>
      </div>
      <div className="absolute start-2 bottom-2 flex gap-1.5 sm:start-6 sm:bottom-6 sm:gap-2">
        {[-1, 1].map((step) => (
          <button key={step} type="button" onClick={() => advance(step)}
            className="grid size-9 place-items-center rounded-full bg-white text-ink transition hover:bg-peach sm:size-11"
            aria-label={step === 1 ? "العرض التالي" : "العرض السابق"}>
            {step === 1 ? <ArrowLeft01Icon size={19} /> : <ArrowRight01Icon size={19} />}
          </button>
        ))}
      </div>
    </section>
  );
}
