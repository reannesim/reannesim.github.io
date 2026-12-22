import { assetPath } from "@/lib/site"
import FadeDown from "@/components/animations/FadeDown"
import FadeUp from "@/components/animations/FadeUp"
export default function Contact() {
  return <section id="contacts" className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 border-t border-text-secondary/10">
    <FadeDown><h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">Get in touch</h2><h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter mb-8">Let’s build something useful.</h3></FadeDown>
    <FadeUp><p className="text-text-secondary text-lg max-w-2xl leading-relaxed mb-10">Have an internship opportunity, a project idea, or a question about my work? I’d love to hear from you.</p><a className="inline-block text-lg sm:text-2xl font-bold text-text-primary border-b-2 border-text-primary pb-2 break-all hover:opacity-70 transition-opacity" href="mailto:reannesim@gmail.com">reannesim@gmail.com ↗</a><div className="flex gap-6 mt-8 text-text-secondary font-semibold"><a href="https://github.com/reannesim" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/reannesimenru/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={assetPath("/Reanne_Resume.pdf")} target="_blank" rel="noopener noreferrer">Résumé ↗</a></div></FadeUp>
  </section>
}
