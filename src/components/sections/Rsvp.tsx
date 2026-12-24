"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useWedding } from "../WeddingContext";
import { CornerFlourish, Mandala, OrnateDivider } from "../art/Decor";
import RevealText from "../ui/RevealText";

type Status = "idle" | "sending" | "accepted" | "declined" | "error";

export default function Rsvp() {
  const wedding = useWedding();
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const honeypot = useRef<HTMLInputElement>(null);
  const max = wedding.rsvp.maxGuests;

  const submit = async (attending: boolean) => {
    setError("");
    if (name.trim().length < 2) {
      setError("Please tell us your name.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          guests: attending ? guests : 0,
          attending,
          message: message.trim(),
          website: honeypot.current?.value ?? "",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus(attending ? "accepted" : "declined");
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  };

  const sending = status === "sending";
  const done = status === "accepted" || status === "declined";

  return (
    <section id="rsvp" className="relative overflow-hidden px-5 pt-20 pb-28 sm:px-8" aria-label="RSVP">
      <div className="absolute inset-0 -z-10" style={{ background: "radial-gradient(70% 60% at 50% 50%, rgba(235,196,196,.45), transparent 70%)" }} />
      <Mandala className="spin-slower pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-20" />

      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="parchment frame-gold relative mx-auto max-w-2xl rounded-[28px] px-6 py-14 sm:px-14"
      >
        <CornerFlourish className="absolute top-2 left-2 w-12" />
        <CornerFlourish className="absolute top-2 right-2 w-12 -scale-x-100" />
        <CornerFlourish className="absolute bottom-2 left-2 w-12 -scale-y-100" />
        <CornerFlourish className="absolute right-2 bottom-2 w-12 -scale-100" />

        <header className="text-center">
          <p className="eyebrow text-[#a87b37]">RSVP</p>
          <RevealText as="h2" text={wedding.copy.rsvpHeading} className="mt-3 font-display text-[clamp(1.7rem,4.6vw,2.6rem)] leading-tight text-[#5a1a2b] italic" />
          <OrnateDivider className="mx-auto mt-5 w-48" />
          {wedding.rsvp.deadline && <p className="mt-3 font-serif text-lg text-[#8a5a2a] italic">{wedding.rsvp.deadline}</p>}
        </header>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.form
              key="form"
              exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
              transition={{ duration: 0.5 }}
              className="mt-10 space-y-7"
              onSubmit={(e) => {
                e.preventDefault();
                submit(true);
              }}
              noValidate
            >
              {/* bots fill this, humans never see it */}
              <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden />

              <label className="block">
                <span className="eyebrow text-[0.66rem] text-[#a87b37]">Guest name</span>
                <input
                  className="field"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  maxLength={80}
                  autoComplete="name"
                  required
                />
              </label>

              <div>
                <span className="eyebrow text-[0.66rem] text-[#a87b37]">Number of attendees</span>
                <div className="mt-3 flex items-center gap-5">
                  <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="grid h-11 w-11 place-items-center rounded-full border border-[#d6ae69] text-[#812e42] transition hover:bg-[#812e42] hover:text-[#fff8ec]" aria-label="Fewer guests">
                    <Minus size={16} />
                  </button>
                  <div className="relative h-12 w-14 overflow-hidden text-center font-display text-4xl text-[#812e42]" aria-live="polite">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span key={guests} className="absolute inset-0" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }}>
                        {guests}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <button type="button" onClick={() => setGuests((g) => Math.min(max, g + 1))} className="grid h-11 w-11 place-items-center rounded-full border border-[#d6ae69] text-[#812e42] transition hover:bg-[#812e42] hover:text-[#fff8ec]" aria-label="More guests">
                    <Plus size={16} />
                  </button>
                  <span className="font-serif text-lg text-[#8a5a2a] italic">{guests === 1 ? "just me" : "including me"}</span>
                </div>
              </div>

              <label className="block">
                <span className="eyebrow text-[0.66rem] text-[#a87b37]">A message for the couple (optional)</span>
                <textarea className="field min-h-[96px] resize-none" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your blessings and wishes…" maxLength={500} />
              </label>

              <fieldset>
                <legend className="eyebrow mb-4 block w-full text-center text-[0.66rem] text-[#a87b37]">Will you be joining us?</legend>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <button type="submit" disabled={sending} className="btn-gold">
                    {sending ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#4a1c26] border-t-transparent" aria-hidden /> : "✦"} Joyfully Accept
                  </button>
                  <button type="button" disabled={sending} onClick={() => submit(false)} className="btn-outline">
                    Regretfully Decline
                  </button>
                </div>
              </fieldset>

              <AnimatePresence>
                {error && (
                  <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center font-serif text-lg text-[#a3263d] italic" role="alert">
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.form>
          ) : (
            <motion.div key="thanks" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 flex flex-col items-center text-center" role="status">
              {/* wax seal */}
              <motion.div
                initial={{ scale: 2.4, opacity: 0, rotate: -30 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
                className="relative grid h-28 w-28 place-items-center rounded-full"
                style={{ background: "radial-gradient(circle at 35% 30%, #b44a63, #812e42 55%, #4d1222)", boxShadow: "0 10px 30px -8px rgba(90,26,43,.6), inset 0 0 0 6px rgba(255,255,255,.08)" }}
              >
                <span className="font-royal text-2xl font-semibold tracking-[0.08em] text-[#f3d48e] uppercase">
                  {wedding.bride.name[0]}&amp;{wedding.groom.name[0]}
                </span>
                {Array.from({ length: 10 }).map((_, i) => (
                  <motion.span
                    key={i}
                    className="absolute h-2 w-2 rounded-full bg-[#d6ae69]"
                    initial={{ x: 0, y: 0, opacity: 1 }}
                    animate={{ x: Math.cos((i / 10) * Math.PI * 2) * 90, y: Math.sin((i / 10) * Math.PI * 2) * 90, opacity: 0 }}
                    transition={{ duration: 1.2, delay: 0.35, ease: "easeOut" }}
                  />
                ))}
              </motion.div>
              <motion.h3 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 font-royal text-[clamp(1.8rem,4.8vw,2.6rem)] font-semibold tracking-[0.08em] leading-tight text-[#812e42] uppercase">
                {status === "accepted" ? "Thank you!" : "You'll be missed"}
              </motion.h3>
              <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} className="mt-4 max-w-md font-serif text-xl text-[#4a2a22]">
                {status === "accepted"
                  ? `Dear ${name.trim()}, your presence means the world to us. We can't wait to celebrate with you.`
                  : `Dear ${name.trim()}, thank you for letting us know. We'll keep you in our hearts on the big day.`}
              </motion.p>
              <button
                type="button"
                className="mt-8 font-sans text-xs tracking-[0.25em] text-[#a87b37] uppercase underline-offset-4 hover:underline"
                onClick={() => setStatus("idle")}
              >
                Change my response
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
