import Link from "next/link";
import { wedding } from "@/config/wedding";

const choices = [
  { href: "/bride", label: "Bride's Side", name: wedding.bride.name },
  { href: "/groom", label: "Groom's Side", name: wedding.groom.name },
];

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 px-6 text-center">
      <div>
        <p className="font-sans text-xs uppercase tracking-[0.4em] text-gold-deep">Shubh Vivah</p>
        <h1 className="font-script mt-4 text-5xl text-maroon sm:text-7xl">
          {wedding.bride.name} &amp; {wedding.groom.name}
        </h1>
        <p className="font-serif mt-4 text-xl italic text-ink">Whose side are you joining us from?</p>
      </div>
      <div className="flex w-full max-w-md flex-col gap-4 sm:flex-row">
        {choices.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="flex-1 rounded-full border border-gold-deep bg-parchment px-8 py-4 font-serif text-lg text-maroon-deep shadow-sm transition hover:bg-maroon hover:text-ivory"
          >
            <span className="block text-xs uppercase tracking-[0.3em] opacity-70">{c.label}</span>
            <span className="font-script text-3xl">{c.name}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
