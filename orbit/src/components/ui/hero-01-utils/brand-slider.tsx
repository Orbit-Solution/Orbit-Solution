import React from "react"
import { Marquee } from "@/components/ui/marquee"

export interface BrandList {
  image: string
  lightimg?: string
  name: string
}

interface BrandSliderProps {
  brandList?: BrandList[]
  duration?: number
  pauseOnHover?: boolean;
}

export default function BrandSlider({
  brandList,
  duration = 24,
  pauseOnHover = true,
}: BrandSliderProps) {
  // Built-in tech stack & client ecosystem partners
  const defaultBrands: BrandList[] = [
    {
      name: "Next.js",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    },
    {
      name: "React",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "TypeScript",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    },
    {
      name: "Python",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "Node.js",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "PostgreSQL",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    },
    {
      name: "Docker",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    },
    {
      name: "Tailwind CSS",
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
  ]

  const items = brandList && brandList.length > 0 ? brandList : defaultBrands

  return (
    <div className="relative w-full overflow-hidden border-y border-white/[0.08] bg-[#05070f]/90 py-8">
      <div className="mx-auto max-w-7xl px-4 text-center mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          ENTERPRISE TECH STACK &amp; PRODUCTION PLATFORMS WE BUILD WITH
        </p>
      </div>

      <Marquee
        duration={duration}
        pauseOnHover={pauseOnHover}
        fade={true}
        fadeAmount={12}
        className="py-1"
      >
        {items.map((brand) => (
          <div
            key={brand.name}
            className="mx-4 flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-5 py-2.5 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.06] hover:scale-105 cursor-pointer group"
          >
            {brand.image ? (
              <img
                src={brand.image}
                alt={brand.name}
                className="h-6 w-6 object-contain filter grayscale group-hover:grayscale-0 transition-all opacity-70 group-hover:opacity-100"
                onError={(e) => {
                  e.currentTarget.style.display = "none"
                }}
              />
            ) : null}
            <span className="text-sm font-semibold tracking-tight text-slate-300 group-hover:text-white transition-colors">
              {brand.name}
            </span>
          </div>
        ))}
      </Marquee>
    </div>
  )
}
