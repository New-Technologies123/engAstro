import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import Styles from './about.module.scss';
import { BackToTop } from '../../ui/back-to-top/BackToTop';

const STATS = [
  {
    value: 20,
    suffix: '+',
    label: 'years',
    text: 'of experience in the oil and gas industry',
  },
  {
    value: 31404,
    suffix: '',
    label: 'm²',
    text: 'of company-owned manufacturing facilities',
  },
  {
    value: 79,
    suffix: '',
    label: 'vehicles',
    text: 'in our all-terrain fleet',
  },
  {
    value: 200,
    suffix: '+',
    label: 'projects',
    text: 'completed across Russia and the CIS',
  },
  {
    value: 100,
    suffix: '%',
    label: 'safety',
    text: 'focus on HSE requirements at every stage',
  },
];

const DIRECTIONS = [
  {
    number: '01',
    title: 'Engineering design',
    text: 'Development of technical solutions for specific operating conditions.',
  },
  {
    number: '02',
    title: 'Manufacturing',
    text: 'Manufacturing of modular equipment at our own facility in Ufa, Republic of Bashkortostan.',
  },
  {
    number: '03',
    title: 'Equipment integration',
    text: 'Assembly and integration of equipment and process systems for oilfield facilities.',
  },
  {
    number: '04',
    title: 'Supply',
    text: 'Delivery coordination and project support through equipment handover to the customer.',
  },
];

const COMPETENCIES = [
  'Engineering expertise',
  'In-house manufacturing',
  'Complete equipment packages',
  'Built for oilfield conditions',
];

const formatNumber = (value: number) => {
  return new Intl.NumberFormat('en-US').format(
    Math.round(value)
  );
};

