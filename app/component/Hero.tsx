"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowDownRight, FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const navigation = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function HeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f5f1e8] text-[#25231f]">
      <div aria-hidden="true" className="hero-blob hero-blob-one pointer-events-none absolute -right-32 top-28 h-[28rem] w-[28rem] rounded-full bg-[#e7dfcf] blur-3xl" />
      <div aria-hidden="true" className="hero-blob hero-blob-two pointer-events-none absolute -bottom-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-[#d7c8e5] blur-3xl" />

      <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-[#25231f]/10 bg-[#f5f1e8]/90 py-3 backdrop-blur-xl" : "bg-transparent py-5 sm:py-7"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" className="flex items-center gap-3" aria-label="Dosunmu Victor home">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#5b3d82] text-sm font-bold tracking-tight text-white">DV</span>
            <span className="text-sm font-semibold tracking-wide sm:text-base">Dosunmu Victor<span className="text-[#d26b48]">.</span></span>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            {navigation.map((item) => (
              <Link key={item.label} href={item.href} className="text-sm font-medium text-[#5a5751] transition-colors hover:text-[#5b3d82]">{item.label}</Link>
            ))}
            <a href="mailto:hello@dosunmuvictor.com" className="inline-flex items-center gap-2 rounded-full bg-[#25231f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5b3d82]">
              Let&apos;s talk <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-[#25231f]/15 md:hidden" onClick={() => setIsMenuOpen((open) => !open)} aria-label={isMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMenuOpen}>
            {isMenuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
        {isMenuOpen && (
          <div className="absolute inset-x-0 top-full border-b border-[#25231f]/10 bg-[#f5f1e8] px-5 pb-6 pt-3 shadow-lg md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {navigation.map((item) => (
                <Link key={item.label} href={item.href} onClick={() => setIsMenuOpen(false)} className="rounded-xl px-3 py-3 font-medium text-[#5a5751] hover:bg-white/70">{item.label}</Link>
              ))}
              <a href="mailto:hello@dosunmuvictor.com" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#25231f] px-5 py-3 font-semibold text-white">Let&apos;s talk <FiArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
        )}
      </nav>

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:grid-cols-[1.08fr_.92fr] lg:gap-8 lg:px-12 lg:pt-28">
        <div className="relative z-10 max-w-2xl py-8 sm:py-12">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#5b3d82]/15 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5b3d82] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#d26b48]" />
            Full-stack developer · Nigeria
          </div>
          <h1 className="hero-reveal max-w-[14ch] text-[3.25rem] font-semibold leading-[.98] tracking-[-.065em] sm:text-7xl lg:text-[5.2rem]" style={{ animationDelay: "120ms" }}>
            I build websites and web apps for <span className="text-[#5b3d82]">small businesses.</span>
          </h1>
          <p className="hero-reveal mt-7 max-w-xl text-base leading-7 text-[#6c6860] sm:mt-8 sm:text-lg sm:leading-8" style={{ animationDelay: "280ms" }}>
            Fast, mobile-first and delivered on a live link. Full-stack developer working with Next.js, React and Tailwind, based in Nigeria.
          </p>
          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3 sm:mt-10" style={{ animationDelay: "440ms" }}>
            <Link href="#projects" className="group inline-flex items-center gap-3 rounded-full bg-[#5b3d82] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#5b3d82]/15 transition hover:-translate-y-0.5 hover:bg-[#493067]">
              Explore my work <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
            <Link href="#contact" className="inline-flex items-center gap-2 rounded-full border border-[#25231f]/15 px-6 py-4 text-sm font-semibold text-[#25231f] transition hover:border-[#d26b48] hover:text-[#b45132]">
              Get in touch <FiArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-[#25231f]/10 pt-6 sm:mt-16">
            {[
              { value: "Studyhelp", label: "Live product" },
              { value: "24 hours", label: "Reply within" },
              { value: "Next.js · React · Tailwind", label: "Full-stack toolkit" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-lg font-semibold tracking-tight text-[#25231f]">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-[#888278]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-photo-float relative mx-auto w-full max-w-[34rem] lg:ml-auto lg:mr-0">
          <div className="absolute -right-3 top-8 h-[78%] w-[82%] rounded-[11rem_11rem_2rem_2rem] bg-[#d7c8e5] sm:-right-5 sm:top-10" />
          <div className="absolute -left-3 bottom-7 h-24 w-24 rounded-full border border-[#d26b48]/50 sm:-left-8 sm:bottom-12 sm:h-32 sm:w-32" />
          <div className="relative ml-4 aspect-[4/4.7] overflow-hidden rounded-[11rem_11rem_2rem_2rem] bg-[#d9c5df] shadow-2xl shadow-[#5b3d82]/15 sm:ml-8">
            <Image src="/victorimg.jpeg" alt="Dosunmu Victor smiling in a checkered shirt" fill priority sizes="(max-width: 1024px) 90vw, 42vw" className="object-cover object-[center_28%]" />
          </div>
          <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-full border border-white/70 bg-[#fffdf8] px-4 py-3 shadow-xl shadow-[#25231f]/10 sm:-right-5 sm:bottom-8 sm:px-5 sm:py-4">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
            <p className="text-sm font-semibold text-[#25231f]">Available for new projects</p>
          </div>
          <span className="absolute -right-1 top-4 hidden -rotate-6 rounded-full bg-[#d26b48] px-4 py-2 text-xs font-semibold uppercase tracking-[.12em] text-white shadow-lg sm:block">Based in Nigeria</span>
        </div>
      </div>
      <style jsx global>{`
        .hero-blob {
          opacity: 0.35;
          filter: blur(80px);
          animation: hero-drift 18s ease-in-out infinite alternate;
          will-change: transform;
        }

        .hero-blob-two {
          animation-delay: -9s;
          animation-duration: 20s;
        }

        .hero-reveal {
          opacity: 0;
          animation: hero-fade-in 650ms ease-out forwards;
        }

        .hero-photo-float {
          animation: hero-photo-float 9s ease-in-out infinite;
        }

        @keyframes hero-drift {
          from { transform: translate3d(0, 0, 0) scale(1); }
          to { transform: translate3d(40px, -30px, 0) scale(1.1); }
        }

        @keyframes hero-fade-in {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes hero-photo-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-blob, .hero-reveal, .hero-photo-float {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
