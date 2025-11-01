"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Github } from "lucide-react";
import Link from "next/link";
import { copy } from "@copy";
import { trackEvent } from "@analytics";

const heroCopy = copy.hero;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient text-white">
      <div className="container-responsive py-24">
        <motion.span
          className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-sm uppercase tracking-wide"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {heroCopy.eyebrow}
        </motion.span>
        <motion.h1
          className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.45, ease: "easeOut" }}
        >
          {heroCopy.heading}
        </motion.h1>
        <motion.p
          className="mt-6 max-w-2xl text-lg text-primary-foreground/90"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.45, ease: "easeOut" }}
        >
          {heroCopy.subheading}
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.45, ease: "easeOut" }}
        >
          <Link
            href="#docs"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-primary shadow-lg transition hover:-translate-y-0.5 hover:bg-primary-foreground"
            onClick={() => trackEvent({ eventName: "cta_doc_click" })}
          >
            <BookOpen className="h-4 w-4" />
            {heroCopy.primaryCta}
          </Link>
          <Link
            href="https://github.com/oredu/oredu-library"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 text-white transition hover:border-white hover:bg-white/10"
            onClick={() => trackEvent({ eventName: "cta_github_click" })}
          >
            <Github className="h-4 w-4" />
            {heroCopy.secondaryCta}
          </Link>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-3 text-sm uppercase tracking-wide text-white/80 transition hover:bg-white/20"
            onClick={() => {
              void navigator.clipboard.writeText(heroCopy.tertiaryCta);
              trackEvent({ eventName: "cta_install_copy" });
            }}
          >
            <ArrowRight className="h-4 w-4" />
            {heroCopy.tertiaryCta}
          </button>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2)_0,rgba(255,255,255,0)_60%)]" />
    </section>
  );
}
