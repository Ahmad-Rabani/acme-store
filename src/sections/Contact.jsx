export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full px-[clamp(16px,3vw,48px)] py-[clamp(36px,5vw,72px)]"
    >
      <div className="grid overflow-hidden rounded-[20px] border border-secondary/10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-between gap-[28px] bg-secondary p-[clamp(24px,3vw,44px)] text-primary">
          <div>
            <p className="font-Poppins text-[11px] font-medium tracking-[0.16em] uppercase text-primary/55">
              Support
            </p>
            <h2 className="mt-[12px] font-garamond text-[clamp(34px,3.8vw,50px)] leading-[1.02] tracking-[-0.03em]">
              Contact Us
            </h2>
            <p className="mt-[14px] max-w-[34ch] font-Poppins text-[15px] font-light leading-relaxed text-primary/65">
              Questions about an order, product, or delivery window? Send a note
              and we will get back shortly.
            </p>
          </div>

          <div className="space-y-[8px] font-Poppins text-[13px] text-primary/60">
            <p>hello@century21.st</p>
            <p>+92 300 123 4567</p>
            <p>Karachi, Pakistan</p>
          </div>
        </div>

        <form className="flex flex-col gap-[14px] bg-cream-white p-[clamp(24px,3vw,44px)] font-Poppins text-secondary">
          <div className="grid gap-[14px] sm:grid-cols-2">
            <label className="flex flex-col gap-[6px] text-[11px] tracking-[0.08em] uppercase">
              First Name
              <input
                type="text"
                placeholder="First name"
                className="border border-secondary/15 bg-transparent px-[12px] py-[11px] text-[14px] normal-case tracking-normal outline-none focus:border-secondary/40"
              />
            </label>
            <label className="flex flex-col gap-[6px] text-[11px] tracking-[0.08em] uppercase">
              Last Name
              <input
                type="text"
                placeholder="Last name"
                className="border border-secondary/15 bg-transparent px-[12px] py-[11px] text-[14px] normal-case tracking-normal outline-none focus:border-secondary/40"
              />
            </label>
          </div>
          <label className="flex flex-col gap-[6px] text-[11px] tracking-[0.08em] uppercase">
            Email
            <input
              type="email"
              placeholder="Email address"
              className="border border-secondary/15 bg-transparent px-[12px] py-[11px] text-[14px] normal-case tracking-normal outline-none focus:border-secondary/40"
            />
          </label>
          <label className="flex flex-col gap-[6px] text-[11px] tracking-[0.08em] uppercase">
            Message
            <textarea
              rows={4}
              placeholder="How can we help?"
              className="resize-none border border-secondary/15 bg-transparent px-[12px] py-[11px] text-[14px] normal-case tracking-normal outline-none focus:border-secondary/40"
            />
          </label>
          <button
            type="button"
            className="mt-[4px] w-full bg-secondary px-[16px] py-[13px] text-[12px] font-semibold tracking-[0.14em] text-primary uppercase transition-colors duration-200 hover:bg-primary hover:text-secondary"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
