import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { brideWedding, wedding } from "@/config/wedding";

const sides = [
  {
    href: "/bride",
    badge: "Bride's Side",
    name: brideWedding.bride.name,
    subtitle: "Smt. Reeta & Shri Vijay Srivastava",
    date: "28 – 30 January 2027",
    location: "Hotel Cozzet Royale · Kanpur",
    cta: "Open Bride's Invitation",
  },
  {
    href: "/groom",
    badge: "Groom's Side",
    name: wedding.groom.name,
    subtitle: "Baraat Nikasi · 29 Jan, 4:00 PM",
    date: "28 – 29 January 2027",
    location: "Rose Villa · Labour Colony",
    cta: "Open Groom's Invitation",
  },
];

export default function Page() {
  return (
    <main
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-x-hidden px-5 py-6 text-[#fff8ee] sm:h-[100svh] sm:overflow-hidden sm:px-8 sm:py-8"
      style={{
        background:
          "radial-gradient(90% 65% at 50% 0%, #5c1629 0%, #3a0c18 48%, #22060e 100%)",
      }}
    >
      {/* Subtle architectural frame lines */}
      <div className="pointer-events-none fixed inset-2.5 rounded-[2px] border border-[#e3c178]/25 sm:inset-4" />
      <div className="pointer-events-none fixed inset-3.5 rounded-[1px] border border-[#e3c178]/12 sm:inset-5" />

      {/* Soft top light pool */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[360px] w-[680px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{ background: "radial-gradient(circle, #c89b4b 0%, transparent 70%)" }}
      />

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center">
        {/* Invocation */}
        <p className="font-deva text-sm tracking-[0.12em] text-[#ecd194] sm:text-base">
          {brideWedding.invocation}
        </p>

        {/* Eyebrow */}
        <div className="mt-3 flex items-center gap-3">
          <span className="h-px w-8 bg-[#e3c178]/60 sm:w-12" />
          <span className="font-sans text-[0.65rem] font-medium tracking-[0.38em] text-[#ecd194] uppercase">
            Shubh Vivah · 29 Jan 2027
          </span>
          <span className="h-px w-8 bg-[#e3c178]/60 sm:w-12" />
        </div>

        {/* Couple Names — crisp ivory in Cinzel for sharp legibility */}
        <h1 className="font-royal mt-4 flex flex-col items-center justify-center gap-y-0.5 text-[clamp(2.2rem,6.5vw,3.9rem)] leading-[1.05] font-semibold tracking-[0.12em] text-[#fffaf0] uppercase sm:flex-row sm:gap-x-5">
          <span className="drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]">
            {wedding.bride.name}
          </span>
          <span className="font-serif text-[0.55em] font-normal tracking-normal text-[#e6c373] italic lowercase">
            &nbsp;&amp;&nbsp;
          </span>
          <span className="drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]">
            {wedding.groom.name}
          </span>
        </h1>

        {/* Hairline ornament divider */}
        <div className="mt-4 flex items-center gap-3">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#e3c178]/70 sm:w-24" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#e3c178] bg-[#e3c178]/30" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#e3c178]/70 sm:w-24" />
        </div>

        {/* Subtitle */}
        <p className="font-serif mt-3 max-w-lg text-[clamp(1rem,2vw,1.18rem)] leading-snug text-[#f6ead7]">
          With the blessings of our elders, we joyfully invite you to join us in
          celebrating the union of our families.
        </p>

        {/* Prompt */}
        <p className="font-sans mt-6 text-[0.66rem] font-medium tracking-[0.34em] text-[#e6c373] uppercase">
          Select Your Invitation
        </p>

        {/* Two crisp side cards */}
        <div className="mt-3.5 grid w-full max-w-2xl gap-4 sm:grid-cols-2 sm:gap-5">
          {sides.map((side) => (
            <Link
              key={side.href}
              href={side.href}
              className="group relative flex flex-col items-center overflow-hidden rounded-[6px] border border-[#e3c178]/45 bg-[#fff9f0] px-5 py-5 text-[#2f0a14] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-1 hover:border-[#e6c373] hover:shadow-[0_28px_60px_-18px_rgba(230,195,115,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6c373] sm:px-6 sm:py-6"
            >
              {/* Top gold accent bar */}
              <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#8b5e1a] via-[#d9b25f] to-[#8b5e1a]" />

              <span className="font-sans text-[0.62rem] font-semibold tracking-[0.3em] text-[#8a5e1d] uppercase">
                {side.badge}
              </span>

              <span className="font-royal mt-1.5 text-2xl font-semibold tracking-[0.1em] text-[#4a1020] uppercase sm:text-[1.75rem]">
                {side.name}
              </span>

              <span className="font-serif mt-1 text-[0.98rem] text-[#5e3a32] italic">
                {side.subtitle}
              </span>

              <div className="my-3.5 h-px w-12 bg-[#d6ae69]/70 transition-all duration-300 group-hover:w-20 group-hover:bg-[#a87b37]" />

              <div className="space-y-1 text-[0.8rem] text-[#4e3029]">
                <p className="flex items-center justify-center gap-1.5">
                  <CalendarDays size={13} className="shrink-0 text-[#9c6f27]" aria-hidden />
                  <span>{side.date}</span>
                </p>
                <p className="flex items-center justify-center gap-1.5">
                  <MapPin size={13} className="shrink-0 text-[#9c6f27]" aria-hidden />
                  <span>{side.location}</span>
                </p>
              </div>

              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#4a1020] px-5 py-2 font-sans text-[0.65rem] font-medium tracking-[0.22em] text-[#fff8ee] uppercase transition-colors duration-300 group-hover:bg-[#6b1a30]">
                {side.cta}
                <ArrowRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden
                />
              </span>
            </Link>
          ))}
        </div>

        {/* Minimal footer */}
        <p className="mt-6 font-sans text-[0.62rem] tracking-[0.3em] text-[#ecd194]/70 uppercase">
          Kanpur · Uttar Pradesh
        </p>
      </div>
    </main>
  );
}
