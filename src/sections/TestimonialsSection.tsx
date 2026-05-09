import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";
import { testimonials } from "../data/content";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20">
      <Container>
        <SectionHeading
          centered
          badge="Testimonials"
          title="What Students & Parents Say"
          subtitle="Real stories from students and parents who transformed outcomes with us."
        />
        <div className="mt-12">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            loop
            spaceBetween={18}
            slidesPerView={1}
            breakpoints={{ 1024: { slidesPerView: 2 } }}
            pagination={{ clickable: true }}
            className="pb-10"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <article className="h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                  <p className="text-base leading-8 text-slate-600">“{testimonial.message}”</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="grid h-12 w-12 place-content-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 font-bold text-white">
                      {testimonial.initials}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{testimonial.name}</p>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
}
