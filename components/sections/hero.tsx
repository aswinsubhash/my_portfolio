"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, MapPin } from "@phosphor-icons/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import profile from "@/public/profile.png";
import { useContent } from "@/lib/useContent";
import { useCoarsePointer } from "@/lib/use-coarse-pointer";
import { buttonVariants } from "@/components/ui/button";
import { MaskReveal, EDITORIAL_EASE } from "@/components/ui/reveal";
import { Magnetic } from "@/components/ui/magnetic";

export function Hero() {
  const { personal, ui } = useContent();
  const reduce = useReducedMotion();
  const coarse = useCoarsePointer();
  const parallaxEnabled = !reduce && !coarse;

  const stageRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [-10, 18]);

  const nameParts = personal.name.split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : "";

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduce ? 0.01 : 0.65,
      ease: EDITORIAL_EASE,
      delay: reduce ? 0 : delay,
    },
  });

  return (
    <section
      id="home"
      ref={stageRef}
      className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      <div aria-hidden="true" className="hero-ambient-glow pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-stage-grid pointer-events-none absolute inset-0 -z-10 opacity-70" />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.85fr)] lg:gap-16">
          {/* Primary column */}
          <div className="flex flex-col gap-6">
            <motion.div {...enter(0)} className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elev/70 px-3.5 py-1.5 text-xs font-medium text-fg-muted">
                <span className="status-ping" aria-hidden="true" />
                {ui.about_spec.available}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-elev/70 px-3.5 py-1.5 text-xs font-medium text-fg-muted">
                <MapPin size={12} weight="bold" aria-hidden="true" className="text-accent" />
                {personal.location}
              </span>
            </motion.div>

            <h1 className="font-display text-5xl font-extrabold tracking-[var(--ls-display)] leading-[var(--lh-display)] text-fg sm:text-6xl lg:text-[4.5rem]">
              <MaskReveal as="div" mode="mount" delay={0.1}>
                {firstName}
              </MaskReveal>
              {lastName && (
                <MaskReveal as="div" mode="mount" delay={0.22}>
                  <span>
                    {lastName}
                    <span className="text-accent">.</span>
                  </span>
                </MaskReveal>
              )}
            </h1>

            <motion.div {...enter(0.38)} className="flex flex-col gap-3 border-s-2 border-accent ps-4">
              <p className="font-display text-lg font-semibold text-fg sm:text-xl">
                {personal.title}
              </p>
              <p className="text-sm font-medium text-accent">{personal.subtitle}</p>
              <p className="max-w-[50ch] text-[15px] leading-relaxed text-fg-muted">
                {personal.tagline}
              </p>
            </motion.div>

            <motion.div {...enter(0.52)} className="flex flex-wrap items-center gap-3 pt-1">
              <Magnetic>
                <a href="#projects" className={buttonVariants("primary", "group")}>
                  {ui.hero.viewProjects}
                  <ArrowRight
                    size={15}
                    weight="bold"
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  />
                </a>
              </Magnetic>
              <Magnetic>
                <a href={personal.resume} download className={buttonVariants("secondary")}>
                  {ui.hero.resume}
                </a>
              </Magnetic>
              <div className="flex items-center gap-2">
                {[
                  { href: personal.github, label: "GitHub", icon: <FaGithub size={15} /> },
                  { href: personal.linkedin, label: "LinkedIn", icon: <FaLinkedinIn size={14} /> },
                ].map(({ href, label, icon }) => (
                  <Magnetic key={label} strength={5}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <span aria-hidden="true">{icon}</span>
                    </a>
                  </Magnetic>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Portrait stage */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.7, ease: EDITORIAL_EASE, delay: reduce ? 0 : 0.3 }}
            className="relative mx-auto w-full max-w-[340px] lg:max-w-[380px]"
          >
            <div className="relative rounded-[24px] border border-border-strong/70 bg-gradient-to-b from-bg-elev to-bg-card p-3 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.55),inset_0_1px_0_var(--color-specular)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
              />
              <div className="relative overflow-hidden rounded-[16px] bg-bg-soft">
                <motion.div
                  style={parallaxEnabled ? { y: portraitY } : undefined}
                  className={parallaxEnabled ? "scale-[1.06]" : undefined}
                >
                  <Image
                    src={profile}
                    alt={personal.name}
                    priority
                    sizes="(min-width: 1024px) 380px, 320px"
                    className="h-auto w-full object-cover"
                  />
                </motion.div>
              </div>

              {/* Floating proof pills */}
              <motion.span
                initial={{ opacity: 0, scale: reduce ? 1 : 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 24, delay: reduce ? 0 : 0.65 }}
                className="absolute -bottom-4 start-4 rounded-full border border-border-strong bg-bg-card/90 px-3.5 py-1.5 text-xs font-medium text-fg shadow-lg backdrop-blur-md"
              >
                {ui.about_spec.focusVal} · {ui.about_spec.expVal}
              </motion.span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
