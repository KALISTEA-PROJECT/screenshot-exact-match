import { useState } from "react";
import type { ReactElement } from "react";
import { InstagramIcon } from "@/components/store/footer-icons";
import { BrandName } from "@/components/store/brand-name";
import logo from "@/assets/logo.png";
import contactBanner from "@/assets/photos/yellow-scooter.jpg";

const contactEmail = "info@kalisteaswimwear.com";

/**
 * The contact page: a campaign banner, the brand's details and a message form that
 * opens the visitor's email app with everything filled in.
 *
 * @returns The contact page.
 */
export function ContactPage(): ReactElement {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState("");
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);
  function send(): void {
    const subject = order.length > 0 ? `Order ${order} - ${name}` : `Message from ${name}`;
    const body = [
      message,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      order.length > 0 ? `Order number: ${order}` : "",
    ].join("\n");
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  return (
    <>
      <section className="contact-banner">
        <img src={contactBanner} alt="Riding a yellow scooter along the coast road" />
        <div className="contact-banner-copy">
          <p>SAY KALIMERA</p>
          <h1>Contact Us</h1>
        </div>
      </section>
      <section className="contact-body">
        <aside className="contact-card">
          <img src={logo} alt="" className="contact-card-logo" />
          <h2>Need to reach us?</h2>
          <p>
            We are here for you! Fill in the form, or reach us directly. Every message is read by
            the <BrandName /> team.
          </p>
          <dl>
            <div>
              <dt>EMAIL</dt>
              <dd>
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </dd>
            </div>
            <div>
              <dt>INSTAGRAM</dt>
              <dd>
                <a href="https://www.instagram.com/kalisteaswim/" target="_blank" rel="noreferrer">
                  <InstagramIcon /> @kalisteaswim
                </a>
              </dd>
            </div>
          </dl>
          <p className="contact-card-note">Where Greek islands kiss the skin.</p>
        </aside>
        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault();
            send();
          }}
        >
          <p className="contact-form-eyebrow">WRITE TO US</p>
          <label>
            <span>Name</span>
            <input
              required
              autoComplete="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
              }}
            />
          </label>
          <label>
            <span>Email</span>
            <input
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
              }}
            />
          </label>
          <label>
            <span>Order number (optional)</span>
            <input
              value={order}
              onChange={(event) => {
                setOrder(event.target.value);
              }}
            />
          </label>
          <label>
            <span>How can we help?</span>
            <textarea
              required
              rows={6}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
              }}
            />
          </label>
          <button type="submit" className="contact-send">
            SEND
          </button>
          <p className="contact-form-note" role="status">
            {opened
              ? `Your email app should now be open with your message. If not, write to us at ${contactEmail}.`
              : "Sending opens your email app with your message ready to go."}
          </p>
        </form>
      </section>
    </>
  );
}
