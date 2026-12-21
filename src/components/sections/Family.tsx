"use client";

import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { useWedding } from "../WeddingContext";
import { CornerFlourish, Mandala, OrnateDivider } from "../art/Decor";
import RevealText from "../ui/RevealText";

export default function Family() {
  const { family } = useWedding();
  if (!family) return null;

  return (
    <section id="family" className="relative overflow-hidden px-5 pt-12 pb-24 sm:px-8" aria-label="Family and hosts">
      <Mandala className="spin-slower pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[860px] -translate-x-1/2 -translate-y-1/2 opacity-15" />

      <div className="mx-auto max-w-5xl">
        <header className="text-center">
          <p className="eyebrow text-[#a87b37]">With love &amp; blessings</p>
          <RevealText as="h2" text="The Family" className="mt-3 font-script text-[clamp(3rem,9vw,5.2rem)] leading-none text-[#812e42]" />
          <OrnateDivider className="mx-auto mt-5 w-52" />
        </header>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {/* Darshanabhilashi */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="parchment frame-gold relative rounded-[24px] px-7 py-10 text-center sm:px-10"
          >
            <CornerFlourish className="pointer-events-none absolute top-2 left-2 w-10" />
            <CornerFlourish className="pointer-events-none absolute top-2 right-2 w-10 -scale-x-100" />
            <h3 className="font-deva text-xl text-[#812e42]">{family.darshanabhilashiTitle}</h3>
            <OrnateDivider className="mx-auto my-4 w-36" />
            <ul className="space-y-2 font-serif text-[1.15rem] text-[#4a2a22]">
              {family.darshanabhilashi.map((person) => (
                <li key={person}>{person}</li>
              ))}
            </ul>
          </motion.div>

          {/* Vineet + Sender */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-8"
          >
            <div className="parchment frame-gold relative flex-1 rounded-[24px] px-7 py-10 text-center sm:px-10">
              <CornerFlourish className="pointer-events-none absolute top-2 left-2 w-10" />
              <CornerFlourish className="pointer-events-none absolute top-2 right-2 w-10 -scale-x-100" />
              <h3 className="font-deva text-xl text-[#812e42]">{family.vineetTitle}</h3>
              <OrnateDivider className="mx-auto my-4 w-36" />
              <ul className="space-y-2 font-serif text-[1.18rem] text-[#4a2a22]">
                {family.vineet.map((person) => (
                  <li key={person}>{person}</li>
                ))}
              </ul>
            </div>

            <div className="parchment frame-gold relative rounded-[24px] px-7 py-9 text-center sm:px-10">
              <h3 className="font-deva text-lg text-[#a87b37]">{family.sender.title}</h3>
              <p className="mt-2 font-display text-[1.25rem] font-medium text-[#5a1a2b]">{family.sender.names}</p>
              <p className="mt-2 flex items-center justify-center gap-2 font-serif text-lg text-[#4a2a22]">
                <MapPin size={16} className="shrink-0 text-[#b8873f]" aria-hidden />
                {family.sender.address}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
                {family.sender.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#d6ae69] bg-[#fff8ec]/80 px-4 py-1.5 font-sans text-sm tracking-[0.06em] text-[#812e42] transition hover:bg-[#812e42] hover:text-[#fff8ec]"
                  >
                    <Phone size={14} aria-hidden /> {phone}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bal Manuhar */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="parchment frame-gold relative mx-auto mt-10 max-w-3xl rounded-[24px] px-7 py-10 text-center sm:px-12"
        >
          <CornerFlourish className="pointer-events-none absolute top-2 left-2 w-9" />
          <CornerFlourish className="pointer-events-none absolute top-2 right-2 w-9 -scale-x-100" />
          <CornerFlourish className="pointer-events-none absolute bottom-2 left-2 w-9 -scale-y-100" />
          <CornerFlourish className="pointer-events-none absolute right-2 bottom-2 w-9 -scale-100" />

          <h3 className="font-deva text-xl text-[#812e42]">{family.balManuhar.title}</h3>
          <OrnateDivider className="mx-auto my-4 w-40" />
          <div className="font-deva space-y-1 text-[clamp(1.05rem,2.4vw,1.25rem)] text-[#5a1a2b]">
            {family.balManuhar.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className="mx-auto mt-3 max-w-xl font-serif text-base text-[#5a3a2a] italic">{family.balManuhar.translation}</p>
          <p className="mt-4 font-display text-lg font-medium text-[#812e42]">“{family.balManuhar.names}”</p>
        </motion.div>
      </div>
    </section>
  );
}
