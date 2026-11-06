"use client";

import { PackagesBooking } from "../components/PackagesBooking";
import { useCallback, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

import {
  HeroReelCarousel,
  ProjectsMarquee,
} from "@/components/video/VideoShowcase";

import styles from "./page.module.css";

const navigation = [
  { label: "WORK", href: "#projects" },
  { label: "SERVICES", href: "#services" },
  { label: "CONTACT", href: "#contact" },
  { label: "PACKAGES", href: "#packages" },
  { label: "ABOUT", href: "#about" },
];

const services = [
  "WEDDINGS & CELEBRATIONS",
  "CAR DELIVERY SHOOTS",
  "FOOD & RESTAURANTS",
  "PRODUCT & BRAND FILMS",
  "EVENT COVERAGE",
  "PERSONAL REELS",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const nextFeatured = useCallback(() => {
    setFeaturedIndex((current) => (current + 1) % 5);
  }, []);

  const previousFeatured = useCallback(() => {
    setFeaturedIndex((current) => (current - 1 + 5) % 5);
  }, []);

  return (
    <main id="top">
      {/* NAVIGATION */}
      <header className={styles.header}>
        <div className={`${styles.navbar} container`}>
          <a href="#top" className={styles.brand}>
            <span className={styles.brandIcon}>S.</span>

            <span>
              <strong>
                SHOOT BY SWARUU<span>.</span>
              </strong>
              <small>INSTANT VIDEO CREATION STUDIO</small>
            </span>
          </a>

          <nav className={styles.desktopNav}>
            {navigation.map((item) => (
              <a href={item.href} key={item.label}>
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#packages" className={styles.talkButton}>
            LET&apos;S TALK <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <nav className={styles.mobileNav}>
            {navigation.map((item) => (
              <a
                href={item.href}
                key={item.label}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <ArrowUpRight size={17} />
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* MAIN HERO */}
      <section className={styles.hero}>
        <div className={styles.heroMarks} aria-hidden="true">
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
        </div>

        <div className={`${styles.heroContent} container`}>
          <div className={styles.heroTop}>
            <p className="eyebrow">
              INDEPENDENT VISUAL STORYTELLING STUDIO
            </p>

            <div className={styles.availability}>
              <span className={styles.liveDot} />
              AVAILABLE FOR BOOKINGS
            </div>
          </div>

          <div className={styles.headline}>
            <div className={styles.outlineText}>YOUR MOMENTS.</div>

            <div className={styles.solidText}>
              OUR FRAME<span>.</span>
            </div>

            <div className={styles.bottomText}>
              READY IN MINUTES.
            </div>

            <div className={styles.redBlock} />
          </div>

          {/* CREATOR DETAILS — NO CAROUSEL ARROWS HERE */}
          <div className={styles.heroBottom}>
            <div className={styles.heroIdentityGroup}>
              <div className={styles.heroIdentity}>
                <span className={styles.identityMark}>S.</span>

                <div className={styles.heroIdentityText}>
                  <strong>SWAROOP (SHRI)</strong>
                  <small>PHOTOGRAPHER / CINEMATOGRAPHER</small>
                </div>
              </div>
            </div>

            <p className={styles.heroDescription}>
              We capture your moments, create cinematic stories and
              deliver professionally edited reels while your
              celebration is still happening.
            </p>

            <div className={styles.heroActions}>
              <a href="#packages" className={styles.primaryButton}>
                BOOK A SHOOT <ArrowUpRight size={16} />
              </a>

              <a href="#projects" className={styles.secondaryButton}>
                WATCH OUR REELS <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.heroIndex}>
          <span>01 — INTRODUCTION</span>
          <span>BENGALURU, INDIA</span>
        </div>
      </section>

      {/* MOVING TEXT */}
      <section className={styles.ticker}>
        <div className={styles.tickerTrack}>
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>
              CAPTURE <b>✳</b> CREATE <b>✳</b> DELIVER <b>✳</b>
              REPEAT <b>✳</b>
            </span>
          ))}
        </div>
      </section>

      {/* FIVE-CARD HERO VIDEO CAROUSEL */}
      <HeroReelCarousel
        activeIndex={featuredIndex}
        onNext={nextFeatured}
        onPrevious={previousFeatured}
      />

      {/* VIDEO PROJECTS */}
      <ProjectsMarquee />

      {/* SERVICES */}
      <section id="services" className={styles.services}>
        <div className="container">
          <p className="eyebrow">03 / WHAT WE CREATE</p>

          <h2>
            FROM REAL LIFE
            <br />
            <span>TO CINEMATIC.</span>
          </h2>

          <p className={styles.sectionIntro}>
            Professional video creation for celebrations,
            businesses, brands and creators.
          </p>

          <div className={styles.serviceGrid}>
            {services.map((service, index) => (
              <a
                href="#packages"
                className={styles.serviceItem}
                key={service}
              >
                <span>0{index + 1}</span>
                <strong>{service}</strong>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES — PRICING AND BOOKING */}
      <PackagesBooking />

      {/* ABOUT — LAST CONTENT SECTION */}
      <section id="about" className={styles.aboutBanner}>
        <div className={`${styles.aboutGrid} container`}>
          <div className={styles.aboutImage}>
            <Image
              src="/images/profile/shri01.png"
              alt="Swaroop SHRI, founder of Shoot by Swaruu"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
            />

            <span className={styles.aboutImageLabel}>
              BEHIND THE CAMERA — SHRI
            </span>
          </div>

          <div className={styles.aboutCopy}>
            <div className={styles.aboutStatus}>
              <span className={styles.liveDot} />
              05 / ABOUT THE CREATIVE
            </div>

            <h2>
              BEHIND
              <br />
              <span>THE FRAME.</span>
            </h2>

            <p className={styles.aboutName}>
              I&apos;m Swaroop, known as SHRI.
            </p>

            <p>
              I&apos;m an MCA student at Garden City University,
              Bengaluru, and an ISO-certified photographer,
              cinematographer and editor since 2023.
            </p>

            <p>
              I combine my passion for filmmaking with professional
              content creation. Through Shoot by Swaruu, I capture
              real moments and turn them into cinematic videos
              that clients can share almost immediately.
            </p>

            <div className={styles.aboutSignature}>
              <strong>SWAROOP (SHRI)</strong>
              <small>FOUNDER & CREATIVE — SHOOT BY SWARUU</small>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className={styles.contact}>
        <div className="container">
          <p className="eyebrow">05 / LET&apos;S CREATE SOMETHING</p>

          <h2>
            YOUR NEXT
            <br />
            MOMENT STARTS <span>HERE.</span>
          </h2>

          <p className={styles.contactDescription}>
            Have a wedding, event, car delivery or brand shoot
            coming up? Tell us about your project.
          </p>

          <a
            href="https://wa.me/918310873925?text=Hello%20Shoot%20by%20Swaruu!%20I%20would%20like%20to%20discuss%20a%20shoot.%20Please%20share%20your%20packages%20and%20availability."
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactButton}
          >
            DISCUSS YOUR SHOOT <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* FOOTER — SHOOT BY SWARUU */}
      <footer className={styles.footer}>
        <div className={`${styles.footerInner} container`}>
          {/* TOP FOOTER COLUMNS */}
          <div className={styles.footerTop}>
            {/* BRAND INFORMATION */}
            <div className={styles.footerIntro}>
              <a href="#top" className={styles.footerIdentity}>
                <span className={styles.footerDot} />
                SHOOT BY SWARUU
              </a>

              <p className={styles.footerRole}>
                PHOTOGRAPHER / CINEMATOGRAPHER / VIDEO EDITOR
              </p>

              <p className={styles.footerDescription}>
                Turning real moments into cinematic stories.
                We capture, edit and deliver professional videos
                for celebrations, brands and businesses.
              </p>

              <p className={styles.footerLocation}>
                <span className={styles.footerDot} />
                BASED IN BENGALURU — AVAILABLE FOR BOOKINGS
              </p>
            </div>

            {/* WEBSITE LINKS */}
            <div className={styles.footerColumn}>
              <p className={styles.footerLabel}>EXPLORE</p>

              <a href="#projects">All Video Projects</a>
              <a href="#services">Services</a>
              <a href="#packages">Packages & Pricing</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </div>

            {/* CONTACT INFORMATION */}
            <div className={styles.footerColumn}>
              <p className={styles.footerLabel}>DIRECT CHANNELS</p>

              <a
                href="https://www.instagram.com/shootbyswaruu/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>◎</span> INSTAGRAM: @shootbyswaruu
              </a>

              <a
                href="https://wa.me/918310873925"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>◉</span> WHATSAPP: +91 8310873925
              </a>

              <a href="mailto:shootbyswaruu@gmail.com">
                <span>✉</span> EMAIL: shootbyswaruu@gmail.com
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Bengaluru%2C+Karnataka%2C+India"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>⌖</span> BENGALURU, KARNATAKA, INDIA
              </a>
            </div>
          </div>

          {/* LARGE GREY BRAND NAME */}
          <div className={styles.footerDisplayName}>
            SHOOT BY SWARUU
          </div>

          {/* COPYRIGHT */}
          <div className={styles.footerBottom}>
            <small>
              © 2026 SHOOT BY SWARUU. ALL RIGHTS RESERVED.
            </small>

            <a href="#top">
              BACK TO TOP <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}