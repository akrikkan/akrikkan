 "use client";

import { motion, useReducedMotion } from "framer-motion";

type Tech = { name: string; icon: string; href?: string };

const groups: { title: string; duration: number; items: Tech[] }[] = [
  {
    title: "Frontend Development",
    duration: 30,
    items: [
      { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "CSS3", icon: "https://cdn.simpleicons.org/css3/1572B6" },
      { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
      { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6" },
      { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/FFFFFF" },
      { name: "Vue.js", icon: "https://cdn.simpleicons.org/vuedotjs/4FC08D" },
      { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
      { name: "Bootstrap", icon: "https://cdn.simpleicons.org/bootstrap/7952B3" },
      { name: "Vuetify", icon: "https://cdn.simpleicons.org/vuetify/1867C0" },
    ],
  },
  {
    title: "Backend Development",
    duration: 34,
    items: [
      { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/5FA04E" },
      { name: "Express", icon: "https://cdn.simpleicons.org/express/FFFFFF" },
      { name: "PHP", icon: "https://cdn.simpleicons.org/php/777BB4" },
      { name: "Laravel", icon: "https://cdn.simpleicons.org/laravel/FF2D20" },
      { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi/009688" },
    ],
  },
  {
    title: "Databases and ORM",
    duration: 29,
    items: [
      { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248" },
      { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
      { name: "Prisma", icon: "https://cdn.simpleicons.org/prisma/FFFFFF" },
    ],
  },
  {
    title: "Development Tools",
    duration: 32,
    items: [
      { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
      { name: "GitHub", icon: "https://cdn.simpleicons.org/github/FFFFFF" },
      { name: "Postman", icon: "https://cdn.simpleicons.org/postman/FF6C37" },
      { name: "Figma", icon: "https://cdn.simpleicons.org/figma/F24E1E" },
      // Google Stitch is linked using a Google mark; this is not claimed as its official product logo.
      { name: "Google Stitch", icon: "https://cdn.simpleicons.org/google/4285F4", href: "https://stitch.withgoogle.com/" },
      { name: "VS Code", icon: "https://cdn.simpleicons.org/visualstudiocode/007ACC" },
    ],
  },
];

function TechCard({ tech }: { tech: Tech }) {
  const card = (
    <div className="flex h-24 w-28 shrink-0 flex-col items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 shadow-lg">
      <img src={tech.icon} alt="" className="h-9 w-9 object-contain" loading="lazy" />
      <span className="text-center text-xs font-medium text-slate-200">{tech.name}</span>
    </div>
  );

  return tech.href ? (
    <a href={tech.href} target="_blank" rel="noreferrer" aria-label={tech.name}>{card}</a>
  ) : (
    <div role="group" aria-label={tech.name}>{card}</div>
  );
}

export default function TechnologyMarquee() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="space-y-8 overflow-hidden bg-[#0D1117] py-10 text-white" aria-label="Technology ecosystem">
      {groups.map((group) => (
        <div key={group.title} className="space-y-3">
          <h3 className="px-1 text-lg font-semibold tracking-wide">{group.title}</h3>
          <div className="relative overflow-hidden">
            <motion.div
              className="flex w-max gap-4"
              animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
              transition={reduceMotion ? undefined : {
                duration: group.duration,
                ease: "linear",
                repeat: Infinity,
              }}
            >
              {[...group.items, ...group.items].map((tech, index) => (
                <TechCard key={`${group.title}-${tech.name}-${index}`} tech={tech} />
              ))}
            </motion.div>
          </div>
        </div>
      ))}
    </section>
  );
}
