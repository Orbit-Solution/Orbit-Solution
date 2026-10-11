import React from "react"
import { ArrowRight, Star, ShieldCheck, Zap, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface AvatarList {
  image: string
}

interface HeroSectionProps {
  avatarList: AvatarList[]
}

export default function HeroSection({ avatarList }: HeroSectionProps) {
  // Reliable high-res avatars
  const fallbackAvatars = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
  ]

  const avatarsToDisplay =
    avatarList && avatarList.length > 0
      ? avatarList
      : fallbackAvatars.map((url) => ({ image: url }))

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40">
        <div className="h-[450px] w-[700px] rounded-full bg-gradient-to-tr from-blue-600/30 to-indigo-600/30 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
          Next-Gen Software & AI Systems Built to{" "}
          <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
            Accelerate Your Growth
          </span>
        </h1>

        {/* Supporting Copy */}
        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
          We replace fragmented tools and manual overhead with high-performance web applications,
          AI automation pipelines, and custom enterprise software designed for ambitious Australian businesses.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:from-blue-500 hover:to-indigo-500 transition-all text-base px-8 h-12"
          >
            <a href="/contact" className="gap-2">
              <span>Book Discovery Call</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full sm:w-auto border-white/15 bg-white/[0.03] text-white hover:bg-white/[0.08] hover:border-white/30 text-base h-12"
          >
            <a href="/services">Explore Solutions</a>
          </Button>
        </div>

        {/* Social Proof Stack (Avatars + Star Rating) */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 text-left">
          <div className="flex -space-x-3 overflow-hidden p-1">
            {avatarsToDisplay.slice(0, 4).map((av, index) => (
              <img
                key={index}
                src={av.image || fallbackAvatars[index % fallbackAvatars.length]}
                alt={`Client avatar ${index + 1}`}
                className="inline-block h-10 w-10 rounded-full border-2 border-[#05070f] object-cover shadow"
                onError={(e) => {
                  // Fallback if image fails to load
                  e.currentTarget.src = fallbackAvatars[index % fallbackAvatars.length]
                }}
              />
            ))}
          </div>

          <div className="flex flex-col items-center sm:items-start text-xs">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
              ))}
              <span className="font-bold text-white ml-1 text-sm">4.9/5</span>
            </div>
            <p className="text-slate-400 font-medium">
              Trusted by 30+ Australian CEOs, founders & operations leaders
            </p>
          </div>
        </div>

        {/* Key Pillars Strip */}
        <div className="mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">100% Code Ownership</h4>
              <p className="text-xs text-slate-400">Complete IP transfer on launch</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Perth Tech Lead</h4>
              <p className="text-xs text-slate-400">Direct senior engineer access</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Fast Time-to-Market</h4>
              <p className="text-xs text-slate-400">Production sprints in 2–4 weeks</p>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-10 sm:grid-cols-4">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-white font-mono">14d</div>
            <div className="mt-1 text-xs text-slate-400">Average MVP Sprint</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-white font-mono">99.8%</div>
            <div className="mt-1 text-xs text-slate-400">Uptime &amp; Reliability</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-white font-mono">100%</div>
            <div className="mt-1 text-xs text-slate-400">Code &amp; IP Ownership</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-white font-mono">24/7</div>
            <div className="mt-1 text-xs text-slate-400">Technical Support</div>
          </div>
        </div>
      </div>
    </section>
  )
}
