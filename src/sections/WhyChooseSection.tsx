import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { Stagger } from "../components/animations/Stagger";
import { whyChooseFeatures } from "../data/content";

export function WhyChooseSection() {
  return (
    <section id="why" className="py-20">
      <Container>
        <div className="text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">
            Why Choose Us
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
            What Makes Us{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Different</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slate-500 md:text-lg">
            We go beyond textbooks — our holistic approach ensures students excel academically and personally.
          </p>
        </div>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseFeatures.map((f) => (
            <motion.article
              key={f.id}
              variants={fadeUp}
              className="group rounded-[14px] border-[1.5px] border-slate-200 bg-white px-6 py-7 text-center shadow-sm transition-[transform,box-shadow,border-color] duration-300 will-change-transform hover:-translate-y-1 hover:border-blue-600 hover:shadow-[0_4px_24px_rgba(37,99,235,0.10)]"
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

