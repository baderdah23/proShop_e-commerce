import { SiAmd, SiRedragon, SiStripe, SiApple, SiHonor, SiNvidia, SiRazer, SiSamsung, SiXiaomi } from "react-icons/si";

const brands = [
  ["Apple", SiApple, "#627e9b"],
  ["Samsung", SiSamsung, "#1428a0"],
  ["NVIDIA", SiNvidia, "#76b900"],
  ["Honor", SiHonor, "#0072ce"],
  ["Razer", SiRazer, "#25ad1e"],
  ["Xiaomi", SiXiaomi, "#ff6900"],
  ["AMD", SiAmd, "#ed1c24"],
  ["Redragon", SiRedragon, "#ce1426"],
  ["Stripe", SiStripe, "#635bff"],
] as const;

export function BrandStrip() {
  return (
    <ul dir="ltr" aria-label="العلامات التجارية" className="my-9 grid grid-cols-3 items-center justify-items-center gap-y-6 border-y border-line py-7 sm:my-12 lg:grid-cols-9">
      {brands.map(([name, Icon, color]) => (
        <li key={name} aria-label={name} className="grid h-10 place-content-center">
          <Icon color={color} aria-hidden className={name === "Samsung" || name === "Honor" ? "size-20 xl:size-24" : "size-8 sm:size-10"} />
        </li>
      ))}
    </ul>
  );
}
