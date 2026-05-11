import { useRef } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Container } from "../components/ui/Container";
import { testimonials } from "../data/content";

import "swiper/css";
import "swiper/css/pagination";

export function TestimonialsSection() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section id="testimonials" className="py-20">
      <Container>
        <div className="text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
            What Students &{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Parents Say</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slate-500 md:text-lg">
            Real stories from real students who transformed their futures with us.
          </p>
        </div>

        <div className="relative mt-12">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{ 1024: { slidesPerView: 2 } }}
            pagination={{ clickable: true }}
            onSwiper={(instance) => {
              swiperRef.current = instance;
            }}
            className="testimonials-swiper !pb-12"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <article className="relative h-full min-h-[220px] overflow-hidden rounded-[20px] border-[1.5px] border-slate-200 bg-white p-7 shadow-sm">
                  <span
                    className="pointer-events-none absolute right-5 top-4 font-quote text-[80px] leading-none font-semibold text-blue-50"
                    aria-hidden
                  >
                    &quot;
                  </span>
                  <div className="relative z-[1] mb-3.5 flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="text-base text-amber-500">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="relative z-[1] text-sm italic leading-[1.75] text-slate-500">{testimonial.message}</p>
                  <div className="relative z-[1] mt-[18px] flex items-center gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-content-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-sm font-extrabold text-white">
                      {testimonial.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{testimonial.name}</p>
                      <p className="text-xs text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => swiperRef.current?.slidePrev()}
              className="btn-motion-lift grid h-[46px] w-[46px] place-content-center rounded-full border-[1.5px] border-slate-200 bg-white text-lg text-slate-800 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => swiperRef.current?.slideNext()}
              className="btn-motion-lift grid h-[46px] w-[46px] place-content-center rounded-full border-[1.5px] border-slate-200 bg-white text-lg text-slate-800 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              →
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
