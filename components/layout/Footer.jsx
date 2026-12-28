import Link from "next/link";
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import Logo from "./Logo";

const quickLinks = [
  { name: "Browse Startups", href: "/startups" },
  { name: "Browse Opportunities", href: "/opportunities" },
  { name: "Post your startup", href: "/register" },
  { name: "Dashboard", href: "/dashboard" },
];

const socials = [
  { name: "X", href: "https://x.com", icon: <FaXTwitter /> },
  { name: "LinkedIn", href: "https://www.linkedin.com", icon: <FaLinkedinIn /> },
  { name: "GitHub", href: "https://github.com", icon: <FaGithub /> },
  { name: "Facebook", href: "https://www.facebook.com", icon: <FaFacebookF /> },
];

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-base-content/70 leading-relaxed">
            Where founders meet the developers, designers and marketers who will build with them.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="btn btn-sm btn-square btn-ghost border border-base-300"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-base">Quick links</h3>
          <ul className="mt-4 space-y-2.5 text-base-content/70">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-primary">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-base">Contact</h3>
          <ul className="mt-4 space-y-3 text-base-content/70">
            <li className="flex items-start gap-2.5">
              <FiMapPin className="mt-1 shrink-0 text-primary" /> Level 4, Banani Road 11, Dhaka 1213
            </li>
            <li className="flex items-center gap-2.5">
              <FiMail className="shrink-0 text-primary" /> hello@startupforge.io
            </li>
            <li className="flex items-center gap-2.5">
              <FiPhone className="shrink-0 text-primary" /> +880 1711-223344
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-base-300">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-base-content/60">
          © {new Date().getFullYear()} StartupForge. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
