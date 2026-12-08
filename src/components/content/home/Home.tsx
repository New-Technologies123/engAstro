import { memo, useCallback, useEffect } from 'react';
import Styles from './home.module.scss';
import { NEWS_DATA } from '../news/newsData';

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="1em"
      height="1em"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ verticalAlign: '-0.1em' }}
    >
      <path d="M5 15 15 5M6 5h9v9" />
    </svg>
  );
}

const LOGOS = [
  '/images/home/ros.webp',
  '/images/home/gas.webp',
  '/images/home/nnk.webp',
  '/images/home/ink.webp',
  '/images/home/sur.webp',
  '/images/home/tat.webp',
  '/images/home/bel.webp',
  '/images/home/cas.webp',
  '/images/home/luc.webp',
  '/images/home/luc_ysb.webp',
];

const FAQ = [
  {
    question: 'Where can I find technical documentation?',
    answer:
      'Catalogs and technical materials are available in the Documents section. If you cannot find the file you need, contact us to request it.',
    link: '/documents',
    linkText: 'View documents',
  },
  {
    question: 'How do I select equipment for my facility?',
    answer:
      'Describe your process requirements and operating conditions so we can discuss the right equipment configuration for your facility.',
    link: '/contact',
    linkText: 'Send an inquiry',
  },
  {
    question: 'Which regions do you supply?',
    answer:
      'We supply equipment across Russia and the CIS. Delivery arrangements are determined for each project based on the site and logistics requirements.',
    link: '/contact',
    linkText: 'Discuss a project',
  },
  {
    question: 'Can we discuss a custom solution?',
    answer:
      'Yes. Use our Contacts page to describe your facility and equipment requirements so we can begin a technical discussion.',
    link: '/contact',
    linkText: 'Contact us',
  },
];

