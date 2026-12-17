"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Lily } from "@/components/illustrations/flowers/Lily";
import { BabyBreath } from "@/components/illustrations/flowers/BabyBreath";
import { Rose } from "@/components/illustrations/flowers/Rose";

export default function WelcomePage() {
  return (
    <div className="min-h-dvh flex flex-col bg-background overflow-hidden">
      <Header />

      <main className="flex-1 flex flex-col md:flex-row items-center justify-between px-6 sm:px-10 md:px-16 pb-10 md:pb-0 max-w-6xl mx-auto w-full gap-8 md:gap-4">
        {/* Copy + CTA */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex-1 text-center md:text-left pt-4 md:pt-0 order-2 md:order-1"
        >
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light leading-[1.05] tracking-tight text-ink">
            Flowers,
            <br />
            gathered
            <br />
            your way.
          </h1>

          <div className="h-px w-16 bg-beige my-7 mx-auto md:mx-0" />

          <p className="font-sans text-sm sm:text-base text-muted max-w-xs mx-auto md:mx-0 leading-relaxed mb-8">
            A small, quiet florist studio. Pick illustrated blooms, arrange them
            as you wish, and keep your little bouquet.
          </p>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-sage text-surface font-sans text-sm font-medium tracking-wide hover:bg-sage/90 active:scale-[0.98] transition-all shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
          >
            <span>Enter the Shop</span>
            <ArrowRight size={16} strokeWidth={1.8} />
          </Link>
        </motion.section>

        {/* Editorial botanical visual */}
        <motion.section
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
          className="flex-1 relative w-full max-w-[340px] sm:max-w-[420px] md:max-w-none aspect-square order-1 md:order-2 flex items-center justify-center"
          aria-hidden="true"
        >
          {/* Soft ambient circle */}
          <div className="absolute inset-6 rounded-full bg-beige/35" />

          {/* Composed blooms */}
          <div className="relative w-full h-full">
            <Lily className="absolute w-[66%] h-[66%] left-[14%] top-[12%] rotate-[-8deg]" />
            <Rose className="absolute w-[42%] h-[42%] right-[6%] top-[34%] rotate-[10deg]" />
            <BabyBreath className="absolute w-[64%] h-[64%] left-[2%] bottom-[2%] rotate-[-14deg]" />
          </div>
        </motion.section>
      </main>
    </div>
  );
}