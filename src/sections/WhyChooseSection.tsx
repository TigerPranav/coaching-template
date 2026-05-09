import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Stagger } from "../components/animations/Stagger";
import { whyChooseFeatures } from "../data/content";

export function WhyChooseSection() {
  return (
    <section id="why" className="py-20">
      <Container>
        <SectionHeading
          centered
          badge="Why Choose Us"
          title="What Makes Us Different"
          subtitle="We go beyond textbooks — our holistic approach helps students excel academically and personally."
        />

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseFeatures.map((f) => (
            <motion.article
              key={f.id}
              variants={fadeUp}
              className="group rounded-2xl border border-slate-200 bg-white px-6 py-7 text-center shadow-sm transition will-change-transform hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto grid h-14 w-14 place-content-center rounded-2xl bg-blue-50 text-2xl transition group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:bg-blue-600">
                <span className="transition group-hover:brightness-200">{f.icon}</span>
              </div>
              <h3 className="mt-4 text-sm font-extrabold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{f.description}</p>
            </motion.article>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

