import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Image from "next/image";

export default function ProductsCard({
  price,
  image,
  category,
  name,
}: {
  price: number;
  image: string;
  category: string;
  name: string;
}) {
  return (
    <Card className="group w-full max-w-[360px] cursor-pointer overflow-hidden rounded-none border border-[#e9dfd0] bg-[#f7f3ec] text-[#45372f] shadow-none transition-all duration-500 ease-out hover:-translate-y-2 hover:border-[#c5a46d] hover:shadow-[0_22px_45px_rgba(69,55,47,0.14)]">
      <CardHeader className="overflow-hidden p-3">
        <div className="card-shine relative overflow-hidden bg-[#eee7dc]">
          <Image
            width={1070}
            height={1070}
            src={image}
            alt={name}
            className="aspect-square w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]"
          />
          <div className="absolute bottom-3 left-3 border border-[#c5a46d]/60 bg-[#faf8f3]/90 px-3 py-1.5 transition-transform duration-500 group-hover:translate-x-1">
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#8e7048]">
              Maison Sélène
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col items-start px-5 pb-5 pt-2">
        <span className="mb-3 text-[10px] uppercase tracking-[0.25em] text-[#8e7048]">
          {category}
        </span>

        <div className="flex w-full items-start justify-between gap-3">
          <h3 className="font-serif text-xl font-medium leading-snug text-[#45372f]">
            {name}
          </h3>

          <span className="shrink-0 text-sm font-medium tracking-wide text-[#8e7048]">
            ${price}
          </span>
        </div>

        {/* Gold line that grows on hover */}
        <div className="relative mt-4 h-px w-full bg-[#e5d9c8]">
          <span className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-[#c5a46d] transition-transform duration-700 ease-out group-hover:scale-x-100" />
        </div>
      </CardContent>
    </Card>
  );
}
