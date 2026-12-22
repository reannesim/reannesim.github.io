import { assetPath } from "@/lib/site"
import Image from "next/image"
import FadeDown from "@/components/animations/FadeDown"
import FadeUp from "@/components/animations/FadeUp"

type Achievement = {
  title: string
  organisation: string
  date?: string
  result?: string
  image: string
  certificate?: string
}

const hackathons: Achievement[] = [
  { title: "Raffles Symphonic Band", organisation: "Raffles Institution", result: "Section Leader · SYF Certificate of Distinction", image: "/logos/ri.svg" },
  { title: "Volunteer Caregiver", organisation: "KK Women’s and Children’s Hospital", image: "/logos/kkh.jpg" },
  { title: "Volunteer Writer", organisation: "Meet-the-People’s Session", result: "Appeal letters to ministries and statutory boards", image: "/certificates/writer.svg" },
]

const certifications: Achievement[] = [
  { title: "CMFAS M9", organisation: "Life Insurance and Investment-linked Policies I", date: "Jun 2026", result: "Passed", image: "/logos/sci.png" },
  { title: "CMFAS M9A", organisation: "Life Insurance and Investment-linked Policies II", date: "Jun 2026", result: "Passed", image: "/logos/sci.png" },
]

export default function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 border-t border-text-secondary/10 scroll-mt-28">
      <FadeDown>
        <div className="mb-14">
          <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Beyond the Classroom</h2>
          <h3 id="achievements-heading" className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-text-primary">Activities &amp; Certifications</h3>
        </div>
      </FadeDown>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10">
        {[
          { title: "Activities", entries: hackathons },
          { title: "Certifications", entries: certifications },
        ].map((group) => (
          <div key={group.title} className="min-w-0">
            <h4 className="text-2xl font-black tracking-tight text-text-primary mb-6">{group.title}</h4>
            <ul className="space-y-4">
              {group.entries.map((entry, index) => (
                <li key={entry.title}>
                  <FadeUp delay={index * 0.05}>
                    <article className="flex flex-col sm:flex-row gap-5 p-5 md:p-6 rounded-2xl border border-text-secondary/15 hover:bg-thirdary/30 transition-colors">
                      <div className="w-24 h-20 shrink-0 rounded-lg overflow-hidden bg-white border border-text-secondary/10 flex items-center justify-center">
                        <Image src={assetPath(entry.image)} alt={entry.certificate ? `${entry.title} certificate preview` : ""} width={96} height={80} className="w-full h-full object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        {entry.date && <p className="text-xs font-semibold uppercase tracking-widest text-text-secondary mb-2">{entry.date}</p>}
                        <h5 className="text-lg font-bold leading-snug text-text-primary">{entry.title}</h5>
                        <p className="text-sm text-text-secondary mt-2">{entry.organisation}</p>
                        {entry.result && <p className="text-sm font-semibold text-text-primary mt-3">{entry.result}</p>}
                        {entry.certificate && (
                          <a href={assetPath(entry.certificate)} target="_blank" rel="noopener noreferrer" aria-label={`View ${entry.title} certificate (opens in a new tab)`} className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-text-primary underline underline-offset-4 decoration-text-secondary/40 hover:decoration-text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm">
                            View certificate <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    </article>
                  </FadeUp>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
