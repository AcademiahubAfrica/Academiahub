import Image from "next/image";
import Link from "next/link";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { Mail, MapPin, Phone } from "lucide-react";

import { FaXTwitter } from "react-icons/fa6";
import { AiFillInstagram, AiFillLinkedin } from "react-icons/ai";
import { FaFacebookSquare } from "react-icons/fa";
const footerLinks = {
  platform: {
    name: "Platform",
    links: [
      {
        title: "Home",
        href: "/",
      },
      {
        title: "Explore",
        href: "/explore",
      },
      {
        title: "Features",
        href: "/features",
      },
      {
        title: "How it works",
        href: "/how-it-works",
      },
      {
        title: "About Us",
        href: "/about-us",
      },
    ],
  },
  support: {
    name: "Support",
    links: [
      {
        title: "Help Center",
        href: "/",
      },
      {
        title: "Contact Us",
        href: "/explore",
      },
    ],
  },
  legal: {
    name: "Legal & Support",
    links: [
      {
        title: "Terms of Services",
        href: "/terms-and-conditions",
      },
      {
        title: "Privacy Policy",
        href: "/privacy-policy",
      },
      {
        title: "Cookie Settings",
        href: "/cookie-policy",
      },
    ],
  },
};
// TODO(backend): confirm contact details. Values below are from the design.
// The previous live support address was support@mail.academiahubafrica.org.
const SUPPORT_EMAIL = "support@Academiahub.com";
const SUPPORT_PHONE: string = "+234 (0) 800 123 4567";
const LOCATION = "Lagos, Nigeria";

const socialLinks = [
  {
    href: "https://www.linkedin.com/company/academiahub-africa/",
    label: "AcademiaHub on LinkedIn",
    Icon: AiFillLinkedin,
  },
  {
    // TODO(backend): add the real Facebook page URL
    href: "#",
    label: "AcademiaHub on Facebook",
    Icon: FaFacebookSquare,
  },
  {
    href: "https://www.instagram.com/academiahubafrica",
    label: "AcademiaHub on Instagram",
    Icon: AiFillInstagram,
  },
  {
    href: "https://x.com/Academiahub_A",
    label: "AcademiaHub on X (Twitter)",
    Icon: FaXTwitter,
  },
];

const linkColumns = [footerLinks.platform, footerLinks.support, footerLinks.legal];

const currentYear = new Date().getFullYear();

// Spacing measured from the Figma screenshots (tablet ≈1024, desktop 1440).
const Footer = () => {
  return (
    <footer className="bg-[#1A1A1A] w-full text-white">
      <div className="mx-auto w-full max-w-360 px-5 pt-14 pb-12 md:px-12.5 md:pt-28 md:pb-19.5 xl:px-11.5 xl:pt-25.75 xl:pb-22">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 pb-14 md:grid-cols-[42%_17%_17.5%_1fr] md:gap-x-0 md:gap-y-0 md:pb-39.25 xl:grid-cols-[386px_180px_180px_259px_1fr] xl:pb-26.75">
          {/* brand (+ contact on desktop) */}
          <div className="col-span-2 md:col-span-1 flex flex-col">
            <div className="relative w-39.5 h-7.25 mb-6">
              <Image
                src={"/assets/images/logo.png"}
                alt="AcademiaHub logo"
                fill
                sizes="158px"
                loading="lazy"
              />
            </div>
            <p className="text-sm md:text-base xl:text-sm leading-5 md:leading-6 xl:leading-5 max-w-80">
              Browse the highest-rated projects and papers recommended by
              students and academic supervisors.
            </p>
            <ul className="hidden xl:flex flex-col gap-3.25 mt-29.25 text-sm">
              <ContactItems />
            </ul>
          </div>

          {/* link columns */}
          {linkColumns.map(({ name, links }) => (
            <div key={name}>
              <h3 className="font-semibold text-base md:text-lg xl:text-base leading-6 mb-5 md:mb-6.5 xl:mb-5">
                {name}
              </h3>
              <ul className="flex flex-col gap-4 md:gap-5.5 xl:gap-4.25">
                {links.map(({ title, href }) => (
                  <li key={title}>
                    <Link
                      className="text-sm md:text-base xl:text-sm leading-5 opacity-90 hover:opacity-100 hover:underline"
                      href={href}
                    >
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* contact: own row on mobile/tablet */}
          <ul className="xl:hidden col-span-2 md:col-span-4 flex flex-col gap-4.25 md:mt-6 text-sm">
            <ContactItems />
          </ul>

          {/* newsletter */}
          <div className="col-span-2 md:col-span-4 md:mt-33.25 xl:col-span-1 xl:mt-0">
            <h3 className="font-semibold text-base md:text-lg xl:text-base leading-6 mb-4">
              Stay Updated
            </h3>
            <p className="text-sm md:text-base xl:text-sm mb-4 leading-5 md:leading-6 xl:leading-5 max-w-80">
              Get notified about new features, institutions and academic resources
            </p>
            <Input
              type="email"
              aria-label="Email address"
              className="h-8.75 xl:h-7.75 w-full max-w-79.75 xl:max-w-70.75 rounded-full bg-white px-4 text-sm text-black placeholder:text-black"
              placeholder="Email Address"
            />
          </div>
        </div>

        <Separator className="mb-8 md:mb-15 xl:mb-12.5 h-0.5! bg-white/60" />

        {/* bottom bar */}
        <div className="w-full flex flex-col md:flex-row items-center gap-4 md:gap-16.75">
          <div className="flex items-center gap-3">
            {socialLinks.map(({ href, label, Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <Icon className="text-[22px]" aria-hidden="true" />
              </Link>
            ))}
          </div>

          <p className="font-normal text-sm text-center opacity-80">
            © {currentYear} AcademiaHubAfrica. All rights reserved.
          </p>

          <div className="hidden xl:flex items-center gap-4 ms-auto text-sm">
            <Link href="/privacy-policy" className="hover:underline">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/terms-and-conditions" className="hover:underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ContactItems = () => (
  <>
    <li className="flex items-center gap-3">
      <Mail size={16} strokeWidth={1.5} className="shrink-0" aria-hidden />
      <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:underline break-all">
        {SUPPORT_EMAIL}
      </a>
    </li>
    {SUPPORT_PHONE && (
      <li className="flex items-center gap-3">
        <Phone size={16} strokeWidth={1.5} className="shrink-0" aria-hidden />
        <a href={`tel:${SUPPORT_PHONE.replace(/[^+\d]/g, "")}`} className="hover:underline">
          {SUPPORT_PHONE}
        </a>
      </li>
    )}
    <li className="flex items-center gap-3">
      <MapPin size={16} strokeWidth={1.5} className="shrink-0" aria-hidden />
      <span>{LOCATION}</span>
    </li>
  </>
);

export default Footer;