export const Home = memo(() => {
  const latestNews = NEWS_DATA[0];
  const latestNewsPhoto = latestNews?.photos[0];

  const handleNavigation = useCallback((path: string) => {
    window.location.href = path;
  }, []);

  const handleScrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, []);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(
        `.${Styles.animateOnScroll}`,
      ),
    );

    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) =>
        element.classList.add(Styles.visible),
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add(Styles.visible);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -60px 0px',
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className={Styles.page}>

      {/* HERO */}

      <section className={Styles.hero}>
        <div className={Styles.heroGlow} />

        <div className={Styles.heroGrid}>
          <div
            className={`${Styles.heroContent} ${Styles.animateOnScroll}`}
          >
            <div className={Styles.heroEyebrow}>
              <span className={Styles.liveDot} />
              <span>“New Technologies” EPE LLC</span>
              <i />
            </div>

            <div className={Styles.heroHeading}>
              <h1>
                Engineering
                <br />
                solutions
                <strong>for the oil and gas industry</strong>
              </h1>
            </div>

            <p className={Styles.heroDescription}>
              We design, manufacture and supply equipment for hydrocarbon production, treatment and transportation.
            </p>

            <div className={Styles.heroActions}>
              <button
                type="button"
                className={Styles.primaryButton}
                onClick={() => handleScrollTo('directions')}
              >
                <span>Explore solutions</span>
                <b><ArrowUpRight /></b>
              </button>

              <a className={Styles.heroSecondary} href="/contact">
                Discuss a project <span aria-hidden="true"><ArrowUpRight /></span>
              </a>
            </div>

            <div className={Styles.heroStats}>
              <div>
                <strong>20+</strong>
                <span>years in the industry</span>
              </div>

              <div>
                <strong>80+</strong>
                <span>cities supplied</span>
              </div>

              <div>
                <strong>12+</strong>
                <span>countries</span>
              </div>
            </div>
          </div>

          <div
            className={`${Styles.heroVisual} ${Styles.animateOnScroll}`}
          >
            <div className={Styles.heroImageFrame}>
              <img
                src="/images/home/product.webp"
                alt="Oil and gas equipment"
                className={Styles.heroImage}
              />

              <div className={Styles.heroImageShade} />

              <div className={Styles.heroCoordinates}>
                <span>NT/ 2026</span>
                <span>Ufa / Russia</span>
              </div>

              <div className={Styles.heroImageLabel}>
                <i />
                <span>Technical solutions</span>
              </div>

              <div className={Styles.heroFloatingCard}>
                <span>Full project cycle</span>

                <strong>
                  From requirements
                  <br />
                  to delivery
                </strong>

                <div className={Styles.floatingProgress}>
                  <i />
                </div>

                <small>
                  Design · manufacturing · service
                </small>
              </div>
            </div>
          </div>
        </div>

        <div className={Styles.heroFooter}>
          <span>01</span>

          <div className={Styles.heroFooterLine}>
            <i />
          </div>

          <div>
            <span>ENGINEERING</span>
            <span>MANUFACTURING</span>
            <span>SUPPLY</span>
            <span>SERVICE</span>
          </div>
        </div>
      </section>

      {/* ABOUT */}

      <section
        className={`${Styles.section} ${Styles.aboutSection} ${Styles.animateOnScroll}`}
      >
        <div className={Styles.container}>

          <div className={Styles.sectionTop}>
            <div className={Styles.kicker}>
              <span>02</span>
              <b>About us</b>
            </div>

            <div className={Styles.sectionLine} />
          </div>

          <div className={Styles.aboutLayout}>
            <div>
              <h2 className={Styles.sectionTitle}>
                Technology that delivers
                <em> results.</em>
              </h2>
            </div>

            <div className={Styles.aboutMain}>
              <p className={Styles.aboutLead}>
                “New Technologies” EPE LLC is a Russian engineering company specializing in technical solutions for the oil and gas industry.
              </p>

              <p>
                Our developments include automated group metering skids and well production measurement solutions. We select equipment to meet the requirements of each facility.
              </p>

              <button
                type="button"
                className={Styles.modernButton}
                onClick={() => handleNavigation('/about')}
              >
                <span>More about us</span>
                <b><ArrowUpRight /></b>
              </button>
            </div>
          </div>

          <div className={Styles.aboutBottom}>
            <div className={Styles.aboutSideText}>
              <span>PRACTICAL EXPERIENCE</span>
              <p>
                We work where precision, reliability and predictable results matter.
              </p>
            </div>

            <button
              type="button"
              className={Styles.career}
              onClick={() => handleNavigation('/careers')}
            >
              <div>
                <span>CAREERS</span>
                <strong>
                  Develop solutions
                  <br />
                  with us
                </strong>
              </div>

              <b><ArrowUpRight /></b>
            </button>
          </div>

          <div id="directions" className={Styles.capabilities}>
            <div className={Styles.capabilitiesHeader}>
              <span>WHAT WE DO</span>

              <p>
                Explore our products and technical services.
              </p>
            </div>

            <div className={Styles.capabilityGrid}>
              {[
                {
                  number: '01',
                  title: 'Products',
                  text: 'Equipment for hydrocarbon production, treatment and transportation.',
                  href: '/products',
                  image: '/images/home/product.webp',
                },
                {
                  number: '02',
                  title: 'Technical services',
                  text: 'Technical assistance and equipment support throughout the lifecycle.',
                  href: '/services',
                  image: '/images/home/services.webp',
                },
              ].map(({ number, title, text, href, image }) => (
                <a
                  className={Styles.capability}
                  key={number}
                  href={href}
                >
                  <div className={Styles.capabilityMedia}>
                    <img src={image} alt="" loading="lazy" />
                    <span>{number}</span>
                    <b aria-hidden="true"><ArrowUpRight /></b>
                  </div>

                  <div className={Styles.capabilityBody}>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GEOGRAPHY */}

      <section
        className={`${Styles.section} ${Styles.mapSection} ${Styles.animateOnScroll}`}
      >
        <div className={Styles.container}>

          <div className={Styles.mapHeader}>
            <div>
              <div className={Styles.kicker}>
                <span>03</span>
                <b>Our reach</b>
              </div>

              <h2 className={Styles.sectionTitle}>
                Working wherever you need
                <em> solutions.</em>
              </h2>
            </div>

            <p>
              We supply equipment and technical solutions across Russia and the CIS.
            </p>
          </div>

          <div className={Styles.mapLayout}>
            <div className={Styles.mapSide}>

              <div className={Styles.mapStats}>
                <div>
                  <strong>200+</strong>
                  <span>projects</span>
                </div>
              </div>

              <button
                type="button"
                className={Styles.modernButton}
                onClick={() => handleNavigation('/contact')}
              >
                <span>Discuss delivery</span>
                <b>→</b>
              </button>
            </div>

            <div className={Styles.mapFrame}>
              <img
                src="/images/home/map.webp"
                alt="Delivery geography across Russia and the CIS"
                width="1920"
                height="1080"
                loading="lazy"
                className={Styles.map}
              />
            </div>
          </div>
        </div>
      </section>

      {/* NEWS */}

      <section
        className={`${Styles.section} ${Styles.newsSection} ${Styles.animateOnScroll}`}
      >
        <div className={Styles.container}>

          <div className={Styles.newsHeader}>
            <div>
              <div className={Styles.kicker}>
                <span>04</span>
                <b>News</b>
              </div>

              <h2 className={Styles.sectionTitle}>
                Company
                <em> and industry news.</em>
              </h2>
            </div>

          </div>

          {latestNews && (
            <a
              className={Styles.newsTeaser}
              href={`/news/?news=${latestNews.id}`}
              aria-label={`Read news: ${latestNews.title}`}
            >
              <span className={Styles.newsTeaserEyebrow}>LATEST NEWS</span>
              <div className={`${Styles.newsTeaserContent} ${latestNewsPhoto ? Styles.newsTeaserWithImage : ''}`}>
                {latestNewsPhoto && (
                  <div className={Styles.newsTeaserImage}>
                    <img
                      src={latestNewsPhoto.src}
                      alt={latestNewsPhoto.alt}
                      loading="lazy"
                    />
                  </div>
                )}
                <div className={Styles.newsTeaserText}>
                  <div className={Styles.newsMeta}>
                    <span>{latestNews.date}</span>
                    <i />
                    <span>{latestNews.category}</span>
                  </div>
                  <h3>{latestNews.title}</h3>
                  <p>{latestNews.description}</p>
                </div>
                <span className={Styles.newsTeaserAction}>
                  Read this story <b aria-hidden="true"><ArrowUpRight /></b>
                </span>
              </div>
            </a>
          )}

          <div className={Styles.newsFooter}>
            <div>
              <span>MORE UPDATES</span>
              <p>Explore projects, exhibitions and company news in our archive.</p>
            </div>
            <a className={Styles.newsAllButton} href="/news/">
              <span>View all news</span>
              <b aria-hidden="true">→</b>
            </a>
          </div>

        </div>
      </section>

      {/* CLIENTS */}

      <section
        className={`${Styles.section} ${Styles.clientsSection} ${Styles.animateOnScroll}`}
      >
        <div className={Styles.container}>

          <div className={Styles.clientsHeader}>
            <div>
              <div className={Styles.kicker}>
                <span>05</span>
                <b>Clients</b>
              </div>

              <h2 className={Styles.sectionTitle}>
                Trusted by
                <em> industry companies.</em>
              </h2>
            </div>

            <p>
              Our partnerships are built on quality, technical expertise and delivering on our commitments.
            </p>
          </div>

          <div className={Styles.brands}>
            <div className={Styles.brandsTrack}>
              {[...LOGOS, ...LOGOS].map((logo, index) => (
                <div
                  className={Styles.brand}
                  key={`${logo}-${index}`}
                >
                  <img
                    src={logo}
                    alt={`Partner ${index + 1}`}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* FAQ */}

      <section
        id="faq"
        className={`${Styles.section} ${Styles.faqSection} ${Styles.animateOnScroll}`}
      >
        <div className={Styles.container}>

          <div className={Styles.faqLayout}>

            <div className={Styles.faqIntro}>
              <div className={Styles.kicker}>
                <span>06</span>
                <b>FAQ</b>
              </div>

              <h2 className={Styles.sectionTitle}>
                Frequently asked
                <em> questions.</em>
              </h2>

              <p>
                Find answers to common questions here. If you need more information, contact us directly.
              </p>

              <button
                type="button"
                className={Styles.primaryButton}
                onClick={() => handleNavigation('/contact')}
              >
                <span>Contact us</span>
                <b><ArrowUpRight /></b>
              </button>
            </div>

            <div className={Styles.faqList}>
              {FAQ.map((item, index) => (
                <details
                  className={Styles.faqItem}
                  key={item.question}
                >
                  <summary>
                    <span className={Styles.faqNumber}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={Styles.faqQuestion}>{item.question}</span>

                    <b aria-hidden="true">+</b>
                  </summary>

                  <div className={Styles.faqAnswer}>
                    <p>{item.answer}</p>

                    <a href={item.link}>
                      {item.linkText}
                      <span><ArrowUpRight /></span>
                    </a>
                  </div>
                </details>
              ))}
            </div>

          </div>
        </div>
      </section>

    </main>
  );
});

Home.displayName = 'Home';
