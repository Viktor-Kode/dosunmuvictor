import Image from "next/image";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaFigma,
  FaFire,
} from "react-icons/fa";
import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiVercel,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPython,
  SiDjango,
  SiPrisma,
  SiSupabase,
  SiMysql,
} from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";

const techStack = [
  { icon: <FaHtml5 />, name: "HTML5", color: "text-orange-600" },
  { icon: <FaCss3Alt />, name: "CSS3", color: "text-blue-600" },
  { icon: <FaJs />, name: "JavaScript", color: "text-yellow-500" },
  { icon: <SiTypescript />, name: "TypeScript", color: "text-blue-600" },
  { icon: <FaReact />, name: "React", color: "text-cyan-600" },
  { icon: <SiNextdotjs />, name: "Next.js", color: "text-[#25231f]" },
  { icon: <SiTailwindcss />, name: "Tailwind", color: "text-teal-600" },
  { icon: <SiFramer />, name: "Framer", color: "text-pink-600" },
  { icon: <SiNodedotjs />, name: "Node.js", color: "text-green-700" },
  { icon: <SiExpress />, name: "Express", color: "text-[#5f5a52]" },
  { icon: <SiMongodb />, name: "MongoDB", color: "text-emerald-700" },
  { icon: <FaGitAlt />, name: "Git", color: "text-orange-700" },
  { icon: <FaFigma />, name: "Figma", color: "text-purple-700" },
  { icon: <FaFire />, name: "Firebase", color: "text-orange-500" },
  { icon: <SiVercel />, name: "Vercel", color: "text-[#25231f]" },
  { icon: <SiPython />, name: "Python", color: "text-blue-700" },
  { icon: <SiDjango />, name: "Django", color: "text-green-800" },
  { icon: <SiPrisma />, name: "Prisma", color: "text-[#394c5a]" },
  { icon: <SiSupabase />, name: "Supabase", color: "text-emerald-600" },
  { icon: <SiMysql />, name: "MySQL", color: "text-sky-800" },
];

const focusAreas = [
  {
    number: "01",
    title: "Thoughtful interfaces",
    description: "Responsive, accessible frontends built around the people using them.",
  },
  {
    number: "02",
    title: "Reliable foundations",
    description: "APIs, data, and backend features that make the whole product work.",
  },
  {
    number: "03",
    title: "Ready to go live",
    description: "A polished finish, tested across screen sizes, with a live link to share.",
  },
];

function SkillRow({ items, direction }: { items: typeof techStack; direction: "left" | "right" }) {
  const renderItems = (copy = false) => (
    <ul className="skills-marquee-group" aria-hidden={copy || undefined}>
      {items.map((tech) => (
        <li key={`${copy ? "copy-" : ""}${tech.name}`} className="skills-marquee-item">
          <span aria-hidden="true" className={`skills-marquee-icon ${tech.color}`}>{tech.icon}</span>
          <span className="skills-marquee-name">{tech.name}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="skills-marquee" aria-label={`${direction === "left" ? "First" : "Second"} row of technologies`}>
      <div className={`skills-marquee-track skills-marquee-${direction}`}>
        {renderItems()}
        <div className="skills-marquee-copy" aria-hidden="true">{renderItems(true)}</div>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const firstRow = techStack.slice(0, 10);
  const secondRow = techStack.slice(10);

  return (
    <section id="about" className="relative overflow-hidden bg-[#f5f1e8] px-5 py-20 text-[#25231f] sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-24 h-80 w-80 rounded-full bg-[#e7dfcf]/70 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#e6dced]/60 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="mx-auto mb-14 max-w-3xl text-center sm:mb-20">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#5b3d82]/15 bg-white/65 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5b3d82] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#d26b48]" />
            About me
          </div>
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-.055em] sm:text-5xl lg:text-6xl">
            Full-stack, from idea <span className="text-[#5b3d82]">to launch.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#6c6860] sm:text-lg sm:leading-8">
            I design and build useful web experiences, from the interface people see to the systems that power it.
          </p>
        </header>

        <div className="grid items-center gap-12 lg:grid-cols-[1fr_.82fr] lg:gap-20">
          <div className="space-y-9">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-[#9a6f54]">A little about how I work</p>
              <h3 className="max-w-xl text-2xl font-semibold leading-snug tracking-[-.03em] sm:text-3xl">
                One developer for the complete product journey.
              </h3>
              <p className="mt-4 max-w-xl leading-7 text-[#6c6860]">
                I&apos;m Dosunmu Victor, a full-stack developer based in Nigeria. I bring clear design and solid engineering together to make websites and web apps that work smoothly on mobile and desktop.
              </p>
            </div>

            <div className="space-y-5">
              {focusAreas.map((item) => (
                <div key={item.number} className="flex gap-4 border-t border-[#25231f]/10 pt-5">
                  <span className="pt-0.5 text-xs font-semibold tracking-wide text-[#9a6f54]">{item.number}</span>
                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-[#777168]">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 border-t border-[#25231f]/10 pt-6">
              <div className="rounded-2xl border border-[#25231f]/10 bg-white/65 px-5 py-4">
                <p className="font-semibold text-[#5b3d82]">Studyhelp</p>
                <p className="mt-1 text-xs text-[#777168]">Live product</p>
              </div>
              <div className="rounded-2xl border border-[#25231f]/10 bg-white/65 px-5 py-4">
                <p className="font-semibold text-[#25231f]">Next.js · React · Tailwind</p>
                <p className="mt-1 text-xs text-[#777168]">My core stack</p>
              </div>
            </div>

            <a
              href="https://drive.google.com/file/d/1UGutRaop1QsSejHBbkGF_l4ykm7LlkAO/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-[#5b3d82] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#5b3d82]/15 transition hover:-translate-y-0.5 hover:bg-[#493067]"
            >
              View my CV
              <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-[27rem] lg:ml-auto">
            <div aria-hidden="true" className="absolute -right-3 top-7 h-[86%] w-[84%] rounded-[10rem_10rem_2rem_2rem] bg-[#d7c8e5] sm:-right-5 sm:top-9" />
            <div className="absolute -left-3 bottom-7 h-20 w-20 rounded-full border border-[#d26b48]/60 sm:-left-7 sm:bottom-10 sm:h-28 sm:w-28" />
            <div className="relative ml-4 aspect-[4/5] overflow-hidden rounded-[10rem_10rem_2rem_2rem] bg-[#25231f] shadow-2xl shadow-[#5b3d82]/15 sm:ml-8">
              <Image
                src="/about_img.jpeg"
                alt="Dosunmu Victor seated for a portrait"
                fill
                sizes="(max-width: 1024px) 85vw, 35vw"
                className="object-cover object-center"
              />
            </div>
            <div className="absolute -bottom-4 right-0 rounded-full border border-white/80 bg-[#fffdf8] px-4 py-3 text-sm font-semibold text-[#25231f] shadow-lg shadow-[#25231f]/10 sm:-right-5 sm:bottom-7">
              Based in Nigeria
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-[#25231f]/10 pt-10 sm:mt-24 sm:pt-12">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#9a6f54]">The tools behind the work</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-.03em] sm:text-3xl">Technologies I work with</h3>
            </div>
            <p className="text-sm text-[#777168]">Frontend · backend · data</p>
          </div>
          <div className="space-y-3">
            <SkillRow items={firstRow} direction="left" />
            <SkillRow items={secondRow} direction="right" />
          </div>
        </div>
      </div>

    </section>
  );
}
