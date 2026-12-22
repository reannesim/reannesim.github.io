"use client"
import { assetPath } from "@/lib/site"
import Image from "next/image"
import { motion } from "motion/react"
import FadeDown from "@/components/animations/FadeDown"

interface ExperienceItem {
  id: number
  company: string
  logo: string
  logoBackground: string
  role: string
  date: string
  description: string[]
  skills: string[]
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    company: "AIA Singapore",
    logo: "/logos/aia.svg",
    logoBackground: "bg-white",
    role: "Wealth Management Intern",
    date: "May – Jul 2026",
    description: [
      "Analysed five client financial scenarios and built tailored wealth planning recommendations, mapping risk tolerance, time horizon and protection needs against product features",
      "Evaluated competing financial strategies in team case studies, comparing insurance and investment products on cost, liquidity and downside exposure",
      "Presented recommendations to experienced financial consultants, translating quantitative assumptions into plain-language trade-offs for non-technical audiences"
    ],
    skills: ["Financial Planning", "Risk Assessment", "Investment Analysis", "Communication"]
  }
]

export default function Experience() {
  return (
    <section id="experience" className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative border-t border-text-secondary/10">
      <FadeDown>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left">
          <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Career Path</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">Work Experience</h3>
        </div>
      </FadeDown>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative group/list flex flex-col">
        {experiences.map((exp, index) => {
          return (
            <motion.div key={exp.id} initial={{ opacity: 0, y: 40, filter: "blur(5px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: index * 0.1 }} className="group/item relative grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 p-6 md:p-8 -mx-6 md:-mx-8 rounded-2xl transition-all duration-500 hover:!opacity-100 hover:!blur-none group-hover/list:opacity-40 group-hover/list:blur-[2px] hover:bg-text-secondary/5 hover:shadow-lg border border-transparent hover:border-text-secondary/10">
              
              {/* Left Column: Date */}
              <div className="md:col-span-1 pt-1 md:pt-2">
                <span className="text-xs font-bold tracking-widest text-text-secondary uppercase">{exp.date}</span>
              </div>

              {/* Right Column: Details */}
              <div className="md:col-span-3 flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`flex h-20 w-28 shrink-0 items-center justify-center rounded-xl border border-text-secondary/10 p-3 ${exp.logoBackground}`}>
                    <Image src={assetPath(exp.logo)} alt={`${exp.company} logo`} width={112} height={80} className="h-full w-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight mb-1">{exp.role}</h4>
                    <h5 className="text-sm font-bold text-text-secondary tracking-wide uppercase">{exp.company}</h5>
                  </div>
                </div>

                <ul className="list-disc pl-5 space-y-3 text-base text-text-secondary font-medium leading-relaxed mb-6 marker:text-text-primary">
                  {exp.description.map((point) => (
                    <li key={point} className="pl-1">{point}.</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <span key={i} className="text-xs font-bold bg-background md:bg-thirdary text-text-primary px-3 py-1.5 rounded-lg border border-text-secondary/10 uppercase tracking-wider group-hover/item:bg-background transition-colors duration-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
