"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";
import Floaty from "@/components/motion/Floaty";
import { SITE } from "@/lib/site";

const chip =
  "grid place-items-center rounded-2xl bg-white shadow-lift ring-1 ring-line";

export default function Hero() {
  const reduce = useReducedMotion();
  const stagger = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 },
        };

  return (
    <section className="texture-cream relative overflow-hidden">
      <div className="container-x grid items-center gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
        <div>
          <motion.p {...stagger(0)} className="eyebrow mb-5">
            Casula&apos;s fresh market · since {SITE.established}
          </motion.p>
          <motion.h1 {...stagger(1)} className="display-xl font-bold text-ink balance">
            Fresh-picked fruit &amp; veg,{" "}
            <span className="text-forest">worth the trip.</span>
          </motion.h1>
          <motion.p {...stagger(2)} className="mt-6 max-w-[46ch] text-lg text-ink-soft">
            Hand-chosen at the Sydney Markets every morning. Walk in to colour,
            aroma and produce that actually tastes the way it should.
          </motion.p>

          <motion.div {...stagger(3)} className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={SITE.directionsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin className="h-[18px] w-[18px]" /> Get directions
            </a>
            <a className="btn btn-honey" href={`tel:${SITE.phoneTel}`}>
              <Phone className="h-[18px] w-[18px]" /> Call now
            </a>
            <Link className="btn btn-outline" href="/visit">
              <Clock className="h-[18px] w-[18px]" /> View hours
            </Link>
          </motion.div>

          <motion.dl {...stagger(4)} className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-line pt-7">
            {[
              ["7am", "Open from, weekdays"],
              ["Daily", "Markets-fresh delivery"],
              ["2 min", "From Casula station"],
            ].map(([big, small]) => (
              <div key={small}>
                <dt className="sr-only">{small}</dt>
                <dd className="font-display text-2xl font-bold text-forest">{big}</dd>
                <span className="text-sm text-ink-soft">{small}</span>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Hero visual */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl2 shadow-glow ring-1 ring-line sm:aspect-square md:aspect-[4/5]">
            <Image
              src="/images/hero-produce.jpg"
              alt="A vibrant fresh produce display at Casula Central Fresh"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/25 to-transparent" />
          </div>

          <Floaty className="absolute -left-4 top-8 hidden sm:block" duration={7}>
            <div className={`${chip} h-20 w-20`}>
              <svg viewBox="0 0 64 64" className="h-11 w-11"><circle cx="32" cy="38" r="20" fill="#C7402F" /><path d="M32 18c0-6 6-8 6-8-2 4 0 8-6 8z" fill="#2E7D4F" /></svg>
            </div>
          </Floaty>
          <Floaty className="absolute -right-3 top-24 hidden sm:block" duration={8} delay={0.6} amplitude={12}>
            <div className={`${chip} h-16 w-16`}>
              <svg viewBox="0 0 64 64" className="h-9 w-9"><circle cx="32" cy="34" r="20" fill="#E07B23" /><path d="M32 14c0-3 4-4 4-4-1 3 1 4-4 4z" fill="#2E7D4F" /></svg>
            </div>
          </Floaty>
          <Floaty className="absolute -bottom-4 left-10 hidden sm:block" duration={6.5} delay={1}>
            <div className="rounded-full bg-honey px-4 py-2.5 text-sm font-extrabold text-ink shadow-lift">
              Picked this morning
            </div>
          </Floaty>
        </motion.div>
      </div>
    </section>
  );
}
