"use client";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

type SubLink = { name: string; href: string };
type NavLink = { name: string; href: string; dropdown?: SubLink[] };

// `dropdown` items open on hover / keyboard focus (desktop only) and jump to sections on each page.
const navlinks: NavLink[] = [
  { name: "Home", href: "/" },
  {
    name: "Explore",
    href: "/explore",
    dropdown: [
      { name: "Search the library", href: "/explore" },
      { name: "Suggested publications", href: "/explore#suggested" },
      { name: "Upload your work", href: "/uploads" },
    ],
  },
  {
    name: "Features",
    href: "/features",
    dropdown: [
      { name: "Why choose us", href: "/features#why-choose-us" },
      { name: "Additional benefits", href: "/features#benefits" },
    ],
  },
  {
    name: "How it Works",
    href: "/how-it-works",
    dropdown: [
      { name: "Create your account", href: "/how-it-works#step-1" },
      { name: "Search & explore", href: "/how-it-works#step-2" },
      { name: "Share your work", href: "/how-it-works#step-3" },
    ],
  },
  {
    name: "Testimonials",
    href: "/testimonials",
    dropdown: [
      { name: "User reviews", href: "/testimonials#reviews" },
      { name: "Featured story", href: "/testimonials#featured" },
    ],
  },
  { name: "Team", href: "/team" },
  {
    name: "About Us",
    href: "/about-us",
    dropdown: [
      { name: "Our story", href: "/about-us#story" },
      { name: "Mission & vision", href: "/about-us#mission-vision" },
      { name: "Meet the team", href: "/team" },
    ],
  },
  {
    name: "FAQ",
    href: "/faqs",
    dropdown: [
      { name: "Common questions", href: "/faqs#questions" },
      { name: "Contact support", href: "/faqs#contact-support" },
    ],
  },
];

const ACTIVE = "bg-linear-to-r from-primary to-[#F8BD00] bg-clip-text text-transparent";

// Desktop (xl+): logo, links, Log In. Tablet: logo, Log In, menu. Phone: logo, menu.
const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const pathname = usePathname();
  const close = () => setOpenMenu(false);

  const links = (className: string, showDropdowns = false) => (
    <ul className={className}>
      {navlinks.map(({ name, href, dropdown }) => {
        const hasMenu = showDropdowns && !!dropdown;
        return (
          // Opens on hover and closes when the pointer leaves. Keyboard users get it via focus-visible only, so a mouse click never leaves it stuck open.
          <li key={href} className={hasMenu ? "relative group" : undefined}>
            <Link
              href={href}
              onClick={close}
              aria-haspopup={hasMenu ? "true" : undefined}
              className={`inline-flex items-center gap-1 text-[14px] leading-[130%] whitespace-nowrap ${pathname === href ? ACTIVE : ""}`}
            >
              {name}
              {hasMenu && (
                <ChevronDown
                  size={14}
                  strokeWidth={1.5}
                  className="text-gray-700 transition-transform duration-200 group-hover:rotate-180 group-has-focus-visible:rotate-180"
                  aria-hidden
                />
              )}
            </Link>
            {hasMenu && (
              // pt-3 bridges the gap between link and panel so the pointer can cross it without closing the menu.
              <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 invisible opacity-0 translate-y-1 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-has-focus-visible:visible group-has-focus-visible:opacity-100 group-has-focus-visible:translate-y-0">
                <ul className="min-w-52 rounded-xl border border-gray-100 bg-white p-2 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                  {dropdown.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="block rounded-lg px-3 py-2 text-[14px] leading-[130%] text-gray-800 whitespace-nowrap transition-colors hover:bg-primary-100 hover:text-primary focus-visible:bg-primary-100 focus-visible:outline-none"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );

  const buttons = (className: string, sizing = "") => (
    <div className={className}>
      <Button asChild size="lg" className={`font-medium ${sizing}`}>
        <Link href="/signup" onClick={close}>Join for free</Link>
      </Button>
      <Button asChild variant="outline" size="lg" className={`font-medium bg-white border-primary-300 text-gray-900 hover:bg-primary-100 shadow-none ${sizing}`}>
        <Link href="/login" onClick={close}>Log In</Link>
      </Button>
    </div>
  );

  return (
    <nav className="flex relative items-center justify-between bg-white py-5 px-6 container">
      <div className="shrink-0 w-32 md:w-auto [&_img]:w-full [&_img]:h-auto">
        <Logo />
      </div>

      {links("hidden xl:flex items-center gap-5 2xl:gap-7 mx-6", true)}

      <div className="flex items-center gap-3 lg:gap-4.5">
        {/* tablet: outlined Log In; desktop: solid Log In */}
        <Button asChild variant="outline" size="lg" className="hidden md:inline-flex xl:hidden font-medium text-sm leading-[130%] h-10 px-8 bg-white border-primary text-gray-900 hover:bg-primary-100 shadow-none">
          <Link href="/login">Log In</Link>
        </Button>
        <Button asChild size="lg" className="hidden xl:inline-flex font-medium text-sm leading-[130%] h-10 px-10 2xl:w-37.5">
          <Link href="/login">Log In</Link>
        </Button>
        <button type="button" aria-label="Open menu" aria-expanded={openMenu} onClick={() => setOpenMenu(true)} className="xl:hidden p-1 -mr-1 cursor-pointer">
          <Menu size={20} strokeWidth={1.5} aria-hidden />
        </button>
      </div>

      {/* Slide-in menu below xl */}
      <div onClick={close} className={`fixed inset-0 bg-black/50 z-40 xl:hidden transition-opacity duration-300 ${openMenu ? "opacity-100" : "opacity-0 pointer-events-none"}`} />
      <div className={`z-50 fixed top-0 right-0 h-full w-60 md:w-64 bg-white xl:hidden flex flex-col transition-transform duration-500 ${openMenu ? "translate-x-0" : "translate-x-full"}`}>
        <button type="button" aria-label="Close menu" onClick={close} className="self-end m-5 p-1 cursor-pointer">
          <X size={20} strokeWidth={1.5} aria-hidden />
        </button>
        {links("flex flex-col gap-8 mt-2 px-6.25")}
        {buttons("md:hidden flex flex-col gap-3 px-6.25 mt-10")}
      </div>
    </nav>
  );
};

export default Navbar;
