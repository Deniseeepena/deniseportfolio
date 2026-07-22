import { useState } from "react";
import Reveal from "./Reveal.jsx";
import ContactModal from "./ContactModal.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

const EMAIL = "denisepena312@gmail.com";
const PHONE_DISPLAY = "+31 6 57 31 7175";
const PHONE_DIAL = "+31657317175";
const INSTAGRAM_URL = "https://www.instagram.com/deniseeepena/";

function EmailIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path
        d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Contact() {
  const { t } = useLanguage();
  const [modal, setModal] = useState(null); // "email" | "phone" | null

  return (
    <section id="contact" className="section section-alt">
      <div className="container text-center">
        <Reveal>
          <p className="section-eyebrow">{t.contact.eyebrow}</p>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="lead-text" style={{ maxWidth: "600px", margin: "0 auto 1.25rem" }}>
            {t.contact.desc}
          </p>
        </Reveal>
        <Reveal delay={0.15} className="contact-links">
          <a
            href="https://github.com/Deniseeepena"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            github.com/Deniseeepena
          </a>
          <button type="button" className="btn btn-ghost" onClick={() => setModal("email")}>
            {t.contact.emailBtn}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setModal("phone")}>
            {t.contact.phoneBtn}
          </button>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-icon"
            aria-label={t.contact.instagramLabel}
          >
            <InstagramIcon />
          </a>
        </Reveal>
      </div>

      <ContactModal
        open={modal === "email"}
        onClose={() => setModal(null)}
        icon={<EmailIcon />}
        title={t.contact.emailTitle}
        value={EMAIL}
        actionHref={`mailto:${EMAIL}`}
        actionLabel={t.contact.sendEmail}
      />
      <ContactModal
        open={modal === "phone"}
        onClose={() => setModal(null)}
        icon={<PhoneIcon />}
        title={t.contact.phoneTitle}
        value={PHONE_DISPLAY}
        actionHref={`tel:${PHONE_DIAL}`}
        actionLabel={t.contact.callNow}
      />
    </section>
  );
}
