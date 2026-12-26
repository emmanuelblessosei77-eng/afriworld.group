import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-xl shell footer-main">
        <div className="footer-intro">
          <Link href="/" className="brand-link" aria-label="GATAG home">
            <BrandMark inverse />
          </Link>
          <p>
            Connecting businesses, investors and institutions across Africa,
            the Middle East and global markets.
          </p>
          <span className="footer-tagline">Connecting the World Through Trade</span>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <Link href="/about">About GATAG</Link>
          <Link href="/services">Our services</Link>
          <Link href="/partnerships">GATAC & partnerships</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/news">News & publications</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-column footer-contact">
          <h2>GATAG · Dubai, UAE</h2>
          <a href="tel:+971582761810">
            <Phone size={15} aria-hidden="true" /> +971 58 276 1810
          </a>
          <a href="mailto:info@afriworld.group">
            <Mail size={15} aria-hidden="true" /> info@afriworld.group
          </a>
          <span>
            <MapPin size={15} aria-hidden="true" /> Head office · Dubai, UAE
          </span>
        </div>
      </div>
      <div className="container-xl shell footer-bottom">
        <span>© GATAG. All rights reserved.</span>
        <span>Information is general in nature and is not legal, tax or investment advice.</span>
      </div>
    </footer>
  );
}
