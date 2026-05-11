import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { Stagger } from "../components/animations/Stagger";
import { scholarshipCards } from "../data/content";

export function ScholarshipSection() {
  return (
    <section id="scholarship" className="py-20">
      <Container>
        <div className="text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">
            Scholarship & Tests
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
            Scholarships &{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Test Series</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slate-500 md:text-lg">
            Earn scholarship and practice with our competitive test series to stay exam-ready.
          </p>
        </div>

        <Stagger className="mt-12 grid gap-6 lg:grid-cols-3">
          {scholarshipCards.map((card) => (
            <motion.article
              key={card.id}
              variants={fadeUp}
              className={`relative overflow-hidden rounded-[20px] bg-gradient-to-br ${card.gradient} p-8 text-white shadow-lg`}
            >
              <div className="absolute -right-8 -top-8 h-[150px] w-[150px] rounded-full bg-white/[0.08]" aria-hidden />
              <span className="relative inline-block rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em]">
                {card.tag}
              </span>
              <h3 className="relative mt-3.5 text-[22px] font-extrabold">{card.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-white/85">{card.description}</p>
              <a
                href="#enquiry"
                className="relative mt-5 inline-block rounded-full border-[1.5px] border-white/40 bg-white/20 px-6 py-2.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-white/35"
              >
                {card.cta}
              </a>
            </motion.article>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
