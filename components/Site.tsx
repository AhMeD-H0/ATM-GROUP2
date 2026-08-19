"use client";

import { useEffect, useState, useRef } from "react";
import { content, type Locale, type PageName } from "@/lib/content";
import {
  BadgeCheck,
  Cable,
  ChartNoAxesCombined,
  Database,
  Globe2,
  Landmark,
  Lightbulb,
  LockKeyhole,
  Network,
  PanelsTopLeft,
  ShieldCheck,
  UsersRound,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

const routes: PageName[] = [
  "home",
  "about",
  "services",
  "security",
  "industries",
  "contact",
];
const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/atm-group/",
    Icon: Linkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/ATMGroupEgypt",
    Icon: Facebook,
  },
  {
    label: "Twitter",
    href: "https://x.com/ATM_Group_Eg",
    Icon: Twitter,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/atm.egy/",
    Icon: Instagram,
  },
];
function SocialLinks({
  locale,
  className,
}: {
  locale: Locale;
  className: string;
}) {
  return (
    <div
      className={className}
      aria-label={
        locale === "ar" ? "روابط التواصل الاجتماعي" : "Social media links"
      }
    >
      {socialLinks.map(({ label, href: socialHref, Icon }) => (
        <a
          key={label}
          href={socialHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
        >
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
const serviceIcons = [
  Network,
  ChartNoAxesCombined,
  ShieldCheck,
  PanelsTopLeft,
  Database,
  Globe2,
];
const quickServiceIcons = [Cable, Lightbulb, LockKeyhole];
const pillarIcons = [UsersRound, Landmark, BadgeCheck];
const servicePhotos = [
  "Service card Infrastructure",
  "Service card Digital Consulting",
  "Service card Information Security",
  "Service card Application Development",
  "Service card Data Management",
  "Service card Web Development",
];
const aiIcons = [
  "plate",
  "face",
  "object",
  "helmet",
  "traffic",
  "crowd",
  "queue",
  "heatmap",
];
const partnerLogos = [
  "cisco",
  "ibm",
  "fujitsu",
  "lenovo",
  "microsoft",
  "symantec",
  "palo-alto",
  "dell-emc",
  "avio",
  "aruba",
  "oracle",
  "fortinet",
];
const publicClientLogos = [
  { logo: "ministry-health", nameIndex: 0 },
  { logo: "national-guard", nameIndex: 1 },
  { logo: "sami", nameIndex: 2 },
  { logo: "ministry-defense", nameIndex: 3 },
  { logo: "human-resources", nameIndex: 4 },
];
const privateClientLogos = [
  { logo: "2xl", nameIndex: 0 },
  { logo: "future-lifestyle", nameIndex: 15 },
  { logo: "interior-square", nameIndex: 10 },
  { logo: "daman", nameIndex: 7 },
  { logo: "mist-beauty", nameIndex: 14 },
  { logo: "marwa-rabah", nameIndex: 11 },
  { logo: "yalla-dealz", nameIndex: 4 },
];

function href(locale: Locale, page: PageName) {
  return page === "home" ? `/${locale}` : `/${locale}/${page}`;
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <span>✓</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({
  eyebrow,
  title,
  light = false,
  center = false,
}: {
  eyebrow: string;
  title: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div
      className={`section-title ${light ? "section-title--light" : ""} ${center ? "section-title--center" : ""}`}
    >
      <span className="eyebrow">
        <i />
        {eyebrow}
      </span>
      <h2>{title}</h2>
    </div>
  );
}

function Header({ locale, page }: { locale: Locale; page: PageName }) {
  const c = content[locale];
  const other: Locale = locale === "en" ? "ar" : "en";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const headerHeight =
        document.querySelector<HTMLElement>(".header")?.offsetHeight ?? 82;

      // نفس منطق الـPage Source:
      // ارتفاع الـNavbar + 200px
      setScrolled(window.scrollY >= headerHeight + 200);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div className={`masthead ${page === "home" ? "masthead--overlay" : ""}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__group">
            <a href={`mailto:${c.contact.email}`}>✉ {c.contact.email}</a>
            <a href={`tel:${c.contact.phone.replace(/\s/g, "")}`}>
              ☎ {c.contact.phone}
            </a>
          </div>
          <span>{c.labels.egyptSaudi}</span>
        </div>
      </div>
      <div className="header-holder">
        <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
          <div className="container nav">
            <a
              className="brand"
              href={href(locale, "home")}
              aria-label="ATM Group home"
            >
              <img src="/assets/atm-logo.png" alt="ATM Group" />
            </a>
            <nav
              className={`nav__links ${open ? "is-open" : ""}`}
              aria-label="Primary navigation"
            >
              {routes.map((route) => (
                <a
                  key={route}
                  className={page === route ? "active" : ""}
                  href={href(locale, route)}
                  onClick={() => setOpen(false)}
                >
                  {c.nav[route]}
                </a>
              ))}
            </nav>
            <div className="nav__actions">
              <a className="language" href={href(other, page)}>
                {c.languageName}
              </a>
              <a className="nav-cta" href={href(locale, "contact")}>
                {c.labels.getInTouch}
                <Arrow />
              </a>
              <button
                className="menu-button"
                type="button"
                aria-label={open ? c.labels.close : c.labels.menu}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </header>
      </div>{" "}
    </div>
  );
}

function Footer({ locale }: { locale: Locale }) {
  const c = content[locale];
  const phoneLink = c.contact.phone.replace(/\s/g, "");

  return (
    <footer className="template-footer">
      <div className="container template-footer__top">
        <div className="template-footer__statement">
          <h2>
            {locale === "ar"
              ? "لدينا أكثر من 16 عامًا من الخبرة."
              : "We have 16+ years experience."}
          </h2>

          <span aria-hidden="true" />

          <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a>
        </div>

        <a
          className="template-footer__logo"
          href={href(locale, "home")}
          aria-label="ATM Group home"
        >
          <img src="/assets/atm-logo.png" alt="ATM Group" />
        </a>
      </div>

      <div className="container template-footer__middle">
        {c.locations.map((location) => (
          <div className="template-footer__location" key={location.title}>
            <h3>{location.title}</h3>
            <p>{location.address}</p>
          </div>
        ))}

        <div className="template-footer__contact">
          <a
            className="template-footer__email"
            href={`mailto:${c.contact.email}`}
          >
            {c.contact.email}
          </a>

          <a className="template-footer__phone" href={`tel:${phoneLink}`}>
            {c.contact.phone}
          </a>

          <SocialLinks locale={locale} className="template-footer__socials" />
        </div>
      </div>

      <div className="template-footer__border">
        <div className="container template-footer__bottom">
          <nav
            className="template-footer__navigation"
            aria-label={locale === "ar" ? "روابط الفوتر" : "Footer navigation"}
          >
            <a href={href(locale, "about")}>{c.nav.about}</a>
            <a href={href(locale, "services")}>{c.nav.services}</a>
            <a href={href(locale, "security")}>{c.nav.security}</a>
            <a href={href(locale, "industries")}>{c.nav.industries}</a>
            <a href={href(locale, "contact")}>{c.nav.contact}</a>
          </nav>

          <p>
            © 2026 ATM Group.{" "}
            {locale === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}

function Hero({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <section className="hero">
      <img
        className="hero__image"
        src="/assets/HOM-HERO-NEW.png"
        alt="ATM Group enterprise technology operations"
      />
      <div className="hero__mesh" />
      <div className="hero__lines" />
      <div className="container hero__content">
        <span className="hero__eyebrow">{c.hero.eyebrow}</span>
        <h1>{c.hero.title}</h1>
        <p>{c.hero.text}</p>
        <div className="hero__buttons">
          <a className="button button--primary" href={href(locale, "services")}>
            {c.hero.primary}
            <Arrow />
          </a>
          <a className="button button--ghost" href={href(locale, "contact")}>
            {c.hero.secondary}
          </a>
        </div>
      </div>
      <div className="hero__badge">
        <strong>16</strong>
        <span>{c.labels.experience}</span>
      </div>
    </section>
  );
}

function ServiceCards({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  const c = content[locale];
  return (
    <div className={`service-grid ${compact ? "service-grid--compact" : ""}`}>
      {c.services.map((service, index) => {
        const Icon = serviceIcons[index];
        return (
          <article
            className="service-card blue-curtain-card reveal"
            key={service.title}
          >
            <div className="service-card__photo">
              <img src={`/assets/${servicePhotos[index]}.jpg`} alt="" />
            </div>
            <div className="service-card__body">
              <div className="service-card__top">
                <span className="line-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span>0{index + 1}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a
                href={href(locale, index === 2 ? "security" : "services")}
                aria-label={`${c.labels.readMore}: ${service.title}`}
              >
                <Arrow />
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function AnimatedCounter({
  end,
  suffix = "",
  duration = 1800,
}: {
  end: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    let animationFrame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();

        const startTime = performance.now();

        const animate = (currentTime: number) => {
          const progress = Math.min((currentTime - startTime) / duration, 1);

          const easedProgress = 1 - Math.pow(1 - progress, 3);

          setCount(Math.round(end * easedProgress));

          if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
          }
        };

        animationFrame = requestAnimationFrame(animate);
      },
      {
        threshold: 0.35,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [end, duration]);

  return (
    <strong ref={ref}>
      {count}
      {suffix}
    </strong>
  );
}

function HomeServicesCarousel({ locale }: { locale: Locale }) {
  const c = content[locale];
  const [active, setActive] = useState(1);
  const total = c.services.length;
  const at = (offset: number) => (active + offset + total) % total;
  const move = (direction: number) =>
    setActive((current) => (current + direction + total) % total);
  const slides = [
    { index: at(-1), position: "previous" },
    { index: active, position: "active" },
    { index: at(1), position: "next" },
  ];

  return (
    <section
      id="home-services"
      className="home-service-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={c.labels.servicesTitle}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(locale === "ar" ? 1 : -1);
        if (event.key === "ArrowRight") move(locale === "ar" ? -1 : 1);
      }}
    >
      <div className="home-service-carousel__viewport">
        <div className="home-service-carousel__track" key={active}>
          {slides.map(({ index, position }) => {
            const service = c.services[index];
            return (
              <article
                className={`home-service-slide home-service-slide--${position}`}
                key={`${position}-${service.title}`}
                aria-hidden={position !== "active"}
              >
                <img src={`/assets/${servicePhotos[index]}.jpg`} alt="" />
                <div className="home-service-slide__overlay" />
                <div className="home-service-slide__panel">
                  <span className="home-service-slide__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a
                    href={href(locale, index === 2 ? "security" : "services")}
                    tabIndex={position === "active" ? 0 : -1}
                  >
                    {c.labels.readMore}
                    <Arrow />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="home-service-carousel__controls" dir="ltr">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label={locale === "ar" ? "الخدمة السابقة" : "Previous service"}
        >
          ←
        </button>
        <span>
          <b>{String(active + 1).padStart(2, "0")}</b> /{" "}
          {String(total).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label={locale === "ar" ? "الخدمة التالية" : "Next service"}
        >
          →
        </button>
      </div>
    </section>
  );
}

function Stats({ locale, dark = false }: { locale: Locale; dark?: boolean }) {
  const c = content[locale];

  const items = [
    {
      value: 16,
      label: c.labels.experience,
      text: c.why.pillars[2].text,
    },
    {
      value: 236,
      label: c.labels.projects,
      text: c.why.pillars[0].text,
    },
    {
      value: 2,
      label: c.labels.locations,
      text: c.labels.egyptSaudi,
    },
  ];

  return (
    <section className={`stats ${dark ? "stats--dark" : ""}`}>
      <div className="container stats__inner">
        {items.map((item) => (
          <article className="stat" key={item.label}>
            <div className="stat__number">
              <AnimatedCounter end={item.value} />

              <sup>+</sup>
            </div>

            <p>
              <b>{item.label}.</b> {item.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Partners({ locale }: { locale: Locale }) {
  const c = content[locale];
  const [partnerPage, setPartnerPage] = useState(0);
  const pageSize = 5;
  const pageCount = Math.ceil(partnerLogos.length / pageSize);
  const pageLogos = Array.from(
    { length: pageSize },
    (_, i) => partnerLogos[(partnerPage * pageSize + i) % partnerLogos.length],
  );
  const partnerCopy =
    locale === "ar"
      ? {
          title: "تقنيات عالمية بخبرة محلية.",
          text: "نتعاون مع أبرز مزودي التكنولوجيا لتصميم حلول موثوقة وتكاملها ودعمها للمؤسسات في مصر والمملكة العربية السعودية.",
        }
      : {
          title: "Global technology. Local expertise.",
          text: "We work with leading technology vendors to design, integrate, and support reliable solutions for organizations across Egypt and Saudi Arabia.",
        };
  const move = (direction: number) =>
    setPartnerPage((current) => (current + direction + pageCount) % pageCount);
  return (
    <section className="partners-showcase" aria-label={c.labels.partners}>
      <div className="partners-map" aria-hidden="true" />
      <div className="container partners-showcase__intro">
        <div className="partners-rating">
          <div className="partners-rating__mark">
            <img src="/assets/atm-logo.png" alt="ATM Group" />
          </div>
          <div className="partners-rating__arrows">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label={
                locale === "ar" ? "الشريحة السابقة" : "Previous slide"
              }
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label={locale === "ar" ? "الشريحة التالية" : "Next slide"}
            >
              →
            </button>
          </div>
        </div>
        <div className="partners-quote">
          <span>{c.labels.partners}</span>
          <h2>{partnerCopy.title}</h2>
          <p>{partnerCopy.text}</p>
        </div>
      </div>
      <div className="container partner-carousel" aria-live="polite">
        <div className="partner-track" key={`logos-${partnerPage}`}>
          {pageLogos.map((logo) => (
            <div className="partner-logo" key={logo}>
              <img
                src={`/assets/partners-dark/${logo}.png`}
                alt={logo.replaceAll("-", " ")}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ImageCollage({
  primary = "about",
  secondary = "security",
  locale,
}: {
  primary?: string;
  secondary?: string;
  locale: Locale;
}) {
  const c = content[locale];
  return (
    <div className="image-collage reveal">
      <img
        className="image-collage__main"
        src={`/assets/${primary}.jpg`}
        alt="ATM Group technology team"
      />
      <img
        className="image-collage__small"
        src={`/assets/${secondary}.jpg`}
        alt=""
      />
      <div className="experience-badge">
        <strong>16</strong>
        <span>{c.labels.experience}</span>
      </div>
    </div>
  );
}

function Process({ locale }: { locale: Locale }) {
  const c = content[locale];
  const images = [
    "Discovery",
    "Competitor Analysis",
    "Audience Research",
    "Building a Strategy",
  ];
  return (
    <section className="section process">
      <div className="container">
        <SectionTitle
          center
          eyebrow={c.labels.strategy}
          title={c.strategy.title}
        />
        <p className="section-intro section-intro--center">{c.strategy.text}</p>
        <div className="process-grid">
          {c.strategy.steps.map((step, i) => (
            <article className="process-card reveal" key={step.n}>
              <div className="process-card__image">
                <img src={`/assets/${images[i]}.jpg`} alt="" />
                <span>{step.n}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Leaders({ locale }: { locale: Locale }) {
  const c = content[locale];

  return (
    <section className="section leaders">
      <div className="container">
        <SectionTitle
          center
          eyebrow={c.labels.leadership}
          title={c.labels.leadership}
        />

        <div className="leader-grid">
          {c.leaders.map((leader, i) => (
            <article className="leader-card reveal" key={leader.name}>
              <span className="leader-card__number">
                {i + 1}
              </span>

              <div className="leader-card__content">
                <h3>{leader.name}</h3>
                <strong>{leader.role}</strong>
                <p>{leader.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ locale }: { locale: Locale }) {
  const testimonials =
    locale === "ar"
      ? [
          {
            quote:
              "بدأ الفريق بفهم بيئة العمل والأنظمة الموجودة قبل اقتراح أي تغيير. التنفيذ كان منظمًا، والتواصل ظل واضحًا من بداية المشروع وحتى التسليم.",
            name: "مدير تقنية المعلومات",
            role: "جهة حكومية",
            initials: "IT",
          },
          {
            quote:
              "أكثر ما قدّرناه هو وجود فريق واحد مسؤول عن البنية التحتية والأمن والدعم. هذا اختصر وقت التنسيق وساعدنا على اتخاذ القرارات بشكل أسرع.",
            name: "مدير العمليات",
            role: "شركة من القطاع الخاص",
            initials: "OP",
          },
          {
            quote:
              "الحل تم تنفيذه بما يتناسب مع طريقة عملنا، وليس كمنتج جاهز مفروض علينا. وبعد التشغيل، استمر الدعم بنفس مستوى الاهتمام الذي بدأ به المشروع.",
            name: "مدير التحول الرقمي",
            role: "مؤسسة إقليمية",
            initials: "DX",
          },
        ]
      : [
          {
            quote:
              "The team took time to understand our existing environment before recommending any change. Delivery was structured, and communication stayed clear from kickoff through handover.",
            name: "IT Director",
            role: "Government organization",
            initials: "IT",
          },
          {
            quote:
              "What we valued most was having one accountable team across infrastructure, security, and support. It reduced coordination time and helped us make decisions faster.",
            name: "Operations Director",
            role: "Private-sector company",
            initials: "OP",
          },
          {
            quote:
              "The solution was shaped around how our teams actually work, rather than forcing us into a standard package. Support after go-live carried the same attention as the project itself.",
            name: "Digital Transformation Lead",
            role: "Regional organization",
            initials: "DX",
          },
        ];
  const metrics =
    locale === "ar"
      ? [
          { value: 1, suffix: "K+", label: "العملاء" },
          { value: 50, suffix: "+", label: "الموظفين" },
          { value: 12, suffix: "+", label: "شريكًا تقنيًا" },
          { value: 2, suffix: "", label: "سوقان إقليميان" },
        ]
      : [
          { value: 1, suffix: "K+", label: "Customers" },
          { value: 50, suffix: "+", label: "Employees" },
          { value: 12, suffix: "+", label: "Technology Partners" },
          { value: 2, suffix: "", label: "Regional Markets" },
        ];
  return (
    <div className="testimonials-block">
      <section
        className="testimonials"
        aria-roledescription="carousel"
        aria-label={locale === "ar" ? "آراء العملاء" : "Client perspectives"}
      >
        {testimonials.map((item, index) => (
          <input
            className={`testimonial-control testimonial-control--${index}`}
            type="radio"
            name={`testimonial-${locale}`}
            id={`testimonial-${locale}-${index}`}
            defaultChecked={index === 0}
            key={`control-${item.initials}`}
          />
        ))}
        <div
          className="testimonials__mesh testimonials__mesh--top"
          aria-hidden="true"
        />
        <div
          className="testimonials__mesh testimonials__mesh--bottom"
          aria-hidden="true"
        />
        <div className="container testimonials__inner">
          <div className="testimonials__heading">
            <span>{locale === "ar" ? "آراء العملاء" : "Testimonials"}</span>
            <h2>
              {locale === "ar" ? "ماذا يقول عملاؤنا" : "What Our Clients Say"}
            </h2>
          </div>
          <div className="testimonial-carousel">
            {testimonials.map((item, index) => (
              <div
                className={`testimonial-slide testimonial-slide--${index}`}
                key={`${locale}-${item.name}`}
              >
                <label
                  htmlFor={`testimonial-${locale}-${(index + testimonials.length - 1) % testimonials.length}`}
                  role="button"
                  tabIndex={0}
                  aria-label={
                    locale === "ar" ? "الرأي السابق" : "Previous testimonial"
                  }
                >
                  ←
                </label>
                <article className="testimonial-item">
                  <div className="testimonial-avatar" aria-hidden="true">
                    {item.initials}
                  </div>
                  <blockquote>“{item.quote}”</blockquote>
                  <h3>{item.name}</h3>
                  <p>{item.role}</p>
                  <span className="testimonial-quote" aria-hidden="true">
                    “
                  </span>
                </article>
                <label
                  htmlFor={`testimonial-${locale}-${(index + 1) % testimonials.length}`}
                  role="button"
                  tabIndex={0}
                  aria-label={
                    locale === "ar" ? "الرأي التالي" : "Next testimonial"
                  }
                >
                  →
                </label>
              </div>
            ))}
          </div>
          <div
            className="testimonial-dots"
            aria-label={locale === "ar" ? "اختيار رأي" : "Choose testimonial"}
          >
            {testimonials.map((testimonial, index) => (
              <label
                htmlFor={`testimonial-${locale}-${index}`}
                key={testimonial.initials}
                aria-label={`${locale === "ar" ? "الرأي" : "Testimonial"} ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
      <section
        className="testimonial-metrics-section"
        aria-label={locale === "ar" ? "أرقام عن الشركة" : "Company figures"}
      >
        <div className="container testimonial-metrics">
          {metrics.map((metric, index) => (
            <article
              className="testimonial-metric"
              key={metric.label}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <AnimatedCounter end={metric.value} suffix={metric.suffix} />
              <span>{metric.label}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Team({ locale }: { locale: Locale }) {
  const c = content[locale];
  const team = [
    {
      image: "/assets/team/tamer-ismail.jpg",
      name: c.leaders[0].name,
      role: c.leaders[0].role,
    },
    {
      image: "/assets/team/mohamed-sayed.jpg",
      name: c.leaders[1].name,
      role: c.leaders[1].role,
    },
  ];
  const teamTitle =
    locale === "ar" ? "قيادتنا التنفيذية" : "Our Executive Leadership";
  const teamEyebrow = locale === "ar" ? "القيادة" : "Leadership";
  return (
    <section className="section team-section">
      <div className="container">
        <SectionTitle center eyebrow={teamEyebrow} title={teamTitle} />
        <div className="team-grid">
          {team.map((member, i) => (
            <article className="team-card reveal" key={`${member.name}-${i}`}>
              {/* <div className="team-card__photo">
                <img src={member.image} alt={member.name} />
              </div> */}
              <div className="team-card__body">
                <h3>{member.name}</h3>
                {member.role && <p>{member.role}</p>}
                <div className="team-card__social" aria-hidden="true">
                  <span>f</span>
                  <span>𝕏</span>
                  <span>▶</span>
                  <span>◎</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function VideoBand({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <section className="video-band">
      <img src="/assets/hero.jpg" alt="ATM Group technology operations" />
      <div className="video-band__overlay" />
      <div className="container video-band__content">
        <span className="play-button" aria-hidden="true">
          <span>▶</span>
        </span>
        <div>
          <span>{c.hero.eyebrow}</span>
          <h2>{c.contact.title}</h2>
          <p>{c.contact.text}</p>
        </div>
      </div>
    </section>
  );
}

function ContactBand({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <section className="contact-band">
      <div className="container contact-band__inner">
        <div>
          <span>{c.labels.getInTouch}</span>
          <h2>{c.contact.title}</h2>
          <p>{c.contact.text}</p>
        </div>
        <a
          className="round-link"
          href={`mailto:${c.contact.email}`}
          aria-label={c.labels.emailUs}
        >
          <Arrow />
        </a>
      </div>
    </section>
  );
}

function HomeContact({ locale }: { locale: Locale }) {
  const c = content[locale];
  const phoneLink = c.contact.phone.replace(/\s/g, "");

  return (
    <section className="home-contact-template">
      <div className="home-contact-template__video" aria-hidden="true">
        <iframe
  src="https://www.youtube.com/embed/Z4F3AXvrLKo?autoplay=1&mute=1&controls=0&loop=1&playlist=Z4F3AXvrLKo&playsinline=1&rel=0&disablekb=1&fs=0"
  title="ATM Group cybersecurity background video"
  tabIndex={-1}
  frameBorder="0"
  allow="autoplay; encrypted-media; picture-in-picture"
  referrerPolicy="strict-origin-when-cross-origin"
/>
      </div>

      <div className="container home-contact-template__grid">
        <div className="home-contact-template__empty" aria-hidden="true" />

        <div className="home-contact-template__card reveal">
          <h2>{locale === "ar" ? "تواصل معنا" : "Contact us"}</h2>

          <p>{c.contact.text}</p>

          <ul>
            <li>
              <Mail aria-hidden="true" />

              <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a>
            </li>

            <li>
              <Phone aria-hidden="true" />

              <a href={`tel:${phoneLink}`}>{c.contact.phone}</a>
            </li>

            <li>
              <MapPin aria-hidden="true" />

              <span>{c.locations[0].address}</span>
            </li>
          </ul>

          <SocialLinks
            locale={locale}
            className="home-contact-template__socials"
          />
        </div>
      </div>
    </section>
  );
}

function Home({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <main>
      <Hero locale={locale} />
      <section className="quick-services">
        <div className="container quick-services__grid">
          {c.services.slice(0, 3).map((s, i) => {
            const Icon = quickServiceIcons[i];
            return (
              <a
                className="quick-card blue-curtain-card"
                href={href(locale, i === 2 ? "security" : "services")}
                key={s.title}
              >
                <span className="line-icon">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <span>0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <Arrow />
              </a>
            );
          })}
        </div>
      </section>
      <section className="section about-home">
        <div className="container split">
          <ImageCollage
            primary="Hom_About_main"
            secondary="Home_About_second"
            locale={locale}
          />
          <div className="reveal">
            <SectionTitle eyebrow={c.why.eyebrow} title={c.why.title} />
            <p className="lead">{c.why.paragraphs[0]}</p>
            <div className="pillar-list">
              {c.why.pillars.map((p, i) => {
                const Icon = pillarIcons[i];
                return (
                  <div key={p.title}>
                    <span className="line-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <a className="text-link" href={href(locale, "about")}>
              {c.labels.readMore}
              <Arrow />
            </a>
          </div>
        </div>
      </section>
      <Stats locale={locale} />
      <HomeServicesCarousel locale={locale} />
      <section className="section security-feature">
        <div className="container split split--reverse">
          <div className="reveal">
            <SectionTitle
              eyebrow={c.labels.security}
              title={c.security.title}
            />
            <p className="lead">{c.security.text}</p>
            <div className="two-checks">
              <CheckList items={c.security.assessment.slice(0, 3)} />
              <CheckList items={c.security.protection.slice(0, 3)} />
            </div>
            <a className="button button--dark" href={href(locale, "security")}>
              {c.labels.readMore}
              <Arrow />
            </a>
          </div>
          <div className="photo-feature reveal">
            <img
              src="/assets/security.jpg"
              alt="Enterprise cyber security operations"
            />
            <div>
              <strong>24/7</strong>
              <span>{c.labels.protection}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="ai-feature">
        <img
          src="/assets/AI Vision full-width.jpg"
          alt="AI-powered computer vision"
        />
        <div className="ai-feature__shade" />
        <div className="container ai-feature__content">
          <div>
            <span className="eyebrow eyebrow--light">
              <i />
              {c.labels.ai}
            </span>
            <h2>{c.ai.title}</h2>
            <p>{c.ai.text}</p>
            <a
              className="button button--primary"
              href={href(locale, "services")}
            >
              {c.labels.readMore}
              <Arrow />
            </a>
          </div>
          <div className="ai-grid">
            {c.ai.items.map((item, i) => (
              <div key={item}>
                <img src={`/assets/ai-icons/${aiIcons[i]}.png`} alt="" />
                <span>0{i + 1}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Process locale={locale} />
      <Partners locale={locale} />
      <section className="section sectors-home">
        <div className="container split">
          <div className="sector-photo reveal">
            <img
              src="/assets/Who we serve.jpg"
              alt="Enterprise technology infrastructure"
            />
            <span>{c.labels.egyptSaudi}</span>
          </div>
          <div className="reveal">
            <SectionTitle eyebrow={c.labels.sectors} title={c.labels.sectors} />
            <p className="lead">{c.sectors.text}</p>
            <div className="sector-grid">
              {c.sectors.items.map((item, i) => (
                <div className="blue-curtain-card" key={item}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <strong>{item}</strong>
                </div>
              ))}
            </div>
            <a className="text-link" href={href(locale, "industries")}>
              {c.labels.readMore}
              <Arrow />
            </a>
          </div>
        </div>
      </section>
      <Team locale={locale} />
      <HomeContact locale={locale} />{" "}
    </main>
  );
}

const pageImages: Partial<Record<PageName, string>> = {
  about: "about2",
  services: "hardware",
  security: "security",
  industries: "ai",
  contact: "hero",
};
function PageHero({ locale, page }: { locale: Locale; page: PageName }) {
  const c = content[locale];
  return (
    <section className="page-hero">
      <img src={`/assets/${pageImages[page] || "hero"}.jpg`} alt="" />
      <div className="page-hero__shade" />
      <div className="container">
        <span>{c.labels.egyptSaudi}</span>
        <h1>{c.nav[page]}</h1>
        <p>
          <a href={href(locale, "home")}>{c.labels.home}</a>
          <i>/</i>
          {c.nav[page]}
        </p>
      </div>
    </section>
  );
}

function AboutPage({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <>
      <section className="section">
        <div className="container split">
          <div className="reveal">
            <SectionTitle eyebrow={c.who.eyebrow} title={c.who.title} />
            {c.who.paragraphs.map((p) => (
              <p className="lead" key={p}>
                {p}
              </p>
            ))}
            <div className="mission-list">
              <article>
                <span>01</span>
                <div>
                  <h3>{locale === "ar" ? "رسالتنا" : "Our Mission"}</h3>
                  <p>{c.vision.mission}</p>
                </div>
              </article>
              <article>
                <span>02</span>
                <div>
                  <h3>{locale === "ar" ? "رؤيتنا" : "Our Vision"}</h3>
                  <p>{c.vision.vision}</p>
                </div>
              </article>
            </div>
          </div>
          <ImageCollage primary="who we are" secondary="who we are2" locale={locale} />
        </div>
      </section>
      <section className="about-dark">
        <div className="about-dark__photo">
          <img src="/assets/principle.jpg" alt="ATM Group technology consultants" />
        </div>
        <div className="about-dark__content">
          <SectionTitle
            light
            eyebrow={c.labels.values}
            title={c.labels.values}
          />
          <div className="about-dark__pillars about-dark__pillars--values">
            {c.values.map((value, i) => (
              <article key={value.title}>
                <img src={`/assets/icons/value-${i + 1}.png`} alt="" />
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Testimonials locale={locale} />
      <Leaders locale={locale} />
      {/* <ContactBand locale={locale} /> */}
    </>
  );
}

function ServicesPage({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <>
      <section className="section services-page">
        <div className="container">
          <SectionTitle
            center
            eyebrow={c.labels.whatWeDo}
            title={c.labels.servicesTitle}
          />
          <ServiceCards locale={locale} />
        </div>
      </section>
      <section className="section software-section">
        <div className="container split">
          <div className="software-photos reveal">
            <img
              src="/assets/customsoftware1.jpg"
              alt="Application development team"
            />
            <img
              src="/assets/customsoftware2.jpg"
              alt="Enterprise software operations"
            />
          </div>
          <div className="reveal">
            <SectionTitle
              eyebrow={c.labels.applications}
              title={c.labels.customSoftware}
            />
            <div className="numbered-copy">
              <article>
                <span>01</span>
                <div>
                  <h3>{c.labels.applications}</h3>
                  <p>{c.software.applications}</p>
                </div>
              </article>
              <article>
                <span>02</span>
                <div>
                  <h3>{c.labels.customSoftware}</h3>
                  <p>{c.software.custom}</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section className="ai-feature ai-feature--page">
        <img
          src="/assets/ai.jpg"
          alt="AI computer vision and safety analytics"
        />
        <div className="ai-feature__shade" />
        <div className="container ai-feature__content">
          <div>
            <span className="eyebrow eyebrow--light">
              <i />
              {c.labels.ai}
            </span>
            <h2>{c.ai.title}</h2>
            <p>{c.ai.text}</p>
          </div>
          <div className="ai-grid">
            {c.ai.items.map((item, i) => (
              <div key={item}>
                <img src={`/assets/ai-icons/${aiIcons[i]}.png`} alt="" />
                <span>0{i + 1}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section hardware-section">
        <div className="container split">
          <div className="photo-feature reveal">
            <img
              src="/assets/services-hardware-datacenter.jpg"
              alt="ATM Group technician supporting enterprise data center hardware"
            />
            <div>
              <strong>236</strong>
              <span>{c.labels.projects}</span>
            </div>
          </div>
          <div className="reveal">
            <SectionTitle
              eyebrow={c.labels.hardware}
              title={c.labels.hardware}
            />
            <p className="lead">{c.hardware.text}</p>
            <CheckList items={c.hardware.items} />
          </div>
        </div>
      </section>
      <section className="section marketing-feature">
        <div className="container">
          <SectionTitle
            center
            eyebrow={c.labels.marketing}
            title={`${c.labels.marketing} & ${c.labels.branding}`}
          />
          <div className="marketing-grid">
            <article>
              <img
                src="/assets/services-marketing-strategy.jpg"
                alt="Marketing team developing a data-driven campaign strategy"
              />
              <div>
                <span>01</span>
                <h3>{c.labels.marketing}</h3>
                <p>{c.marketing.marketing}</p>
              </div>
            </article>
            <article>
              <img
                src="/assets/services-branding-moodboard.jpg"
                alt="Brand identity moodboard with typography and color palette"
              />
              <div>
                <span>02</span>
                <h3>{c.labels.branding}</h3>
                <p>{c.marketing.branding}</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      {/* <VideoBand locale={locale} /> */}
      {/* <ContactBand locale={locale} /> */}
    </>
  );
}

// function SecurityPage({ locale }: { locale: Locale }) {
//   const c = content[locale];
//   return (
//     <>
//       <section className="section">
//         <div className="container split split--reverse">
//           <div className="reveal">
//             <SectionTitle
//               eyebrow={c.labels.security}
//               title={c.security.title}
//             />
//             <p className="lead">{c.security.text}</p>
//             <a className="button button--dark" href={href(locale, "contact")}>
//               {c.labels.getInTouch}
//               <Arrow />
//             </a>
//           </div>
//           <ImageCollage primary="sec&com" secondary="sec2" locale={locale} />
//         </div>
//       </section>
//       <section className="section security-lists">
//         <div className="container two-panels">
//           <article className="reveal">
//             <span>01</span>
//             <span className="line-icon">
//               <ShieldCheck aria-hidden="true" />
//             </span>
//             <h2>{c.labels.assessment}</h2>
//             <CheckList items={c.security.assessment} />
//           </article>
//           <article className="reveal">
//             <span>02</span>
//             <span className="line-icon">
//               <Network aria-hidden="true" />
//             </span>
//             <h2>{c.labels.protection}</h2>
//             <CheckList items={c.security.protection} />
//           </article>
//         </div>
//       </section>
//       {/* <VideoBand locale={locale} />
//       <ContactBand locale={locale} /> */}
//     </>
//   );
// }
function SecurityPage({ locale }: { locale: Locale }) {
  const c = content[locale];

  const capabilities = [
    {
      number: "01",
      title: c.labels.assessment,
      Icon: ShieldCheck,
      items: c.security.assessment,
    },
    {
      number: "02",
      title: c.labels.protection,
      Icon: Network,
      items: c.security.protection,
    },
  ];

  return (
    <>
      <section className="section security-cyber">
        <div className="security-cyber__mesh" aria-hidden="true" />

        <div className="container security-cyber__intro">
          <div className="security-cyber__copy reveal">
            <SectionTitle
              light
              eyebrow={c.labels.security}
              title={c.security.title}
            />

            <p className="lead">{c.security.text}</p>

            <a
              className="button button--primary"
              href={href(locale, "contact")}
            >
              {c.labels.getInTouch}
              <Arrow />
            </a>
          </div>

          <div className="security-cyber__media reveal">
            <figure className="security-cyber__main-image">
              <img src="/assets/sec&com.jpg" alt="" />
            </figure>

            <figure className="security-cyber__small-image">
              <img src="/assets/sec2.jpg" alt="" />
            </figure>

            <span
              className="security-cyber__angle security-cyber__angle--one"
              aria-hidden="true"
            />

            <span
              className="security-cyber__angle security-cyber__angle--two"
              aria-hidden="true"
            />

            <div className="experience-badge security-cyber__experience">
              <strong>16</strong>
              <span>{c.labels.experience}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section security-capabilities">
        <div className="container security-capabilities__stack">
          {capabilities.map(
            ({ number, title, Icon, items }, index) => (
              <article
                className={`security-capability reveal ${
                  index === 1
                    ? "security-capability--dark"
                    : ""
                }`}
                key={title}
              >
                <span className="security-capability__number">
                  {number}
                </span>

                <span className="line-icon security-capability__icon">
                  <Icon aria-hidden="true" />
                </span>

                <div className="security-capability__content">
                  <h2>{title}</h2>
                  <CheckList items={items} />
                </div>
              </article>
            ),
          )}
        </div>
      </section>
    </>
  );
}

// function ClientsGrid({ locale }: { locale: Locale }) {
//   const c = content[locale];
//   const logoGrid = (
//     logos: { logo: string; nameIndex: number }[],
//     names: string[],
//   ) => (
//     <div className="client-logo-grid">
//       {logos.map(({ logo, nameIndex }) => (
//         <figure
//           className="client-logo-card reveal"
//           key={logo}
//           tabIndex={0}
//           aria-label={names[nameIndex] || "ATM Group client"}
//         >
//           <img
//             src={`/assets/clients/${logo}.png`}
//             alt={names[nameIndex] || "ATM Group client"}
//           />
//           <figcaption>{names[nameIndex]}</figcaption>
//         </figure>
//       ))}
//     </div>
//   );
//   return (
//     <section id="clients" className="section clients-section">
//       <div className="container">
//         <SectionTitle
//           center
//           eyebrow={c.labels.clients}
//           title={c.labels.clients}
//         />
//         <p className="section-intro section-intro--center">{c.clients.intro}</p>
//         <div className="client-group client-group--public">
//           <div className="client-group__title">
//             <span>01</span>
//             <h3>{c.labels.publicSector}</h3>
//           </div>
//           {logoGrid(publicClientLogos, c.clients.government)}
//           <div className="client-name-cloud">
//             {c.clients.government
//               .filter(
//                 (_, i) =>
//                   !publicClientLogos.some((item) => item.nameIndex === i),
//               )
//               .map((name) => (
//                 <span key={name}>{name}</span>
//               ))}
//           </div>
//         </div>
//         <div className="client-group client-group--private">
//           <div className="client-group__title">
//             <span>02</span>
//             <h3>{c.labels.privateSector}</h3>
//           </div>
//           {logoGrid(privateClientLogos, c.clients.private)}
//           <div className="client-name-cloud">
//             {c.clients.private
//               .filter(
//                 (_, i) =>
//                   !privateClientLogos.some((item) => item.nameIndex === i),
//               )
//               .map((name) => (
//                 <span key={name}>{name}</span>
//               ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

function ClientsGrid({ locale }: { locale: Locale }) {
  const c = content[locale];

  const logoRail = (
    logos: { logo: string; nameIndex: number }[],
    names: string[],
    reverse = false,
  ) => (
    <div
      className={`trusted-logo-viewport ${
        reverse ? "trusted-logo-viewport--reverse" : ""
      }`}
    >
      <div className="trusted-logo-track">
        {[0, 1].map((copyIndex) => (
          <div
            className="trusted-logo-group"
            key={copyIndex}
            aria-hidden={copyIndex === 1}
          >
            {logos.map(({ logo, nameIndex }) => (
              <figure
                className="trusted-logo"
                key={`${copyIndex}-${logo}`}
                title={names[nameIndex]}
              >
                <img
                  src={`/assets/clients/${logo}.png`}
                  alt={
                    copyIndex === 0
                      ? names[nameIndex] || "ATM Group client"
                      : ""
                  }
                />

                <figcaption>{names[nameIndex]}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const remainingNames = (
    logos: { logo: string; nameIndex: number }[],
    names: string[],
  ) =>
    names.filter(
      (_, nameIndex) =>
        !logos.some((logo) => logo.nameIndex === nameIndex),
    );

  return (
    <section
      id="clients"
      className="section trusted-clients"
    >
      <div className="container">
        <div className="trusted-clients__heading reveal">
          <span className="eyebrow">
            <i />
            {locale === "ar" ? "موثوق بنا من" : "TRUSTED BY:"}
          </span>

          <h2>{c.labels.clients}</h2>

          <p className="section-intro">
            {c.clients.intro}
          </p>
        </div>
      </div>

      <div className="trusted-client-block">
        <div className="container trusted-client-block__title">
          <span>01</span>
          <h3>{c.labels.publicSector}</h3>
        </div>

        {logoRail(
          publicClientLogos,
          c.clients.government,
        )}

        <div className="container trusted-client-names">
          {remainingNames(
            publicClientLogos,
            c.clients.government,
          ).map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </div>

      <div className="trusted-client-block">
        <div className="container trusted-client-block__title">
          <span>02</span>
          <h3>{c.labels.privateSector}</h3>
        </div>

        {logoRail(
          privateClientLogos,
          c.clients.private,
          true,
        )}

        <div className="container trusted-client-names">
          {remainingNames(
            privateClientLogos,
            c.clients.private,
          ).map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustriesPage({ locale }: { locale: Locale }) {
  const c = content[locale];
  const images = ["industry-government2", "industry-enterprise", "education", "healthcare", "industry2", "transportation"];
  return (
    <>
      <section className="section industries-intro">
        <div className="container">
          <SectionTitle
            center
            eyebrow={c.labels.sectors}
            title={c.labels.sectors}
          />
          <p className="section-intro section-intro--center">
            {c.sectors.text}
          </p>
          <div className="industry-grid">
            {c.sectors.items.map((item, i) => (
              <article className="blue-curtain-card reveal" key={item}>
                <img src={`/assets/${images[i]}.jpg`} alt="" />
                <div>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{item}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ClientsGrid locale={locale} />
      {/* <ContactBand locale={locale} /> */}
    </>
  );
}
function ContactLocations({ locale }: { locale: Locale }) {
  const branches =
    locale === "ar"
      ? [
          {
            title: "المقر الرئيسي",
            address:
              "مركز أكتوبر التجاري، المحور الرئيسي، مدينة السادس من أكتوبر",
            direction: "عرض الاتجاهات",
            href: "https://goo.gl/maps/n1gPLpU9Hi8HmfuZA",
          },
          {
            title: "فرع السعودية",
            address: "حي العليا 11211، الرياض، المملكة العربية السعودية",
            direction: "عرض الاتجاهات",
            href: "https://goo.gl/maps/RNoehtXWCmessX3X6",
          },
        ]
      : [
          {
            title: "HEAD OFFICE",
            address: "October Trade Center Main Axis, 6th October City",
            direction: "Get Direction",
            href: "https://goo.gl/maps/n1gPLpU9Hi8HmfuZA",
          },
          {
            title: "KSA BRANCH",
            address: "11211 Olya Dist, Riyadh, Saudi Arabia",
            direction: "Get Direction",
            href: "https://goo.gl/maps/RNoehtXWCmessX3X6",
          },
        ];

  return (
    <section
      className="contact-locations"
      aria-label={
        locale === "ar" ? "فروع شركة ATM Group" : "ATM Group locations"
      }
    >
      <div className="container contact-locations__grid">
        {branches.map((branch) => (
          <article className="contact-location-card reveal" key={branch.title}>
            <a
              className="contact-location-card__icon"
              href={branch.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={branch.title}
            >
              <MapPin aria-hidden="true" />
            </a>

            <div className="contact-location-card__content">
              <h2>
                <a href={branch.href} target="_blank" rel="noopener noreferrer">
                  {branch.title}
                </a>
              </h2>

              <address>{branch.address}</address>

              <a
                className="contact-location-card__direction"
                href={branch.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {branch.direction}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function ContactPage({ locale }: { locale: Locale }) {
  return (
    <>
      <HomeContact locale={locale} />
      <ContactLocations locale={locale} />
    </>
  );
}

function InnerPage({ locale, page }: { locale: Locale; page: PageName }) {
  const component: Partial<Record<PageName, React.ReactNode>> = {
    about: <AboutPage locale={locale} />,
    services: <ServicesPage locale={locale} />,
    security: <SecurityPage locale={locale} />,
    industries: <IndustriesPage locale={locale} />,
    contact: <ContactPage locale={locale} />,
  };
  //return <main><PageHero locale={locale} page={page} />{component[page]}</main>;
  return (
    <main>
      {page !== "contact" && <PageHero locale={locale} page={page} />}

      {component[page]}
    </main>
  );
}

export default function Site({
  locale,
  page,
}: {
  locale: Locale;
  page: PageName;
}) {
  const safeLocale: Locale = locale === "ar" ? "ar" : "en";
  const safePage: PageName = routes.includes(page) ? page : "home";
  const c = content[safeLocale];
  useEffect(() => {
    document.documentElement.lang = safeLocale;
    document.documentElement.dir = c.dir;
    document.title = `${safePage === "home" ? "ATM Group" : c.nav[safePage] + " | ATM Group"}`;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting && entry.target.classList.add("is-visible"),
        ),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [safeLocale, safePage, c.dir, c.nav]);
  return (
    <div
      dir={c.dir}
      className={`site site--${safeLocale} site--page-${safePage}`}
    >
      <Header locale={safeLocale} page={safePage} />
      {safePage === "home" ? (
        <Home locale={safeLocale} />
      ) : (
        <InnerPage locale={safeLocale} page={safePage} />
      )}
      <Footer locale={safeLocale} />
    </div>
  );
}
