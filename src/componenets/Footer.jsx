import { Link } from "react-router";
import { FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { ArrowUp } from "lucide-react";
import categories from "@/data/categories";

const shopLinks = categories.map(({ label, to }) => ({
  name: label,
  to,
}));

const discoveryLinks = [
  { name: "Best Selling", to: "/" },
  { name: "Reviews", to: "/" },
  { name: "Sales", to: "/" },
  { name: "Offers", to: "/" },
];

const informationLinks = [
  { name: "About", to: "/" },
  { name: "Contact Us", to: "/" },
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

function LinkSection({ title, links, twoColumns = false }) {
  return (
    <section className="min-w-0 p-[2vw] lg:border-footer-foreground lg:border-r lg:last:border-r-0">
      <h2 className="mb-[2vw] wrap-break-word text-[min(3vw,20px)] font-normal tracking-[0.12em] text-foreground-supporting">
        {title}
      </h2>
      <ul
        className={`pl-2 min-w-0 items-start gap-[0.75vw] ${
          twoColumns ? "grid grid-cols-2" : "flex flex-col"
        }`}
      >
        {links.map(({ name, to }) => (
          <li key={name} className="min-w-0 max-w-full">
            <Link
              to={to}
              className="max-w-full wrap-break-word text-[min(3vw,16px)] underline-offset-2 hover:underline"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Footer({ scrollbarProps }) {
  function handleNewsletterSubmit(event) {
    event.preventDefault();
  }

  return (
    <footer className="min-w-0 border-[0.5rem_0.5rem_0_0.5rem] border-footer-foreground bg-footer-background text-footer-foreground">
      <div className="relative flex flex-row justify-center min-w-0 border-b border-footer-foreground p-[2vw]">
        <h2 className="max-w-full wrap-break-word text-[min(10vw,128px)] font-light leading-none">
          <Link
            to="/"
            className=" h-full flex flex-row items-center justify-center font-thin font-Poppins"
          >
            CENTURY21.
            <span className="text-[0.4em] translate-y-[-0.9em] translate-x-[-0.35em] font-extralight">
              st
            </span>
          </Link>
        </h2>
        <button
          className="group/goUpBtn flex justify-center items-center absolute right-[2vw] h-[calc(100%-4vw)] w-auto aspect-square rounded-[9999px] bg-foreground text-background transition-colors hover:bg-background hover:text-foreground"
          onClick={() =>
            scrollbarProps.ref.current.scrollTo({ top: 0, behavior: "smooth" })
          }
        >
          <ArrowUp className="size-[8vw] stroke-[0.08vw] transition-all duration-300 group-hover/goUpBtn:-translate-y-4" />
        </button>
      </div>

      <div className="grid min-w-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <LinkSection title="DISCOVER" links={discoveryLinks} />
        <LinkSection title="INFORMATION" links={informationLinks} />
        <LinkSection title="SHOP" links={shopLinks} twoColumns />

        <section className="min-w-0 5 p-[2vw]">
          <form
            aria-label="Newsletter sign-up"
            className="flex min-w-0 flex-col gap-[1vw]"
            onSubmit={handleNewsletterSubmit}
          >
            <h2 className="wrap-break-word text-[min(5vw,26px)] font-normal tracking-[0.12em] text-foreground-supporting">
              STAY IN THE LOOP
            </h2>
            <p className="wrap-break-word text-[min(3vw,16px)] font-light">
              Get updates on new arrivals and offers.
            </p>
            <label className="min-w-0">
              <span className="sr-only">Email address</span>
              <input
                autoComplete="email"
                className="block min-w-0 w-full border border-footer-foreground bg-footer-background px-[1vw] py-[1vw] text-[min(3vw,16px)] placeholder:text-foreground-supporting"
                name="email"
                placeholder="Type your email..."
                required
                type="email"
              />
            </label>
            <button
              className="w-full border border-footer-foreground px-[1vw] py-[1vw] text-[min(3vw,16px)] transition-colors hover:bg-foreground hover:text-background"
              type="submit"
            >
              SUBSCRIBE
            </button>
          </form>
        </section>
      </div>

      <div className="flex min-w-0 flex-col gap-[2vw] border-t border-footer-foreground px-[1vw] py-[1vw] text-foreground-supporting sm:flex-row sm:items-center sm:justify-between">
        <p className="min-w-0 wrap-break-word text-[min(2.5vw,16px)]">
          © {new Date().getFullYear()} — Website made with care by{" "}
          <a
            href="https://github.com/hamzazainbhatti"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Hamza Zain Bhatti
          </a>
          .
        </p>
        <nav
          aria-label="Social media"
          className="flex min-w-0 flex-wrap items-center gap-[2vw]"
        >
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="min-w-0 text-[min(5vw,24px)] hover:opacity-70"
            >
              <Icon aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
