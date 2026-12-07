"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { BanyanMark } from "@/components/shell/BanyanMark";
import { copy, spa, treatments, type Category, type Locale } from "./content";
import styles from "./landing.module.css";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d={diagonal ? "M6 18 18 6M8 6h10v10" : "M4 12h15m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const anchors = ["philosophy", "treatments", "experience", "visit"];
const categories: Category[] = ["massage", "rituals", "experiences"];

export function LandingPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState<Category>("massage");
  const [selected, setSelected] = useState("signature");
  const [date, setDate] = useState("");
  const [period, setPeriod] = useState("1");
  const [review, setReview] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const treatment = treatments.find((item) => item.id === selected)!;
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const currency = (price: number) =>
    new Intl.NumberFormat(locale === "th" ? "th-TH" : "en-US", {
      style: "currency",
      currency: "THB",
      maximumFractionDigits: 0,
    }).format(price);

  function openBooking(id?: string) {
    if (id) setSelected(id);
    setReview(false);
    setCopyStatus("");
    setMenuOpen(false);
    dialog.current?.showModal();
  }

  function bookingButton(className: string, label = t.book, id?: string) {
    return spa.bookingUrl && !id ? (
      <Link
        className={className}
        prefetch={false}
        href={spa.bookingUrl.startsWith("/") ? `/${locale}${spa.bookingUrl}` : spa.bookingUrl}
      >
        <span>{label}</span>
        <Arrow diagonal />
      </Link>
    ) : (
      <button type="button" className={className} onClick={() => openBooking(id)}>
        <span>{label}</span>
        <Arrow diagonal />
      </button>
    );
  }

  function reviewVisit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReview(true);
    setCopyStatus("");
  }

  async function copyVisit() {
    const details = `${spa.name} — ${t.summaryTitle}\n${treatment.name[locale]} · ${treatment.minutes} ${t.minutes} · ${currency(treatment.price)}\n${date} · ${t.periods[Number(period)]}\n${t.summaryNote}`;
    try {
      await navigator.clipboard.writeText(details);
      setCopyStatus(t.copied);
    } catch {
      setCopyStatus(t.copyFailed);
    }
  }

  return (
    <div className={`${styles.site} ${locale === "th" ? styles.thai : ""}`}>
      <a className={styles.skip} href="#main">
        {locale === "th" ? "ข้ามไปยังเนื้อหา" : "Skip to content"}
      </a>

      <div className={styles.headerWrap}>
        <header className={styles.header}>
          <a className={styles.logo} href={`/${locale}`} aria-label="Banyan Spa">
            <BanyanMark className={styles.logoMark} />
            <span className={styles.logoText}>Banyan Spa</span>
          </a>

          <nav
            className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
            aria-label={locale === "th" ? "เมนูหลัก" : "Main navigation"}
            id="main-nav"
          >
            {t.nav.map((label, index) => (
              <a
                key={label}
                href={`#${anchors[index]}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <Link href={`/${locale}/careers`} onClick={() => setMenuOpen(false)}>
              {locale === "th" ? "ร่วมงานกับเรา" : "Careers"}
            </Link>
          </nav>

          <div className={styles.headerActions}>
            <div className={styles.languages} aria-label="Language">
              <Link
                href="/en"
                prefetch={false}
                lang="en"
                aria-current={locale === "en" ? "page" : undefined}
              >
                EN
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/th"
                prefetch={false}
                lang="th"
                aria-current={locale === "th" ? "page" : undefined}
              >
                ไทย
              </Link>
            </div>
            {bookingButton(styles.headerBook)}
            <button
              type="button"
              className={styles.menuButton}
              aria-label={menuOpen ? t.close : t.menu}
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span />
              <span />
            </button>
          </div>
        </header>
      </div>

      <main id="main">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>{t.location}</p>
                <h1 id="hero-title">
                  {t.hero[0]}
                  <br />
                  {t.hero[1]}
                </h1>
                <p className={styles.heroIntro}>{t.intro}</p>
                <div className={styles.heroActions}>
                  {bookingButton(styles.primary)}
                  <a className={styles.textLink} href="#treatments">
                    <span>{t.explore}</span>
                    <Arrow />
                  </a>
                </div>
              </div>

              <figure className={styles.heroImage}>
                <Image
                  src="/images/banyan/banyan-suite.webp"
                  alt={
                    locale === "th"
                      ? "ภาพแนวคิดห้องทรีตเมนต์ส่วนตัว พร้อมเตียงนวดและสวนต้นไทร"
                      : "Concept of a private treatment suite opening onto a lush banyan courtyard"
                  }
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 900px) 100vw, 54vw"
                />
                <figcaption>
                  <span>Banyan Spa</span>
                  <span>{t.concept}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section
          id="philosophy"
          className={styles.philosophyBand}
          aria-labelledby="philosophy-title"
        >
          <div className={styles.container}>
            <div className={styles.sectionIntro}>
              <div>
                <p className={styles.eyebrow}>{t.nav[0]}</p>
                <h2 id="philosophy-title">{t.philosophy}</h2>
              </div>
              <p>{t.philosophyBody}</p>
            </div>
            <div className={styles.values}>
              {t.values.map(([title, body], index) => (
                <article key={title} className={styles.valueCard}>
                  <span className={styles.valueIndex}>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="treatments"
          className={styles.treatmentsSection}
          aria-labelledby="treatment-title"
        >
          <div className={styles.container}>
            <div className={styles.treatmentTop}>
              <div>
                <p className={styles.eyebrow}>{t.nav[1]}</p>
                <h2 id="treatment-title">{t.treatmentHeading}</h2>
              </div>
              <p>{t.treatmentIntro}</p>
            </div>

            <div className={styles.treatmentLayout}>
              <div className={styles.treatmentAside}>
                <div
                  role="tablist"
                  aria-label={
                    locale === "th" ? "ประเภททรีตเมนต์" : "Treatment category"
                  }
                  className={styles.tabs}
                >
                  {categories.map((item, index) => (
                    <button
                      type="button"
                      key={item}
                      id={`tab-${item}`}
                      role="tab"
                      aria-selected={category === item}
                      aria-controls="treatment-panel"
                      tabIndex={category === item ? 0 : -1}
                      onClick={() => setCategory(item)}
                      onKeyDown={(event) => {
                        if (
                          ![
                            "ArrowRight",
                            "ArrowLeft",
                            "ArrowDown",
                            "ArrowUp",
                            "Home",
                            "End",
                          ].includes(event.key)
                        )
                          return;
                        event.preventDefault();
                        const next =
                          event.key === "Home"
                            ? 0
                            : event.key === "End"
                              ? 2
                              : (index +
                                  (["ArrowRight", "ArrowDown"].includes(event.key)
                                    ? 1
                                    : 2)) %
                                3;
                        setCategory(categories[next]);
                        document
                          .getElementById(`tab-${categories[next]}`)
                          ?.focus();
                      }}
                    >
                      <span>{t.tabs[index]}</span>
                      <span className={styles.tabArrow} aria-hidden="true">→</span>
                    </button>
                  ))}
                </div>
                <p className={styles.sample}>{t.sample}</p>
              </div>

              <div
                id="treatment-panel"
                role="tabpanel"
                aria-labelledby={`tab-${category}`}
                tabIndex={0}
                className={styles.treatmentList}
                key={category}
              >
                {treatments
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <details key={item.id} className={styles.treatment}>
                      <summary>
                        <div className={styles.treatmentMeta}>
                          <h3>{item.name[locale]}</h3>
                          <span className={styles.treatmentPrice}>
                            {item.minutes} {t.minutes}
                            <span className={styles.metaDot} aria-hidden="true">·</span>
                            {currency(item.price)}
                          </span>
                        </div>
                        <span className={styles.treatmentPlus} aria-hidden="true">
                          +
                        </span>
                        <span className={styles.srOnly}>{t.details}</span>
                      </summary>
                      <div className={styles.treatmentDetail}>
                        <p>{item.description[locale]}</p>
                        {bookingButton(styles.textLink, t.choose, item.id)}
                      </div>
                    </details>
                  ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="experience"
          className={styles.experienceWrap}
          aria-labelledby="experience-title"
        >
          <div className={styles.container}>
            <div className={styles.experience}>
              <figure className={styles.experienceFigure}>
                <Image
                  src="/images/banyan/banyan-suite.webp"
                  alt={
                    locale === "th"
                      ? "แนวคิดสวนต้นไทรร่มรื่นและวัสดุธรรมชาติ"
                      : "Concept of a sheltered banyan garden, natural stone, and warm timber"
                  }
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
                <figcaption>{t.experienceNote}</figcaption>
              </figure>
              <div className={styles.experienceCopy}>
                <p className={styles.eyebrowLight}>{t.nav[2]}</p>
                <h2 id="experience-title">
                  {t.experienceHeading[0]}
                  <br />
                  {t.experienceHeading[1]}
                </h2>
                <p>{t.experienceBody}</p>
                {bookingButton(styles.lightButton, t.experienceLink)}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.faqSection} aria-labelledby="faq-title">
          <div className={styles.container}>
            <div className={styles.faq}>
              <div>
                <p className={styles.eyebrow}>{locale === "th" ? "คำถามที่พบบ่อย" : "Questions"}</p>
                <h2 id="faq-title">{t.faqHeading}</h2>
              </div>
              <div className={styles.faqList}>
                {t.faqs.map(([question, answer]) => (
                  <details key={question}>
                    <summary>
                      <span>{question}</span>
                      <span className={styles.faqPlus} aria-hidden="true">+</span>
                    </summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="visit"
          className={styles.visitWrap}
          aria-labelledby="visit-title"
        >
          <div className={styles.container}>
            <div className={styles.visit}>
              <div className={styles.visitCopy}>
                <p className={styles.eyebrow}>{t.address}</p>
                <h2 id="visit-title">
                  {t.visitHeading[0]}
                  <br />
                  {t.visitHeading[1]}
                </h2>
                <p className={styles.visitBody}>{t.visitBody}</p>
                <div className={styles.visitActions}>
                  {bookingButton(styles.primary)}
                  <Link className={styles.textLink} href={`/${locale}/careers`}>
                    <span>{locale === "th" ? "ร่วมงานกับทีมของเรา" : "Join our team"}</span>
                    <Arrow />
                  </Link>
                </div>
                <p className={styles.addressNote}>{t.addressNote}</p>
              </div>
              <BanyanMark className={styles.visitTree} />
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footerWrap}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <a href={`/${locale}`} className={styles.footerLogo}>
                <BanyanMark className={styles.footerMark} />
                <span>Banyan Spa</span>
              </a>
              <p>{t.footerLine}</p>
            </div>

            <div className={styles.footerCol}>
              <h3>{locale === "th" ? "สำรวจ" : "Explore"}</h3>
              <ul>
                {t.nav.map((label, index) => (
                  <li key={label}>
                    <a href={`#${anchors[index]}`}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.footerCol}>
              <h3>{locale === "th" ? "การจองและทีมงาน" : "Booking & Team"}</h3>
              <ul>
                <li>
                  <Link href={`/${locale}/book`} prefetch={false}>
                    {t.book}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/careers`}>
                    {locale === "th" ? "ร่วมงานกับเรา" : "Careers"}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/login`}>{t.staff}</Link>
                </li>
              </ul>
            </div>

            <div className={styles.footerCol}>
              <h3>{locale === "th" ? "ภาษา" : "Language"}</h3>
              <ul>
                <li>
                  <Link href="/en" prefetch={false} lang="en">
                    English
                  </Link>
                </li>
                <li>
                  <Link href="/th" prefetch={false} lang="th">
                    ภาษาไทย
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>
              © {new Date().getFullYear()} Banyan Spa. {t.rights}
            </span>
            <span>{t.preview}</span>
            <a
              className={styles.backTop}
              href="#main"
              aria-label={locale === "th" ? "กลับด้านบน" : "Back to top"}
            >
              ↑
            </a>
          </div>
        </div>
      </footer>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="booking-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className={styles.dialogInner}>
          <button
            type="button"
            className={styles.dialogClose}
            onClick={() => dialog.current?.close()}
            aria-label={t.close}
          >
            ×
          </button>
          <BanyanMark className={styles.dialogMark} />
          <h2 id="booking-title">{review ? t.summaryTitle : t.bookingTitle}</h2>
          {!review ? (
            <>
              <p>{t.bookingIntro}</p>
              <form onSubmit={reviewVisit}>
                <label>
                  <span>{t.treatmentLabel}</span>
                  <select
                    value={selected}
                    onChange={(event) => setSelected(event.target.value)}
                  >
                    {treatments.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name[locale]} — {item.minutes} {t.minutes} —{" "}
                        {currency(item.price)}
                      </option>
                    ))}
                  </select>
                </label>
                <div className={styles.formRow}>
                  <label>
                    <span>{t.dateLabel}</span>
                    <input
                      type="date"
                      min={today}
                      required
                      value={date}
                      onChange={(event) => setDate(event.target.value)}
                    />
                  </label>
                  <label>
                    <span>{t.timeLabel}</span>
                    <select
                      value={period}
                      onChange={(event) => setPeriod(event.target.value)}
                    >
                      {t.periods.map((item, index) => (
                        <option key={item} value={index}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <button type="submit" className={styles.primary}>
                  <span>{t.review}</span>
                  <Arrow />
                </button>
              </form>
            </>
          ) : (
            <div className={styles.summary}>
              <div className={styles.summaryCard}>
                <h3>{treatment.name[locale]}</h3>
                <p>
                  {treatment.minutes} {t.minutes} · {currency(treatment.price)}
                </p>
                <p>
                  {date} · {t.periods[Number(period)]}
                </p>
              </div>
              <p>{t.summaryNote}</p>
              <button type="button" className={styles.primary} onClick={copyVisit}>
                <span>{t.copy}</span>
                <Arrow />
              </button>
              <p role="status" className={styles.copyStatus}>
                {copyStatus}
              </p>
              <button
                type="button"
                className={styles.textLink}
                onClick={() => setReview(false)}
              >
                {t.edit}
              </button>
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}
