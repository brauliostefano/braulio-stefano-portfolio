const skillItem = [
  {
    imgSrc: "/images/skills/next.svg",
    label: "Next.js",
    desc: "App Architecture",
  },
  { imgSrc: "/images/skills/react.svg", label: "React", desc: "UI Library" },
  {
    imgSrc: "/images/skills/Typescript.svg",
    label: "TypeScript",
    desc: "Type Safety",
  },
  {
    imgSrc: "/images/skills/tailwindcss.svg",
    label: "TailwindCSS",
    desc: "Design System",
  },
  {
    imgSrc: "/images/skills/figma.svg",
    label: "Figma",
    desc: "UI/UX & Design Systems",
  },
  {
    imgSrc: "/images/skills/nodejs.svg",
    label: "Node.js",
    desc: "Backend Runtime",
  },
  {
    imgSrc: "/images/skills/sql.svg",
    label: "SQL",
    desc: "Relational Architecture",
  },
  {
    imgSrc: "/images/skills/mongodb.svg",
    label: "MongoDB",
    desc: "Scalable Database",
  },
  {
    imgSrc: "/images/skills/Ethereum.svg",
    label: "Solidity",
    desc: "EVM Architecture",
  },
  {
    imgSrc: "/images/skills/aws.svg",
    label: "AWS",
    desc: "Cloud Infrastructure",
  },
  {
    imgSrc: "/images/skills/cloudflare.svg",
    label: "Cloudflare",
    desc: "Edge & Security",
  },
  {
    imgSrc: "/images/skills/AIEcosystem.svg",
    label: "AI Ecosystem",
    desc: "LLM Integration",
  },
  {
    imgSrc: "/images/skills/adobe.svg",
    label: "Adobe CC",
    desc: "Multimedia Creation",
  },
  {
    imgSrc: "/images/skills/docker.svg",
    label: "Docker",
    desc: "Containerization",
  },
  {
    imgSrc: "/images/skills/learning.svg",
    label: "Always Learning",
    desc: "Currently: CS50, AWS Data Analytics",
  },
];

const StudioSkills = () => {
  return (
    <section
      id="studio-skills"
      className="relative w-full text-ink py-20 sm:py-24 px-6 sm:px-10"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className=" studio-headline-gradient font-display font-bold uppercase text-4xl sm:text-5xl tracking-tight leading-[0.95] reveal-up">
          Essential Tools I use
        </h2>

        <p className="text-ink/70 mt-4 mx-auto max-w-[46ch] text-sm sm:text-base leading-relaxed reveal-up">
          Discover the powerful tools and technologies I use to create
          exceptional, high-performing websites &amp; applications.
        </p>

        <ul className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3 reveal-up">
          {skillItem.map(({ imgSrc, label }) => {
            return (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full px-2 py-1.5 pr-4 sm:pr-5 sm:py-2 font-display font-semibold text-sm sm:text-base bg-transparent border border-brand text-ink"
              >
                <span className="grid place-items-center w-7 h-7 rounded-full bg-white">
                  <img
                    src={imgSrc}
                    alt=""
                    width={16}
                    height={16}
                    className="w-4 h-4 object-contain"
                  />
                </span>
                {label}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default StudioSkills;
