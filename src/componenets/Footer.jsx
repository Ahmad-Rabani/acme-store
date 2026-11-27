import { Link } from "react-router";
import { FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import categories from "@/data/categories";

const shopLinks = categories.slice(0, 8).map(({ label, to }) => ({
  name: label,
  to,
}));

const discoveryLinks = [
  { name: "Best Selling", to: "/products" },
  { name: "New Arrivals", to: "/products" },
  { name: "On Sale", to: "/products" },
  { name: "Offers", to: "/products" },
];

const informationLinks = [
  { name: "About", to: "/" },
  { name: "Contact Us", to: "/#contact" },
  { name: "Shipping", to: "/" },
  { name: "FAQs", to: "/" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/hamzazainbhatti",
    icon: FaGithub,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/hamzazainbhatti",
    icon: FaInstagram,
  },
  {
    name: "X",
    href: "https://twitter.com/hamzazainbhatti",
    icon: FaXTwitter,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/hamzazainbhatti",
    icon: FaLinkedin,
  },
];

function FooterLinkList({ title, links }) {
  return (
    <div>
      <h3 className="mb-[16px] font-Poppins text-[12px] font-semibold tracking-[0.16em] text-primary uppercase">
        {title}
      </h3>
      <ul className="flex flex-col gap-[10px]">
        {links.map(({ name, to }) => (
          <li key={name}>
            <Link
              to={to}
              className="font-Poppins text-[14px] text-primary/65 transition-colors duration-200 hover:text-primary"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer({ scrollbarProps }) {
  function handleNewsletterSubmit(event) {
    event.preventDefault();
  }

  return (
    <footer className="relative mt-[clamp(24px,3vw,48px)] overflow-hidden bg-secondary text-primary">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--banana-yellow)_18%,transparent),transparent_55%)]" />

      <div className="relative border-b border-primary/10 px-[clamp(16px,3vw,48px)] py-[clamp(28px,4vw,48px)]">
        <div className="flex flex-col gap-[20px] lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[520px]">
            <p className="mb-[10px] font-Poppins text-[11px] font-medium tracking-[0.18em] text-primary/55 uppercase">
              Newsletter
            </p>
            <h2 className="font-garamond text-[clamp(28px,3.4vw,42px)] leading-[1.05] tracking-[-0.03em]">
              Stay in the loop on drops & deals
            </h2>
            <p className="mt-[10px] font-Poppins text-[14px] font-light leading-relaxed text-primary/60">
              Get updates on new arrivals, limited offers, and weekly essentials.
            </p>
          </div>

          <form
            aria-label="Newsletter sign-up"
            onSubmit={handleNewsletterSubmit}
            className="flex w-full max-w-[480px] flex-col gap-[10px] sm:flex-row"
          >
            <label className="min-w-0 flex-1">
              <span className="sr-only">Email address</span>
              <input
                autoComplete="email"
                className="w-full border border-primary/20 bg-primary/5 px-[14px] py-[13px] font-Poppins text-[14px] text-primary outline-none placeholder:text-primary/40 focus:border-primary/45"
                name="email"
                placeholder="Enter your email"
                required
                type="email"
              />
            </label>
            <button
              className="inline-flex items-center justify-center gap-[8px] bg-primary px-[18px] py-[13px] font-Poppins text-[12px] font-semibold tracking-[0.12em] text-secondary uppercase transition-colors duration-200 hover:bg-cream-white"
              type="submit"
            >
              Subscribe
              <ArrowUpRight className="size-[14px]" strokeWidth={1.7} />
            </button>
          </form>
        </div>
      </div>

      <div className="relative grid gap-[36px] px-[clamp(16px,3vw,48px)] py-[clamp(36px,5vw,64px)] md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_0.9fr]">
        <div className="max-w-[360px]">
          <Link
            to="/"
            className="inline-flex items-start font-Poppins text-[clamp(28px,3vw,36px)] font-light tracking-[-0.03em]"
          >
            CENTURY21.
            <span className="mt-[2px] text-[0.42em] font-normal">st</span>
          </Link>
          <p className="mt-[14px] font-Poppins text-[14px] font-light leading-relaxed text-primary/60">
            Everyday essentials, thoughtful gifts, and small surprises — from
            anywhere in the world to your door.
          </p>

          <ul className="mt-[22px] flex flex-col gap-[12px] font-Poppins text-[13px] text-primary/70">
            <li className="flex items-start gap-[10px]">
              <MapPin className="mt-[2px] size-[15px] shrink-0 text-primary/45" strokeWidth={1.7} />
              <span>Karachi, Pakistan</span>
            </li>
            <li className="flex items-center gap-[10px]">
              <Phone className="size-[15px] shrink-0 text-primary/45" strokeWidth={1.7} />
              <a href="tel:+923001234567" className="hover:text-primary">
                +92 300 123 4567
              </a>
            </li>
            <li className="flex items-center gap-[10px]">
              <Mail className="size-[15px] shrink-0 text-primary/45" strokeWidth={1.7} />
              <a href="mailto:hello@century21.st" className="hover:text-primary">
                hello@century21.st
              </a>
            </li>
          </ul>
        </div>

        <FooterLinkList title="Discover" links={discoveryLinks} />
        <FooterLinkList title="Information" links={informationLinks} />
        <FooterLinkList title="Shop" links={shopLinks} />
      </div>

      <div className="relative flex flex-col gap-[16px] border-t border-primary/10 px-[clamp(16px,3vw,48px)] py-[18px] sm:flex-row sm:items-center sm:justify-between">
        <p className="font-Poppins text-[12px] text-primary/50">
          © {new Date().getFullYear()} Century 21st. Made with care by{" "}
          <a
            href="https://github.com/hamzazainbhatti"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary/75 underline underline-offset-2 hover:text-primary"
          >
            Hamza Zain Bhatti
          </a>
          .
        </p>

        <div className="flex items-center gap-[10px]">
          <nav aria-label="Social media" className="flex items-center gap-[8px]">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="inline-flex size-[36px] items-center justify-center border border-primary/15 text-primary/70 transition-colors duration-200 hover:border-primary/35 hover:bg-primary hover:text-secondary"
              >
                <Icon className="size-[15px]" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-label="Back to top"
            className="inline-flex size-[36px] items-center justify-center bg-primary text-secondary transition-colors duration-200 hover:bg-cream-white"
            onClick={() =>
              scrollbarProps.ref.current.scrollTo({ top: 0, behavior: "smooth" })
            }
          >
            <ArrowUp className="size-[16px]" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </footer>
  );
}
