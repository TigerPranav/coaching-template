import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Stagger } from "../components/animations/Stagger";
import { galleryItems } from "../data/content";

export function GallerySection() {
  return (
    <section id="gallery" className="bg-slate-50 py-20">
      <Container>
        <SectionHeading
          centered
          badge="Gallery"
          title="Life at Bright Future"
          subtitle="A glimpse of our campus, classrooms, toppers and memorable moments."
        />

        <div className="mt-12">
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryItems.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                variants={fadeUp}
                className={[
                  "group relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br p-5 text-left shadow-sm transition will-change-transform hover:scale-[1.02] hover:shadow-xl",
                  item.gradient,
                  item.featured ? "sm:col-span-2 sm:row-span-2" : "",
                ].join(" ")}
              >
                <div className={item.featured ? "text-6xl" : "text-4xl"}>{item.emoji}</div>
                <div className="mt-3 inline-flex rounded-lg bg-white/90 px-3 py-1 text-xs font-extrabold text-slate-900">
                  {item.label}
                </div>
                <div className="pointer-events-none absolute inset-0 grid place-content-center bg-blue-600/75 text-sm font-bold text-white opacity-0 transition group-hover:opacity-100">
                  View Photo
                </div>
              </motion.button>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}

