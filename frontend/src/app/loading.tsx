import { BrandMark } from "@/shared/components/BrandMark";

export default function Loading() {
  return (
    <div role="status" aria-label="جاري تحميل الصفحة" className="min-h-screen">
      <div className="h-8 bg-ink" />
      <div className="shell flex justify-center py-6">
        <BrandMark />
      </div>
      <div aria-hidden className="shell grid animate-pulse grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="col-span-full mb-6 aspect-[1.72] rounded-3xl bg-paper sm:aspect-[3]" />
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index}>
            <div className="aspect-square rounded-2xl bg-paper" />
            <div className="mt-4 h-4 w-4/5 rounded-full bg-line" />
            <div className="mt-3 h-5 w-1/2 rounded-full bg-paper" />
          </div>
        ))}
      </div>
    </div>
  );
}
