import React from "react"
import { Menu, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export interface NavigationSection {
  title: string
  href: string
  isActive?: boolean
}

interface HeaderProps {
  navigationData: NavigationSection[]
}

export default function Header({ navigationData }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#05070f]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25">
            <span className="text-sm font-black text-white tracking-wider">OS</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-white">Orbit Solution</span>
            <span className="text-[10px] uppercase tracking-widest text-blue-400 font-mono">Sydney • Australia</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navigationData.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-all ${
                item.isActive
                  ? "bg-white/[0.08] text-white"
                  : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              {item.title}
            </a>
          ))}
        </nav>

        {/* Action Button & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <Button
            asChild
            size="sm"
            className="hidden sm:inline-flex bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-blue-600/20"
          >
            <a href="/contact" className="gap-1.5">
              <span>Book Strategy Call</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </Button>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white hover:bg-white/10">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-[#080d1e] border-white/10 text-white">
                <SheetHeader className="text-left">
                  <SheetTitle className="text-white font-bold flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded bg-blue-600 text-xs font-black">
                      OS
                    </div>
                    Orbit Solution
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-8 flex flex-col gap-3">
                  {navigationData.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
                    >
                      {item.title}
                    </a>
                  ))}
                  <div className="pt-4 border-t border-white/10">
                    <Button asChild className="w-full bg-blue-600 hover:bg-blue-500 text-white">
                      <a href="/contact">Book Strategy Call</a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
