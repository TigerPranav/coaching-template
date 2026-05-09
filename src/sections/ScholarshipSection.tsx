import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Stagger } from "../components/animations/Stagger";
import { scholarshipCards } from "../data/content";
import { MagneticButton } from "../components/ui/MagneticButton";

export function ScholarshipSection() {
  return (
    <section id="scholarship" className="py-20">
      <Container>
        <SectionHeading
          centered
          badge="Scholarship & Tests"
          title="Scholarships & Test Series"
          subtitle="Earn scholarship and practice with our competitive test series to stay exam-ready."
        />

        <Stagger className="mt-12 grid gap-6 lg:grid-cols-3">
          {scholarshipCards.map((card) => (
            <motion.article
              key={card.id}
              variants={fadeUp}
              className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${card.gradient} p-8 text-white shadow-lg`}
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
              <span className="inline-flex rounded-full bg-white/20 px-4 py-1 text-xs font-extrabold uppercase tracking-[0.08em]">
                {card.tag}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/85">{card.description}</p>
              <MagneticButton
                as="a"
                href="#enquiry"
                className="mt-5 inline-flex rounded-full border border-white/40 bg-white/15 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/25"
              >
                {card.cta}
              </MagneticButton>
            </motion.article>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

