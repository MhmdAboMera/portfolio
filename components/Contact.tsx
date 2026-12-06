import Link from "next/link";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { FaLocationArrow } from "react-icons/fa6";
import { contactInfo, socialMedia } from "@/data";
import { GradualSpacing } from "./ui/GradualSpacing";
import { ShineBorder } from "./ui/ShineBorder";

const whatsapp = socialMedia.find((s) => s.link.includes("wa.me"))?.link;
const linkedin = socialMedia.find((s) => s.link.includes("linkedin"))?.link;
const github = socialMedia.find((s) => s.link.includes("github"))?.link;

const cards = [
  {
    icon: <FaEnvelope />,
    label: "Email",
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
  },
  {
    icon: <FaPhoneAlt />,
    label: "Phone",
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone.replace(/\s/g, "")}`,
  },
  {
    icon: <FaWhatsapp />,
    label: "WhatsApp",
    value: "Chat with me",
    href: whatsapp,
  },
  {
    icon: <FaLinkedin />,
    label: "LinkedIn",
    value: "Mohamed Abo Mera",
    href: linkedin,
  },
  {
    icon: <FaGithub />,
    label: "GitHub",
    value: "MhmdAboMera",
    href: github,
  },
  {
    icon: <FaMapMarkerAlt />,
    label: "Location",
    value: contactInfo.location,
    href: undefined,
  },
];

function Contact() {
  return (
    <section id="contact" className="container sm:py-10 font-cairo">
      <GradualSpacing text="Contact me" className="my-6 sm:my-10" />
      <ShineBorder
        className="relative w-full flex-col overflow-hidden rounded-lg border !bg-[#020617] md:shadow-xl p-5 sm:p-10"
        color={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
      >
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            Let&apos;s work together
          </h2>
          <p className="mt-3 text-sm sm:text-lg text-gray-400">
            Open to full-time roles, remote opportunities and freelance
            projects. Reach out through any of the channels below and
            I&apos;ll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-10 w-full">
          {cards.map((card) => {
            const body = (
              <>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-black-100 border border-[#1F2937] text-[#A07CFE] text-xl group-hover:border-[#A07CFE] transition-colors">
                  {card.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs uppercase tracking-widest text-gray-400">
                    {card.label}
                  </span>
                  <span className="block text-sm sm:text-base font-medium break-words">
                    {card.value}
                  </span>
                </span>
                {card.href && (
                  <FaLocationArrow className="text-gray-500 group-hover:text-[#A07CFE] transition-colors" />
                )}
              </>
            );
            const cls =
              "group flex items-center gap-4 bg-[#0E162B] border border-[#1F2937] rounded-lg p-4 sm:p-5 transition-colors duration-200";
            return card.href ? (
              <Link
                key={card.label}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`${cls} hover:border-[#A07CFE]`}
              >
                {body}
              </Link>
            ) : (
              <div key={card.label} className={cls}>
                {body}
              </div>
            );
          })}
        </div>
      </ShineBorder>
    </section>
  );
}
export default Contact;