export const About = () => {
  const statsRef = useRef<HTMLDivElement | null>(null);

  /* =====================================================
     SCROLL REVEAL
  ====================================================== */

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      `.${Styles.animateOnScroll}`
    );

    if (!elements.length) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) {
      elements.forEach((element) => {
        element.classList.add(Styles.visible);
      });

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
        rootMargin: '0px 0px -80px 0px',
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  /* =====================================================
     COUNTERS
  ====================================================== */

  useEffect(() => {
    const statsElement = statsRef.current;

    if (!statsElement) return;

    const counterElements =
      statsElement.querySelectorAll<HTMLElement>(
        '[data-counter]'
      );

    if (!counterElements.length) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrame: number | null = null;

    const setFinalValues = () => {
      counterElements.forEach((element) => {
        const value = Number(
          element.dataset.counter || 0
        );

        const suffix =
          element.dataset.suffix || '';

        element.textContent =
          `${formatNumber(value)}${suffix}`;
      });
    };

    if (reduceMotion) {
      setFinalValues();

      return;
    }

    const runCounters = () => {
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }

      counterElements.forEach((element) => {
        const suffix =
          element.dataset.suffix || '';

        element.textContent = `0${suffix}`;
      });

      const duration = 1600;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed =
          currentTime - startTime;

        const progress = Math.min(
          elapsed / duration,
          1
        );

        const easedProgress =
          1 - Math.pow(1 - progress, 3);

        counterElements.forEach((element) => {
          const target = Number(
            element.dataset.counter || 0
          );

          const suffix =
            element.dataset.suffix || '';

          const currentValue =
            target * easedProgress;

          element.textContent =
            `${formatNumber(currentValue)}${suffix}`;
        });

        if (progress < 1) {
          animationFrame =
            requestAnimationFrame(animate);
        } else {
          animationFrame = null;

          setFinalValues();
        }
      };

      animationFrame =
        requestAnimationFrame(animate);
    };

    const counterObserver =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              runCounters();
            }
          });
        },
        {
          threshold: 0.35,
        }
      );

    counterObserver.observe(statsElement);

    return () => {
      counterObserver.disconnect();

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <main className={Styles.aboutPage}>

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className={Styles.heroSection}>
        <div className={Styles.heroGlow} />
        <div className={Styles.heroGrid} />

        <div className={Styles.heroInner}>
          <div className={Styles.heroMain}>
            <div className={Styles.heroCopy}>
              <div className={Styles.heroBadge}>
                <span />
                Operating since 2005
              </div>

              <h1 className={Styles.heroTitle}>
                Engineering that delivers
                <span> results.</span>
              </h1>

              <p className={Styles.heroText}>
                A full-cycle engineering and manufacturing company. We design and manufacture equipment for the oil and gas industry, from initial requirements to complete solutions for oilfield facilities.
              </p>
            </div>

            <div className={Styles.heroAside}>
              <div className={Styles.heroAsideLine} />

              <div className={Styles.heroFact}>
                <span>Manufacturing facilities</span>
                <strong>31,404 m² · Ufa</strong>
              </div>

              <div className={Styles.heroFact}>
                <span>Manufacturing location</span>
                <strong>
                  Republic of Bashkortostan
                </strong>
              </div>

              <div className={Styles.heroFact}>
                <span>Core business</span>
                <strong>
                  Oil and gas equipment
                </strong>
              </div>

              <div className={Styles.heroFact}>
                <span>Project locations</span>
                <strong>Russia · CIS</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          INTRO
      ====================================================== */}

      <section
        className={`${Styles.introSection} ${Styles.animateOnScroll}`}
      >
        <div className={Styles.container}>
          <div className={Styles.sectionLabel}>
            About the company
          </div>

          <div className={Styles.introGrid}>
            <h2 className={Styles.introTitle}>
              Equipment designed for
              <em> real operating conditions.</em>
            </h2>

            <div className={Styles.introText}>
              <p>
                “New Technologies” EPE LLC specializes in the design, manufacture and supply of process equipment for oil and gas field development.
              </p>

              <p>
                Our manufacturing facility is located in Ufa, Republic of Bashkortostan. We bring together engineering expertise, manufacturing and equipment integration within a single project cycle, controlling quality at every stage, from technical specifications to delivery to the customer.
              </p>

              <div className={Styles.introMeta}>
                <span>Ufa · Bashkortostan</span>
                <i />
                <span>Russia</span>
                <i />
                <span>CIS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          STATS
      ====================================================== */}

      <section
        className={`${Styles.statsSection} ${Styles.animateOnScroll}`}
        ref={statsRef}
      >
        <div className={Styles.container}>
          <div className={Styles.statsHeader}>
            <div>
              <div className={Styles.sectionLabel}>
                Company in numbers
              </div>

              <h2>
                Scale you can
                <em> measure.</em>
              </h2>
            </div>

            <p>
              Experience, manufacturing resources and completed projects form the foundation of our engineering solutions.
            </p>
          </div>

          <div className={Styles.statsGrid}>
            {STATS.map((stat, index) => (
              <article
                className={Styles.statItem}
                key={`${stat.value}-${stat.label}`}
                style={
                  {
                    '--delay': `${index * 100}ms`,
                  } as CSSProperties
                }
              >
                <div className={Styles.statTop}>
                  <span className={Styles.statIndex}>
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className={Styles.statLabel}>
                    {stat.label}
                  </span>
                </div>

                <div
                  className={Styles.statValue}
                  data-counter={stat.value}
                  data-suffix={stat.suffix}
                >
                  0{stat.suffix}
                </div>

                <p>{stat.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          FULL CYCLE
      ====================================================== */}

      <section
        className={`${Styles.cycleSection} ${Styles.animateOnScroll}`}
      >
        <div className={Styles.container}>
          <div className={Styles.cycleHeader}>
            <div className={Styles.sectionLabel}>
              Full project cycle
            </div>

            <h2>
              From engineering requirements
              <br />
              to <em>finished equipment.</em>
            </h2>

            <p>
              Our own manufacturing facilities in Ufa bring engineering and production capabilities together within one company.
            </p>
          </div>

          <div className={Styles.directionList}>
            {DIRECTIONS.map((direction) => (
              <div
                className={Styles.directionItem}
                key={direction.number}
              >
                <span
                  className={Styles.directionNumber}
                >
                  {direction.number}
                </span>

                <div className={Styles.directionMain}>
                  <h3>{direction.title}</h3>

                  <p>{direction.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          COMPETENCIES
      ====================================================== */}

      <section
        className={`${Styles.competenciesSection} ${Styles.animateOnScroll}`}
      >
        <div className={Styles.container}>
          <div className={Styles.competenciesHeader}>
            <div className={Styles.sectionLabel}>
              Capabilities
            </div>

            <h2>
              Capabilities brought together
              <em> in one project cycle.</em>
            </h2>

            <p>
              We handle the key project stages in-house to maintain control, quality and compliance with customer requirements.
            </p>
          </div>

          <div className={Styles.competenciesGrid}>
            {COMPETENCIES.map((item, index) => (
              <div
                className={Styles.competencyItem}
                key={item}
                style={
                  {
                    '--delay': `${index * 100}ms`,
                  } as CSSProperties
                }
              >
                <span>
                  {String(index + 1).padStart(2, '0')}
                </span>

                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA          
      ====================================================== */}

      <section className={Styles.finalSection}>
        <div className={Styles.finalGlow} />
        <div className={Styles.finalGrid} />

        <div className={Styles.container}>
          <div
            className={`${Styles.finalContent} ${Styles.animateOnScroll}`}
          >
            <span className={Styles.finalEyebrow}>
              “NEW TECHNOLOGIES” EPE LLC
            </span>

            <h2>
              From engineering concept to equipment
              <span> on site.</span>
            </h2>

            <p>
              Engineering and manufacturing solutions for the oil and gas industry.
            </p>

            <div className={Styles.finalMeta}>
              <span>UFA · BASHKORTOSTAN</span>

              <i />

              <span>RUSSIA</span>

              <i />

              <span>SINCE 2005</span>
            </div>
          </div>
        </div>
      </section>

      <BackToTop />
    </main>
  );
};