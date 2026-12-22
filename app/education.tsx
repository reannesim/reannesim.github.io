import { assetPath } from "@/lib/site"
import Image from "next/image"
import FadeDown from "@/components/animations/FadeDown"
import FadeUp from "@/components/animations/FadeUp"
const education = [
  {school: "National University of Singapore", degree: "Bachelor of Science (Hons) in Statistics & Quantitative Finance", dates: "2025 – Expected 2029", detail: "Relevant coursework", highlights: ["Advanced calculus, statistical computing, probability and linear algebra", "Quantitative finance · Programming methodology (Python)"], logo: "/logos/nus-crest.png"},
  {school: "Raffles Institution", degree: "Singapore-Cambridge GCE A-Level", dates: "2023 – 2024", detail: "H2 Mathematics, Chemistry, Biology and Economics", highlights: ["H1 General Paper"], logo: "/logos/ri.svg"},
]
export default function Education() {
  return <section id="education" className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 border-t border-text-secondary/10">
    <FadeDown><div className="mb-14"><h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Foundations</h2><h3 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-text-primary">Education</h3></div></FadeDown>
    <div className="space-y-6">{education.map((item) => <FadeUp key={item.school}><article className="flex flex-col sm:flex-row gap-6 p-6 md:p-8 rounded-2xl border border-text-secondary/15 hover:bg-thirdary/30 transition-colors"><div className="w-28 h-20 shrink-0 rounded-xl bg-white border border-text-secondary/10 flex items-center justify-center p-3"><Image src={assetPath(item.logo)} alt={`${item.school} logo`} width={112} height={80} className="w-full h-full object-contain" /></div><div className="flex-1"><p className="text-xs uppercase tracking-widest text-text-secondary mb-3">{item.dates}</p><h4 className="text-xl md:text-2xl font-bold text-text-primary">{item.school}</h4><p className="text-text-secondary mt-2">{item.degree}</p><p className="font-semibold text-text-primary mt-4">{item.detail}</p><ul className="mt-3 space-y-2 text-sm text-text-secondary">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div></article></FadeUp>)}</div>
  </section>
}
