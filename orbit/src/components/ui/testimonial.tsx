"use client";

import React, { useRef } from "react";
import { TimelineContent } from "@/components/ui/timeline-animation";
import Image from "next/image";

export interface ClientFeedbackProps {
  isDark?: boolean;
  companyName?: string;
  title?: string;
  subtitle?: string;
  className?: string;
}

export function ClientFeedback({
  isDark = true,
  companyName = "Orbit Solution",
  title = "Trusted by Startups and the World's Leading Companies",
  subtitle = "Let's hear how Orbit Solution clients feel about our engineering and automation service",
  className = "",
}: ClientFeedbackProps) {
  const testimonialRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.15,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  return (
    <main className={`w-full overflow-hidden ${isDark ? "bg-[#05070f] text-white" : "bg-white text-black"} ${className}`}>
      <section
        className={`relative h-full container mx-auto rounded-lg py-16 md:py-20 ${
          isDark ? "bg-[#05070f] text-white" : "bg-white text-black"
        }`}
        ref={testimonialRef}
      >
        {/* Glow accent in dark mode */}
        {isDark && (
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-96 rounded-full bg-blue-600/15 blur-[120px]" />
        )}

        <article className="max-w-screen-md mx-auto text-center space-y-3 px-4 relative z-10">
          <div className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400">
            Verified Momentum
          </div>
          <TimelineContent
            as="h2"
            className={`xl:text-4xl text-3xl font-bold tracking-tight font-heading ${isDark ? "text-white" : "text-black"}`}
            animationNum={0}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
          >
            {title}
          </TimelineContent>
          <TimelineContent
            as="p"
            className={`mx-auto text-sm sm:text-base max-w-xl ${isDark ? "text-zinc-400" : "text-gray-500"}`}
            animationNum={1}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
          >
            {subtitle}
          </TimelineContent>
        </article>

        <div className="lg:grid lg:grid-cols-3 gap-3 flex flex-col w-full lg:py-12 pt-10 pb-16 lg:px-10 px-4 relative z-10">
          {/* Column 1 */}
          <div className="md:flex lg:flex-col lg:space-y-3 h-full lg:gap-0 gap-3">
            <TimelineContent
              animationNum={0}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className={`lg:flex-[7] flex-[6] flex flex-col justify-between relative overflow-hidden rounded-xl border p-6 transition-all duration-300 hover:border-blue-500/40 ${
                isDark
                  ? "bg-[#0b101e] border-white/[0.1] text-zinc-100 shadow-xl"
                  : "bg-primaryColor border-gray-200 text-black"
              }`}
            >
              <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />
              <article className="mt-auto relative z-10">
                <p className={`text-sm sm:text-base leading-relaxed ${isDark ? "text-zinc-200" : "text-zinc-800"}`}>
                  &ldquo;{companyName} has been a game-changer for us. Their engineering quality is top-notch and their technical team is incredibly responsive.&rdquo;
                </p>
                <div className="flex justify-between items-center pt-6 border-t border-white/[0.08] mt-5">
                  <div>
                    <h3 className="font-semibold lg:text-lg text-sm text-white">Guillermo Rauch</h3>
                    <p className={`text-xs ${isDark ? "text-zinc-400" : "text-gray-500"}`}>CEO of Enigma</p>
                  </div>
                  <Image
                    src="https://cdn.21st.dev/assets/mirror/68/68c583189c0e1ce21e113c290c7052e2293db7036c14e54a632fb15290d9b8c4.jpg"
                    alt="Guillermo Rauch"
                    width={200}
                    height={200}
                    className="w-14 h-14 rounded-xl object-cover border border-white/[0.12] shadow-sm"
                  />
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={1}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="lg:flex-[3] flex-[4] lg:h-fit lg:shrink-0 flex flex-col justify-between relative bg-blue-600 text-white overflow-hidden rounded-xl border border-blue-400/40 p-6 shadow-xl shadow-blue-600/15 transition-all duration-300 hover:border-blue-300"
            >
              <article className="mt-auto">
                <p className="text-sm leading-relaxed text-blue-50">
                  &ldquo;We&apos;ve seen incredible results with {companyName}. Their deep expertise, dedication, and delivery speed are second to none.&rdquo;
                </p>
                <div className="flex justify-between items-center pt-5 border-t border-blue-400/30 mt-4">
                  <div>
                    <h3 className="font-semibold text-base text-white">Rika Shinoda</h3>
                    <p className="text-xs text-blue-100">CEO of Kintsugi</p>
                  </div>
                  <Image
                    src="https://cdn.21st.dev/assets/mirror/86/86a1c9c1309ca1d9fc99d59452c9c4a0f50ba192ddb264a3a0c76c4e78d7a405.jpg"
                    alt="Rika Shinoda"
                    width={200}
                    height={200}
                    className="w-12 h-12 rounded-xl object-cover border border-white/20"
                  />
                </div>
              </article>
            </TimelineContent>
          </div>

          {/* Column 2 */}
          <div className="lg:h-full md:flex lg:flex-col h-fit lg:space-y-3 lg:gap-0 gap-3">
            <TimelineContent
              animationNum={2}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className={`flex flex-col justify-between relative overflow-hidden rounded-xl border p-5 transition-all duration-300 hover:border-white/20 ${
                isDark
                  ? "bg-[#0c0f18] text-white border-white/[0.08]"
                  : "bg-[#111111] text-white border-gray-200"
              }`}
            >
              <article className="mt-auto">
                <p className="text-sm text-zinc-300 leading-relaxed">
                  &ldquo;Their team is highly professional, and their innovative AI solutions have truly transformed the way our operations function.&rdquo;
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-white/[0.06] mt-4">
                  <div>
                    <h3 className="font-semibold text-sm text-white">Reacher</h3>
                    <p className="text-xs text-zinc-400">CEO of OdeaoLabs</p>
                  </div>
                  <Image
                    src="https://cdn.21st.dev/assets/mirror/d7/d7ef0bb3c8517d3cb8bd73c054a87fcfbe86f836cff141a280a6431faa73847a.jpg"
                    alt="Reacher"
                    width={200}
                    height={200}
                    className="w-11 h-11 rounded-xl object-cover border border-white/10"
                  />
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={3}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className={`flex flex-col justify-between relative overflow-hidden rounded-xl border p-5 transition-all duration-300 hover:border-white/20 ${
                isDark
                  ? "bg-[#0c0f18] text-white border-white/[0.08]"
                  : "bg-[#111111] text-white border-gray-200"
              }`}
            >
              <article className="mt-auto">
                <p className="text-sm text-zinc-300 leading-relaxed">
                  &ldquo;We&apos;re extremely satisfied with {companyName}. Their architectural clarity and dedication exceeded our initial scope by miles.&rdquo;
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-white/[0.06] mt-4">
                  <div>
                    <h3 className="font-semibold text-sm text-white">John Sterling</h3>
                    <p className="text-xs text-zinc-400">CEO of Labsbo</p>
                  </div>
                  <Image
                    src="https://cdn.21st.dev/assets/mirror/aa/aaff9c71c06802290840b09e412d9d7a92159d3182cb1fb0e88c216711d27e47.jpg"
                    alt="John"
                    width={200}
                    height={200}
                    className="w-11 h-11 rounded-xl object-cover border border-white/10"
                  />
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={4}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className={`flex flex-col justify-between relative overflow-hidden rounded-xl border p-5 transition-all duration-300 hover:border-white/20 ${
                isDark
                  ? "bg-[#0c0f18] text-white border-white/[0.08]"
                  : "bg-[#111111] text-white border-gray-200"
              }`}
            >
              <article className="mt-auto">
                <p className="text-sm text-zinc-300 leading-relaxed">
                  &ldquo;Their customer support is absolutely exceptional. Senior engineers are always available, proactive, and remarkably knowledgeable.&rdquo;
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-white/[0.06] mt-4">
                  <div>
                    <h3 className="font-semibold text-sm text-white">Steven Sunny</h3>
                    <p className="text-xs text-zinc-400">CEO of Boxefi</p>
                  </div>
                  <Image
                    src="https://cdn.21st.dev/assets/mirror/34/34e73337944b73c8b25343cb5ff45ac43bb85358b64dc8d54f88769191d55253.jpg"
                    alt="Steven Sunny"
                    width={200}
                    height={200}
                    className="w-11 h-11 rounded-xl object-cover border border-white/10"
                  />
                </div>
              </article>
            </TimelineContent>
          </div>

          {/* Column 3 */}
          <div className="h-full md:flex lg:flex-col lg:space-y-3 lg:gap-0 gap-3">
            <TimelineContent
              animationNum={5}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="lg:flex-[3] flex-[4] flex flex-col justify-between relative bg-blue-600 text-white overflow-hidden rounded-xl border border-blue-400/40 p-6 shadow-xl shadow-blue-600/15 transition-all duration-300 hover:border-blue-300"
            >
              <article className="mt-auto">
                <p className="text-sm leading-relaxed text-blue-50">
                  &ldquo;{companyName} has been a key strategic engineering partner throughout our rapid product scaling journey.&rdquo;
                </p>
                <div className="flex justify-between items-center pt-5 border-t border-blue-400/30 mt-4">
                  <div>
                    <h3 className="font-semibold text-base text-white">Julian Vance</h3>
                    <p className="text-xs text-blue-100">Operations Lead, Automotive</p>
                  </div>
                  <Image
                    src="https://cdn.21st.dev/assets/mirror/5f/5fd63161d12eb2ed836aba11edd36efd6824e27b6a96151c1ee998a037b50f6d.jpg"
                    alt="Julian Vance"
                    width={200}
                    height={200}
                    className="w-12 h-12 rounded-xl object-cover border border-white/20"
                  />
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              animationNum={6}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className={`lg:flex-[7] flex-[6] flex flex-col justify-between relative overflow-hidden rounded-xl border p-6 transition-all duration-300 hover:border-blue-500/40 ${
                isDark
                  ? "bg-[#0b101e] border-white/[0.1] text-zinc-100 shadow-xl"
                  : "bg-primaryColor border-gray-200 text-black"
              }`}
            >
              <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />
              <article className="mt-auto relative z-10">
                <p className={`text-sm sm:text-base leading-relaxed ${isDark ? "text-zinc-200" : "text-zinc-800"}`}>
                  &ldquo;{companyName} has been a true game-changer for us. Their exceptional service, combined with their deep expertise and commitment to excellence, delivered immediate impact for our platform.&rdquo;
                </p>
                <div className="flex justify-between items-center pt-6 border-t border-white/[0.08] mt-5">
                  <div>
                    <h3 className="font-semibold lg:text-lg text-sm text-white">Paul Brauch</h3>
                    <p className={`text-xs ${isDark ? "text-zinc-400" : "text-gray-500"}`}>CTO of Spectrum</p>
                  </div>
                  <Image
                    src="https://cdn.21st.dev/assets/mirror/03/037ea54a1e1b16d4cb42b0ef3d87b27d6b39d3ced535afa3f97ef861753b6ea8.jpg"
                    alt="Paul Brauch"
                    width={200}
                    height={200}
                    className="w-14 h-14 rounded-xl object-cover border border-white/[0.12] shadow-sm"
                  />
                </div>
              </article>
            </TimelineContent>
          </div>
        </div>

        {/* Bottom decorative anchor frame */}
        <div
          className={`absolute border-b-2 bottom-4 h-16 z-[2] md:w-full w-[90%] md:left-0 left-[5%] ${
            isDark ? "border-white/[0.08]" : "border-[#e6e6e6]"
          }`}
        >
          <div
            className={`container mx-auto w-full h-full relative before:absolute before:-left-2 before:-bottom-2 before:w-4 before:h-4 before:shadow-sm before:border after:absolute after:-right-2 after:-bottom-2 after:w-4 after:h-4 after:shadow-sm after:border ${
              isDark
                ? "before:bg-[#05070f] before:border-white/20 after:bg-[#05070f] after:border-white/20"
                : "before:bg-white before:border-gray-300 after:bg-white after:border-gray-300"
            }`}
          />
        </div>
      </section>
    </main>
  );
}

export const Component = ClientFeedback;
export default ClientFeedback;
