export default function Contact() {
  return (
    <div
      id="contact"
      className="w-full bg-footer-background text-footer-foreground text-[2vw] font-extralight font-Poppins border-current border-[0.5rem_0.5rem_0_0.5rem]"
    >
      <div className="grid grid-cols-[0.25fr_0.75fr] divide-current divide-x">
        <div className="p-[1em]">Hello</div>
        <div className="flex flex-col gap-[1em] p-[1em]">
          <div className="text-[2em]">CONTACT US</div>
          <form className="flex flex-col gap-[1em] w-full text-[0.6em]">
            <div className="flex flex-row w-full gap-[1em]">
              <div className="flex flex-col w-1/2 gap-[0.3em]">
                <label>First Name:</label>
                <input
                  type="text"
                  placeholder="First Name.."
                  className="p-[0.3em] outline-0 border w-full pl-[0.5em]"
                />
              </div>
              <div className="flex flex-col w-1/2 gap-[0.3em]">
                <label>Last Name:</label>
                <input
                  type="text"
                  placeholder="Last Name.."
                  className="p-[0.3em] outline-0 border w-full pl-[0.5em]"
                />
              </div>
            </div>
            <div className="flex flex-col w-full gap-[0.3em]">
              <label>Email:</label>
              <input
                type="email"
                placeholder="Email.."
                className="p-[0.3em] outline-0 border w-full pl-[0.5em]"
              />
            </div>
            <div className="flex flex-col w-full gap-[0.3em]">
              <label htmlFor="message">Your Message:</label>
              <textarea
                id="message"
                rows={3}
                placeholder="Your Message.."
                className="outline-0 border w-full resize-none px-[0.5em] py-[0.25em]"
              />
            </div>
            <button className="w-full bg-footer-foreground text-footer-background p-[0.5em] border hover:bg-footer-background hover:text-footer-foreground transition-colors duration-300 ease-in-out">
              SEND MESSAGE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
