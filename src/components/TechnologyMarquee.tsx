import { motion, useReducedMotion } from "framer-motion";

type Technology = {
  name: string;
  icon: string;
  url?: string;
};

const rows: { title: string; duration: number; items: Technology[] }[] = [
  {
    title: "Frontend Development",
    duration: 34,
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
    ],
  },
  {
    title: "Backend Development",
    duration: 38,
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
    duration: 32,
    items: [
      { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248" },
      { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
      { name: "Prisma", icon: "https://cdn.simpleicons.org/prisma/FFFFFF" },
    ],
  },
  {
    title: "Development Tools",
    duration: 40,
    items: [
      { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
      { name: "GitHub", icon: "https://cdn.simpleicons.org/github/FFFFFF" },
      { name: "Postman", icon: "https://cdn.simpleicons.org/postman/FF6C37" },
      { name: "Figma", icon: "https://cdn.simpleicons.org/figma/F24E1E" },
      // Stitch is represented by a Google-branded link badge because a verified
      // official standalone Stitch icon is not assumed to exist in Simple Icons.
      { name: "Google Stitch", icon: "https://cdn.simpleicons.org/google/4285F4", url: "https://stitch.withgoogle.com/" },
      { name: "VS Code", icon: "https://cdn.simpleicons.org/visualstudiocode/007ACC" },
    ],
  },
];

function TechnologyCard({ item }: { item: Technology }) {
  const content = (
    <div className="flex h-20 min-w-24 flex-col items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 shadow-sm">
      <img className="h-8 w-8 object-contain" src={item.icon} alt="" loading="lazy" />
      <span className="whitespace-nowrap text-xs font-medium text-slate-200">{item.name}</span>
    </div>
  );

  return item.url ? (
    <a href={item.url} target="_blank" rel="noreferrer" aria-label={item.name}>
      {content}
    </a>
  ) : (
    <div role="img" aria-label={item.name}>{content}</div>
  );
}

export default function TechnologyMarquee() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="space-y-8 bg-[#0D1117] py-10 text-[#F0F6FC]" aria-label="Technology ecosystem">
      {rows.map((row) => {
        // Duplicate the sequence to create a seamless half-width loop.
        const loopItems = [...row.items, ...row.items];

        return (
          <div key={row.title} className="space-y-3">
            <h3 className="text-lg font-semibold">{row.title}</h3>
            <div className="overflow-hidden">
              <motion.div
                className="flex w-max gap-4"
                animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: row.duration, ease: "linear", repeat: Infinity }
                }
              >
                {loopItems.map((item, index) => (
                  <TechnologyCard key={`${row.title}-${item.name}-${index}`} item={item} />
                ))}
              </motion.div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
