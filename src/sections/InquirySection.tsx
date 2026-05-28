import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
// import { FiPhoneCall } from "react-icons/fi";
// import { siteConfig } from "../config/siteConfig";
import { Container } from "../components/ui/Container";

const demoVideos = [
  { label: "NEET – Cell Biology" },
  { label: "JEE – Integration" },
  { label: "MPSC – History" },
  { label: "Reasoning – Tips" },
];

const inputClass =
  "w-full rounded-[10px] border-[1.5px] border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:shadow-[0_0_0_3px_rgba(37,99,235,0.12)]";

export function InquirySection() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="demo" className="bg-slate-50 py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">
              Demo Classes
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              Watch Our{" "}
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Demo Lectures</span>
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-500 md:text-lg">
              Get a feel for our teaching style before you enroll. Experience how we make complex topics simple.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {demoVideos.map((v) => (
                <div
                  key={v.label}
                  className="relative flex h-40 cursor-pointer items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900 to-indigo-900 transition-transform duration-300 hover:scale-[1.03]"
                >
                  <span className="grid h-[52px] w-[52px] place-content-center rounded-full border-2 border-white/30 bg-white/20 text-[32px] text-white backdrop-blur-sm">
                    ▶
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-md bg-black/40 px-2.5 py-1 text-xs font-semibold text-white">
                    {v.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-5 text-white">
              <div>
                <div className="text-base font-extrabold">🔥 Limited Seats — Only 8 Left!</div>
                <div className="mt-1 text-[13px] text-white/85">Next batch starts June 15 | Hurry up!</div>
              </div>
              <a
                href="#enquiry"
                className="btn-motion-lift shrink-0 rounded-full border-[1.5px] border-white/40 bg-white/20 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/30"
              >
                Book Seat →
              </a>
            </div>
          </motion.div>

          <motion.form
            id="enquiry"
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[20px] border-[1.5px] border-slate-200 bg-white p-8 shadow-sm"
          >
            <h3 className="text-[22px] font-extrabold text-slate-900">📋 Book Free Demo Class</h3>
            <p className="mt-1.5 text-sm text-slate-500">Fill in your details and we&apos;ll call you within 2 hours</p>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-slate-900">Student Name *</label>
                <input required type="text" placeholder="Enter full name" className={inputClass} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-slate-900">Parent Name</label>
                <input type="text" placeholder="Parent's name" className={inputClass} />
              </div>
            </div>

            <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-slate-900">Mobile Number *</label>
                <input required type="tel" placeholder="+91 98765 43210" className={inputClass} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-slate-900">Class / Standard *</label>
                <select required className={inputClass}>
                  <option value="">Select Class</option>
                  <option>8th</option>
                  <option>9th</option>
                  <option>10th</option>
                  <option>11th</option>
                  <option>12th</option>
                  <option>Graduate</option>
                </select>
              </div>
            </div>

            <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-slate-900">Course Interest *</label>
                <select required className={inputClass}>
                  <option value="">Select Course</option>
                  <option>NEET</option>
                  <option>JEE</option>
                  <option>MPSC</option>
                  <option>UPSC</option>
                  <option>SSC/Banking</option>
                  <option>8th–12th</option>
                  <option>Spoken English</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-slate-900">Preferred Timing</label>
                <select className={inputClass}>
                  <option>Any Time</option>
                  <option>Morning (6–9 AM)</option>
                  <option>Day (12–3 PM)</option>
                  <option>Evening (5–8 PM)</option>
                </select>
              </div>
            </div>

            <div className="mt-3.5 flex flex-col gap-1.5">
              <label className="text-[13px] font-semibold text-slate-900">Message (Optional)</label>
              <textarea
                placeholder="Any specific query or message..."
                rows={4}
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={submitted}
              className="btn-motion-lift btn-submit-solid mt-5 w-full rounded-xl bg-blue-600 py-3.5 text-base font-bold text-white hover:bg-blue-700 disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-emerald-500 disabled:shadow-none"
            >
              {submitted ? "✅ Submitted! We'll call you soon." : "🚀 Submit Enquiry — Get Callback"}
            </button>

            <div className="mt-3.5 flex gap-2.5">
              {/* <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                className="btn-motion-lift flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25d366] py-2.5 text-[13px] font-bold text-white hover:bg-[#1ebe5c]"
              >
                💬 WhatsApp Instead
              </a> */}
              {/* <a
                href={`tel:${siteConfig.phone}`}
                className="btn-motion-lift flex w-full items-center justify-center gap-2 rounded-xl border-2 border-blue-600 bg-transparent py-2.5 text-[13px] font-bold text-blue-600 hover:bg-blue-600 hover:text-white sm:flex-1"
              >
                <FiPhoneCall aria-hidden /> Call Us Now
              </a> */}
            </div>
          </motion.form>
        </div>
      </Container>
    </section>
  );
}
