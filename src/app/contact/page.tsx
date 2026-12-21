import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Contact | Schedule a GATAG Consultation",
  description:
    "Contact GATAG in Dubai to discuss trade, investment, project management or business advisory support.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero page-hero-contact">
        <div className="container-xl shell page-hero-inner">
          <div className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> Contact GATAG</div>
          <h1>
            Let&apos;s talk about
            <br />
            <em>what&apos;s possible.</em>
          </h1>
          <p>
            Share a little about your goals. We&apos;ll be in touch to explore
            how we can help.
          </p>
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span>Contact</div>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container-xl shell contact-grid">
          <div className="contact-side">
            <div className="eyebrow"><span className="eyebrow-rule" /> Get in touch</div>
            <h2>We&apos;re here to <em>listen.</em></h2>
            <p>
              Whether you have a well-defined brief or an early-stage idea,
              start with a conversation.
            </p>
            <div className="contact-detail-list">
              <a href="tel:+971582761810" className="contact-detail">
                <span className="contact-detail-icon"><Phone size={18} /></span>
                <span><small>Call our office</small><strong>+971 58 276 1810</strong></span>
                <ArrowUpRight size={16} />
              </a>
              <a href="mailto:babeprince88@gmail.com" className="contact-detail">
                <span className="contact-detail-icon"><Mail size={18} /></span>
                <span><small>General enquiries</small><strong>babeprince88@gmail.com</strong></span>
                <ArrowUpRight size={16} />
              </a>
              <div className="contact-detail">
                <span className="contact-detail-icon"><MapPin size={18} /></span>
                <span><small>Head office · Regional hub</small><strong>Dubai, United Arab Emirates</strong></span>
              </div>
            </div>
            <a
              className="whatsapp-link"
              href="https://wa.me/971582761810"
              target="_blank"
              rel="noreferrer"
            >
              <span className="whatsapp-symbol">W</span>
              Continue on WhatsApp <ArrowUpRight size={15} />
            </a>
            <p className="contact-note">Prefer a direct message? We&apos;re available by phone and email.</p>
            <div className="contact-business-image">
              <Image
                src="/images/global-business-district.png"
                alt="A global business district at dusk"
                fill
                sizes="(max-width: 760px) 100vw, 34vw"
                className="cover-image"
              />
              <span>Let&apos;s explore your next opportunity</span>
            </div>
          </div>
          <div className="contact-form-panel">
            <div className="form-panel-heading">
              <span>Your business brief</span>
              <h3>Tell us about your plans.</h3>
              <p>Fields marked with * are required.</p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
