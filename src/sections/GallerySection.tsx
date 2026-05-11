import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";
import { Container } from "../components/ui/Container";
import { Stagger } from "../components/animations/Stagger";
import { galleryItems } from "../data/content";

export function GallerySection() {
  return (
    <section id="gallery" className="bg-slate-50 py-20">
      <Container>
        <div className="text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">
            Gallery
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
            Life at{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Bright Future</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slate-500 md:text-lg">
            A glimpse of our campus, classrooms, toppers, and memorable moments.
          </p>
        </div>

        <div className="mt-12">
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryItems.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                variants={fadeUp}
                className={[
                  "group relative min-h-[160px] overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br p-5 text-left shadow-sm transition-[transform,box-shadow] duration-300 will-change-transform hover:scale-[1.03] hover:shadow-[0_12px_48px_rgba(37,99,235,0.16)]",
                  item.gradient,
                  item.featured ? "sm:col-span-2 sm:row-span-2 sm:min-h-[240px]" : "",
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

