import Image from "next/image";
import { FiExternalLink } from "react-icons/fi";

type StackGroup = {
  label: string;
  technologies: string;
};

type FeaturedProject = {
  name: string;
  category: string;
  image: string;
  imageAlt: string;
  liveUrl: string;
  role: string;
  description: string;
  metric?: { value: string; label: string };
  stackGroups: StackGroup[];
};

const featuredProjects: FeaturedProject[] = [
  {
    name: "StudyHelp",
    category: "Learning platform",
    image: "/studyhelp-preview.png",
    imageAlt: "StudyHelp dashboard showing a student's study topic and progress",
    liveUrl: "https://studhelp.site",
    role: "Founder · Full-stack developer",
    description:
      "StudyHelp turns course PDFs into clear study maps, active-recall questions, and flashcards, helping students focus on what to learn next. I founded the product and build its full-stack experience.",
    metric: { value: "300+", label: "users" },
    stackGroups: [
      {
        label: "Frontend",
        technologies: "Next.js 16 · React 18 · TypeScript · Tailwind CSS",
      },
      {
        label: "Backend & data",
        technologies: "Node.js · Express 5 · MongoDB / Mongoose · Supabase · Firebase",
      },
      {
        label: "State & integrations",
        technologies:
          "Zustand · TanStack Query · OpenAI · Hugging Face · Cloudinary · Resend · Twilio · Flutterwave",
      },
    ],
  },
  {
    name: "Bola Shop",
    category: "E-commerce · ADEBOLA Lifestyle Store",
    image: "/bolashop-preview.webp",
    imageAlt: "Bola Shop storefront showcasing ADEBOLA Lifestyle Store",
    liveUrl: "https://www.bolashop.com.ng",
    role: "Full-stack developer",
    description:
      "A Nigerian lifestyle store bringing fashion, beauty, bridal decor, home essentials, kids' products, and electronics together in one shopping experience. Flutterwave handles checkout payments.",
    stackGroups: [
      {
        label: "Frontend",
        technologies: "Next.js 16 · React 19 · TypeScript · Tailwind CSS 4",
      },
      {
        label: "Backend & data",
        technologies: "Supabase · supabase-js · @supabase/ssr · Zustand 5",
      },
      {
        label: "Payments",
        technologies: "Flutterwave",
      },
    ],
  },
  {
    name: "ScoreUpRiseUp",
    category: "Funnel website · PowerScore™",
    image: "/scoreupriseup-preview.webp",
    imageAlt: "ScoreUpRiseUp PowerScore business positioning funnel landing page",
    liveUrl: "https://apply.scoreupriseup.com/",
    role: "Frontend developer",
    description:
      "A conversion-focused frontend for the PowerScore™ business-readiness experience. The funnel presents the framework and guides visitors toward calculating their score or booking a consultation.",
    stackGroups: [
      {
        label: "Frontend",
        technologies: "Next.js 16 App Router · TypeScript · React 19 · Tailwind CSS 4",
      },
    ],
  },
  {
    name: "Heightt",
    category: "Campus payments",
    image: "/heightt-preview.webp",
    imageAlt: "Heightt student wallet dashboard with upcoming payments and verified receipts",
    liveUrl: "https://www.heightt.app/",
    role: "Frontend developer",
    description:
      "A campus payment experience that helps students pay dues, track payments, and access verified receipts from one place.",
    stackGroups: [
      {
        label: "Frontend",
        technologies: "Next.js 16 · TypeScript · React 19 · Tailwind CSS 4",
      },
    ],
  },
  {
    name: "S.O.U.L. 2024 LLC",
    category: "Service business · Virtual assistant",
    image: "/soul-preview.webp",
    imageAlt: "S.O.U.L. 2024 LLC virtual assistant services homepage",
    liveUrl: "https://s-o-u-l-2024-llc.vercel.app/",
    role: "Frontend developer",
    description:
      "A warm, editorial website for a virtual assistant business, presenting its services and guiding small-business owners toward a free consultation.",
    stackGroups: [
      {
        label: "Frontend",
        technologies: "Next.js · React · TypeScript · Tailwind CSS",
      },
    ],
  },
  {
    name: "SwiftLink Pro",
    category: "Social commerce · Storefront builder",
    image: "/swiftlink-preview.webp",
    imageAlt: "SwiftLink social storefront with messaging channels and product listings",
    liveUrl: "https://swiftlinkpro.vercel.app/",
    role: "Full-stack developer",
    description:
      "A social storefront builder that lets sellers share a product catalog across Instagram, TikTok, WhatsApp, and Facebook, with customer orders sent directly through messaging.",
    stackGroups: [
      {
        label: "Frontend",
        technologies: "Next.js · React · TypeScript · Tailwind CSS",
      },
      {
        label: "Backend & data",
        technologies: "Firebase",
      },
      {
        label: "Payments",
        technologies: "Paystack",
      },
    ],
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative overflow-hidden bg-[#eee8dc] px-5 py-20 text-[#25231f] sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-16 h-96 w-96 rounded-full bg-[#e0d3ec]/70 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#e8d3c8]/60 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#5b3d82]/15 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[.16em] text-[#5b3d82] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#d26b48]" />
              Selected work
            </div>
            <h2 className="text-4xl font-semibold leading-[1.04] tracking-[-.055em] sm:text-5xl lg:text-6xl">
              Featured <span className="text-[#5b3d82]">projects.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#6c6860] sm:text-lg sm:leading-8">
              Products and full-stack experiences, thoughtfully built from first idea to live launch.
            </p>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#9a6f54]">{String(featuredProjects.length).padStart(2, "0")} · Selected projects</p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {featuredProjects.map((project, index) => (
            <article key={project.name} className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#25231f]/10 bg-[#fffdf8] shadow-lg shadow-[#5b3d82]/[0.05] transition-shadow hover:shadow-xl hover:shadow-[#5b3d82]/[0.09]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e7dfcf]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover object-center"
                />
                <div className="absolute left-3 top-3 rounded-full border border-white/20 bg-[#151126]/80 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm sm:left-4 sm:top-4">
                  {project.category}
                </div>
                <span className="absolute right-3 top-3 rounded-full bg-[#fffdf8]/90 px-3 py-1.5 text-[11px] font-semibold text-[#5b3d82] sm:right-4 sm:top-4">
                  {String(index + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-2xl font-semibold tracking-[-.045em]">{project.name}</h3>
                  {project.metric && (
                    <span className="rounded-full bg-[#f5f1e8] px-3 py-1.5 text-xs font-semibold text-[#5b3d82]">
                      {project.metric.value} {project.metric.label}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs font-semibold text-[#9a6f54]">{project.role}</p>
                <p className="mt-3 text-sm leading-6 text-[#6c6860]">{project.description}</p>

                <div className="mt-5 space-y-2.5 border-t border-[#25231f]/10 pt-4">
                  {project.stackGroups.map((group) => (
                    <p key={group.label} className="text-xs leading-5 text-[#777168]">
                      <span className="font-semibold text-[#5b3d82]">{group.label}: </span>
                      {group.technologies}
                    </p>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#5b3d82] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#493067]"
                  >
                    Visit live project <FiExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
