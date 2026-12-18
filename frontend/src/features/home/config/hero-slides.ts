export interface HeroSlide {
  image: string;
  title: string;
  model: string;
  search: string;
  position: string;
  dark?: boolean;
}

// The existing search route resolves live catalog entries without embedding database IDs.
export const heroSlides: HeroSlide[] = [
  {
    image: "/images/hero/orange.webp",
    title: "اسمع كل خطوة",
    model: "Logitech G PRO X Wireless",
    search: "G Pro X Wireless",
    position: "object-[23%_center] sm:object-center",
  },
  {
    image: "/images/hero/blue.webp",
    title: "صوّر أدق التفاصيل",
    model: "Samsung Galaxy S24 Ultra",
    search: "Galaxy S24 Ultra",
    position: "object-[64%_center] sm:object-center",
    dark: true,
  },
  {
    image: "/images/hero/mint.webp",
    title: "ارفع أداء جهازك",
    model: "GeForce RTX 4090",
    search: "RTX 4090",
    position: "object-[48%_center] sm:object-[35%_center] lg:object-center",
  },
  {
    image: "/images/hero/race.webp",
    title: "وسّع مجال الرؤية",
    model: "Samsung Odyssey G9",
    search: "Odyssey G9",
    position: "object-[48%_center] sm:object-center",
    dark: true,
  },
];
