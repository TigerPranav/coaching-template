import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { facultyMembers } from "../data/content";

export function FacultySection() {
  return (
    <section id="faculty" className="bg-slate-50 py-20">
      <Container>
        <div className="text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">
            Our Faculty
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
            Meet Our{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Expert Mentors</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slate-500 md:text-lg">
            Learn from the best — our faculty brings decades of teaching experience and real exam expertise.
          </p>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {facultyMembers.map((faculty) => (
            <motion.article
              key={faculty.id}
              variants={fadeUp}
              className="group overflow-hidden rounded-[20px] border-[1.5px] border-slate-200 bg-white text-center shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-blue-600 hover:shadow-[0_12px_48px_rgba(37,99,235,0.16)]"
            >
              <div className="relative h-[190px] overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 transition-transform duration-300 group-hover:scale-[1.03]">
                <div className="grid h-full place-content-center text-7xl">{faculty.avatar}</div>
              </div>
              <div className="p-5">
                <h3 className="text-[17px] font-extrabold text-slate-900">{faculty.name}</h3>
                <p className="mt-1 text-[13px] font-semibold text-blue-600">{faculty.subject}</p>
                <p className="mt-1.5 text-xs text-slate-500">{faculty.experience}</p>
                <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                  {faculty.badges.map((badge) => (
                    <span key={badge} className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-semibold text-blue-700">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
