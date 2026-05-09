import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { FiPhoneCall } from "react-icons/fi";
import { siteConfig } from "../config/siteConfig";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";

export function InquirySection() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="enquiry" className="bg-slate-50 py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              badge="Demo Classes"
              title="Book Free Demo Class"
              subtitle="Fill your details and we will call you within two hours."
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {["NEET - Cell Biology", "JEE - Integration", "MPSC - History", "Reasoning Tips"].map((item) => (
                <div key={item} className="grid h-32 place-content-center rounded-2xl bg-gradient-to-br from-blue-900 to-indigo-900 text-center text-sm font-semibold text-white">
                  ▶ {item}
                </div>
              ))}
            </div>
          </div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg md:p-8"
          >
            <h3 className="text-2xl font-extrabold text-slate-900">Enquiry Form</h3>
            <p className="mt-2 text-sm text-slate-500">Lead-focused form with mobile-first UX.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <input required placeholder="Student Name *" className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500" />
              <input placeholder="Parent Name" className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500" />
              <input required placeholder="Mobile Number *" className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500" />
              <select required className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500">
                <option value="">Class / Standard *</option>
                <option>8th</option>
                <option>9th</option>
                <option>10th</option>
                <option>11th</option>
                <option>12th</option>
                <option>Graduate</option>
              </select>
            </div>
            <textarea placeholder="Message" className="mt-4 h-24 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500" />
            <button type="submit" className="mt-4 w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white">
              {submitted ? "Submitted! We'll call you soon." : "Submit Enquiry - Get Callback"}
            </button>
            <div className="mt-4 flex gap-3">
              <a href={`https://wa.me/${siteConfig.whatsappNumber}`} className="flex-1 rounded-xl bg-emerald-500 px-3 py-3 text-center text-sm font-bold text-white">
                WhatsApp
              </a>
              <a href={`tel:${siteConfig.phone}`} className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-blue-600 px-3 py-3 text-center text-sm font-bold text-blue-600">
                <FiPhoneCall /> Call Us
              </a>
            </div>
          </motion.form>
        </div>
      </Container>
    </section>
  );
}
