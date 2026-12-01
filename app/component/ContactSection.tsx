"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaTwitter,
} from "react-icons/fa";
import { FiArrowUpRight, FiSend } from "react-icons/fi";

type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
};

const contactLinks: ContactLink[] = [
  {
    label: "Email",
    value: "dosunmuvictor16@gmail.com",
    href: "mailto:dosunmuvictor16@gmail.com",
    icon: <FaEnvelope aria-hidden="true" />,
  },
  {
    label: "WhatsApp",
    value: "Chat with me",
    href: "https://wa.me/2349163345794",
    icon: <FaWhatsapp aria-hidden="true" />,
  },
  {
    label: "Phone",
    value: "+234 916 334 5794",
    href: "tel:+2349163345794",
    icon: <FaPhone aria-hidden="true" />,
  },
  {
    label: "LinkedIn",
    value: "Dosunmu Victor",
    href: "https://www.linkedin.com/in/dosunmu-victor-57430a380",
    icon: <FaLinkedin aria-hidden="true" />,
  },
  {
    label: "GitHub",
    value: "@Viktor-Kode",
    href: "https://github.com/Viktor-Kode",
    icon: <FaGithub aria-hidden="true" />,
  },
  {
    label: "X",
    value: "@WEBTOR2",
    href: "https://x.com/WEBTOR2",
    icon: <FaTwitter aria-hidden="true" />,
  },
];

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_nfrv82f";
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_mbb6gdc";
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "5FCQfpTQdZ_zD32bN";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_name: "Dosunmu Victor",
          reply_to: formData.email,
        },
        publicKey,
      );
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#f5f1e8] px-5 py-20 text-[#25231f] sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#5b3d82]/15 bg-white/65 px-4 py-2 text-xs font-semibold uppercase tracking-[.16em] text-[#5b3d82] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#d26b48]" />
            Get in touch
          </p>
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-.055em] sm:text-5xl lg:text-6xl">
            Let&apos;s talk about <span className="text-[#5b3d82]">your project.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#6c6860] sm:text-lg sm:leading-8">
            Have an idea or a project in mind? Send a message and tell me what you&apos;re looking to build.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold">Contact details</h3>
              <p className="mt-2 text-sm leading-6 text-[#777168]">Choose the easiest way to reach me.</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {contactLinks.map((contact) => {
                const isExternal = contact.href.startsWith("https://");
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-[#25231f]/10 bg-[#fffdf8]/70 p-4 transition-colors hover:border-[#5b3d82]/25 hover:bg-[#fffdf8]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eee8dc] text-lg text-[#5b3d82]">
                      {contact.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-[#9a6f54]">{contact.label}</span>
                      <span className="mt-1 block truncate text-sm font-medium text-[#25231f]">{contact.value}</span>
                    </span>
                    {isExternal && <FiArrowUpRight className="h-4 w-4 text-[#9a6f54] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />}
                  </a>
                );
              })}
            </div>

            <div className="border-l-2 border-[#5b3d82] py-1 pl-4">
              <p className="font-semibold">Available for new projects</p>
              <p className="mt-1 text-sm text-[#777168]">Based in Nigeria · Usually replies within 24 hours</p>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-[#25231f]/10 bg-[#fffdf8] p-5 shadow-lg shadow-[#5b3d82]/[0.04] sm:p-8 lg:p-10">
            <div className="mb-7">
              <h3 className="text-2xl font-semibold tracking-[-.03em]">Send a message</h3>
              <p className="mt-2 text-sm leading-6 text-[#777168]">I&apos;ll get back to you within 24 hours.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-[#5f5a52]">Your name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    autoComplete="name"
                    className="w-full rounded-xl border border-[#25231f]/15 bg-[#f5f1e8]/60 px-4 py-3 text-[#25231f] placeholder:text-[#a49c90] focus:border-[#5b3d82] focus:outline-none focus:ring-2 focus:ring-[#5b3d82]/10"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-[#5f5a52]">Email address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    autoComplete="email"
                    className="w-full rounded-xl border border-[#25231f]/15 bg-[#f5f1e8]/60 px-4 py-3 text-[#25231f] placeholder:text-[#a49c90] focus:border-[#5b3d82] focus:outline-none focus:ring-2 focus:ring-[#5b3d82]/10"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-[#5f5a52]">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-[#25231f]/15 bg-[#f5f1e8]/60 px-4 py-3 text-[#25231f] placeholder:text-[#a49c90] focus:border-[#5b3d82] focus:outline-none focus:ring-2 focus:ring-[#5b3d82]/10"
                  placeholder="What would you like to build?"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-[#5f5a52]">Your message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  className="w-full resize-y rounded-xl border border-[#25231f]/15 bg-[#f5f1e8]/60 px-4 py-3 text-[#25231f] placeholder:text-[#a49c90] focus:border-[#5b3d82] focus:outline-none focus:ring-2 focus:ring-[#5b3d82]/10"
                  placeholder="Tell me a little about the project, timeline, or questions you have."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5b3d82] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#493067] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <FiSend className="h-4 w-4" aria-hidden="true" />
                {isSubmitting ? "Sending..." : "Send message"}
              </button>

              <div aria-live="polite" className="min-h-6 text-sm">
                {submitStatus === "success" && <p className="text-emerald-700">Message sent. I&apos;ll be in touch soon.</p>}
                {submitStatus === "error" && <p className="text-red-700">Something went wrong. Please email me directly.</p>}
              </div>
            </form>
          </div>
        </div>

        <footer className="mt-16 flex flex-col gap-4 border-t border-[#25231f]/10 pt-6 text-sm text-[#777168] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Dosunmu Victor. All rights reserved.</p>
          <p>Full-stack developer · Nigeria</p>
        </footer>
      </div>
    </section>
  );
}
