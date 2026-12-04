import { ArrowUpRightIcon } from "../../ui/icon/ArrowUpRightIcon";
import { useEffect, useState } from 'react';
import { CategoryCarouselControls, useCategoryCarousel } from '../../ui/carousel/CategoryCarousel';

import { Repair } from './Repair';
import { Metering } from './Metering';
import { Service } from './Service';
import { Dewaxing } from './Dewaxing';

import serves_12 from '../../../images/services/serves_12.png';
import serves_3 from '../../../images/services/serves_3.webp';
import serves_4 from '../../../images/services/serves_4.webp';
import serves_5 from '../../../images/services/serves_5.webp';

import { BackToTop } from '../../ui/back-to-top/BackToTop';

import styles from './services.module.scss';

type TServices =
  | 'repair'
  | 'metering'
  | 'service'
  | 'dewaxing';

type ServiceItem = {
  number: string;
  slug: TServices;
  title: string;
  shortTitle: string;
  description: string;
  tags: string[];
  image: string;
};

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    slug: 'repair',
    title:
      'AGZU maintenance, overhaul and modernization',
    shortTitle: 'AGZU maintenance and repair',
    description:
      'Maintenance, overhaul and modernization of automated group metering units (AGZU).',
    tags: [
      'Maintenance',
      'Repair',
      'Modernization',
    ],
    image: serves_12.src,
  },
  {
    number: '02',
    slug: 'metering',
    title:
      'Oil well flow measurement using a mobile metering unit',
    shortTitle: 'Mobile well flow measurement',
    description:
      'Mobile oil well flow measurements, including equipment preparation and reporting.',
    tags: [
      'Measurements',
      'Mobile unit',
      'Documentation',
    ],
    image: serves_3.src,
  },
  {
    number: '03',
    slug: 'service',
    title:
      'UOK-NKT tubing cleaning unit maintenance',
    shortTitle: 'UOK-NKT maintenance',
    description:
      'Diagnostics and maintenance of the unit’s mechanical, electrical and control components.',
    tags: [
      'Diagnostics',
      'Automation',
      'Maintenance',
    ],
    image: serves_4.src,
  },
  {
    number: '04',
    slug: 'dewaxing',
    title:
      'Oil well dewaxing services',
    shortTitle: 'Well dewaxing',
    description:
      'Removal of asphaltene, resin and paraffin deposits using specialized equipment and tools.',
    tags: [
      'Asphaltene, resin and paraffin deposits',
      'Wells',
      'Specialized equipment',
    ],
    image: serves_5.src,
  },
];

const SCROLL_POSITION_KEY =
  'services_scroll_position';

const SELECTED_CARD_KEY =
  'services_selected_card';

const FROM_SERVICE_KEY =
  'from_service_page';

const pathnameToService = (
  pathname: string,
): TServices | null => {
  const parts = pathname
    .split('/')
    .filter(Boolean);

  if (
    parts.length === 2 &&
    parts[0] === 'services'
  ) {
    const service = parts[1] as TServices;

    if (
      service === 'repair' ||
      service === 'metering' ||
      service === 'service' ||
      service === 'dewaxing'
    ) {
      return service;
    }
  }

  return null;
};

export const Services = () => {
  const [currentPage, setCurrentPage] =
    useState<TServices | null>(null);

  const { trackRef, activeIndex, scrollToCard } =
    useCategoryCarousel(SERVICES.length);

  useEffect(() => {
    const syncPage = () => {
      setCurrentPage(
        pathnameToService(
          window.location.pathname,
        ),
      );
    };

    syncPage();

    window.addEventListener(
      'popstate',
      syncPage,
    );

    return () => {
      window.removeEventListener(
        'popstate',
        syncPage,
      );
    };
  }, []);

  const goToService = (
    slug: TServices,
    index: number,
  ) => {
    sessionStorage.setItem(
      SELECTED_CARD_KEY,
      String(index),
    );

    sessionStorage.setItem(
      FROM_SERVICE_KEY,
      'true',
    );

    if (trackRef.current) {
      sessionStorage.setItem(
        SCROLL_POSITION_KEY,
        String(
          trackRef.current.scrollLeft,
        ),
      );
    }

    window.location.href =
      `/services/${slug}/`;
  };

  /*
   * Возвращаем пользователя к выбранной карточке
   * после возврата со страницы услуги.
   */
  useEffect(() => {
    if (currentPage !== null) {
      return;
    }

    const savedFromService =
      sessionStorage.getItem(
        FROM_SERVICE_KEY,
      );

    const savedIndex =
      sessionStorage.getItem(
        SELECTED_CARD_KEY,
      );

    if (
      savedFromService !== 'true' ||
      savedIndex === null
    ) {
      return;
    }

    const index = Number(savedIndex);

    if (
      !Number.isFinite(index) ||
      index < 0 ||
      index >= SERVICES.length
    ) {
      sessionStorage.removeItem(
        FROM_SERVICE_KEY,
      );

      sessionStorage.removeItem(
        SELECTED_CARD_KEY,
      );

      sessionStorage.removeItem(
        SCROLL_POSITION_KEY,
      );

      return;
    }

    requestAnimationFrame(() => {
      const track =
        trackRef.current;

      if (!track) {
        return;
      }

      const cards =
        track.querySelectorAll<HTMLElement>(
          '[data-service-card]',
        );

      const card = cards[index];

      if (!card) {
        return;
      }

      const left =
        card.offsetLeft -
        (track.clientWidth -
          card.clientWidth) /
        2;

      track.scrollTo({
        left,
        behavior: 'auto',
      });
    });

    sessionStorage.removeItem(
      FROM_SERVICE_KEY,
    );

    sessionStorage.removeItem(
      SELECTED_CARD_KEY,
    );

    sessionStorage.removeItem(
      SCROLL_POSITION_KEY,
    );
  }, [currentPage]);

  /* Сохраняем положение карусели при переходе к услуге. */
  useEffect(() => {
    const track =
      trackRef.current;

    if (
      !track ||
      currentPage !== null
    ) {
      return;
    }

    const handleScroll = () => {
      sessionStorage.setItem(
        SCROLL_POSITION_KEY,
        String(track.scrollLeft),
      );
    };

    track.addEventListener(
      'scroll',
      handleScroll,
      {
        passive: true,
      },
    );

    return () => {
      track.removeEventListener(
        'scroll',
        handleScroll,
      );
    };
  }, [currentPage]);

  if (currentPage === 'repair') {
    return <Repair />;
  }

  if (currentPage === 'metering') {
    return <Metering />;
  }

  if (currentPage === 'service') {
    return <Service />;
  }

  if (currentPage === 'dewaxing') {
    return <Dewaxing />;
  }

  return (
    <>
      <main className={styles.page}>

        {/* =====================================================
            HERO
        ====================================================== */}

        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <div
                className={styles.eyebrow}
              >
                <span
                  className={
                    styles.eyebrowLine
                  }
                />

                <span>
                  SERVICES
                </span>
              </div>

              <h1
                className={
                  styles.heroTitle
                }
              >
                Service and technical
                <span>
                  {' '}
                  support
                </span>
              </h1>

              <p
                className={
                  styles.heroDescription
                }
              >
                We maintain and modernize oilfield equipment, carry out well operations and support equipment throughout its operating life.
              </p>

              <div
                className={
                  styles.heroActions
                }
              >
                <a
                  className={
                    styles.primaryButton
                  }
                  href="#services"
                >
                  Explore services
                  <span><ArrowUpRightIcon /></span>
                </a>

                <a
                  className={
                    styles.secondaryButton
                  }
                  href="/contact/"
                >
                  Discuss your service needs
                </a>
              </div>
            </div>
            <div className={styles.heroStatement}>
              <div className={styles.heroStatementCard}>
                <span className={styles.heroStatementLabel}>ON-SITE SERVICE</span>
                <span className={styles.heroStatementLine} aria-hidden="true" />
                <div className={styles.heroStatementText}>
                  <strong>From diagnostics to results</strong>
                  <span>Diagnostics · Maintenance · Modernization</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            SERVICES
        ====================================================== */}

        <section
          className={
            styles.servicesSection
          }
          id="services"
        >
          <div
            className={
              styles.sectionHeading
            }
          >
            <div>
              <span
                className={
                  styles.sectionEyebrow
                }
              >
                01 / SERVICES
              </span>

              <h2>
                Service solutions
                <span>
                  {' '}
                  for oilfield facilities
                </span>
              </h2>
            </div>

            <p>
              From scheduled maintenance and repair to specialized measurement and field operations.
            </p>
          </div>

          <div
            className={
              styles.servicesCarousel
            }
          >
            <div
              className={
                styles.cardsTrack
              }
              ref={trackRef}
              role="region"
              aria-label="Services"
              tabIndex={0}
            >
              {SERVICES.map(
                (service, index) => (
                  <article
                    key={service.slug}
                    className={
                      styles.serviceCard
                    }
                    data-service-card
                    tabIndex={0}
                    role="button"
                    onClick={() =>
                      goToService(
                        service.slug,
                        index,
                      )
                    }
                    onKeyDown={(
                      event,
                    ) => {
                      if (
                        event.key ===
                        'Enter' ||
                        event.key ===
                        ' '
                      ) {
                        event.preventDefault();

                        goToService(
                          service.slug,
                          index,
                        );
                      }
                    }}
                  >
                    <div
                      className={
                        styles.cardImageWrap
                      }
                    >
                      <img
                        src={service.image}
                        alt={
                          service.shortTitle
                        }
                        className={`${styles.cardImage} ${service.slug === 'service' || service.slug === 'dewaxing' ? styles.cardImageCover : ''}`}
                        loading={
                          index === 0
                            ? 'eager'
                            : 'lazy'
                        }
                      />

                      <div
                        className={
                          styles.cardNumber
                        }
                      >
                        {service.number}
                      </div>
                    </div>

                    <div
                      className={
                        styles.cardContent
                      }
                    >
                      <h3>
                        {
                          service.shortTitle
                        }
                      </h3>

                      <p>
                        {
                          service.description
                        }
                      </p>

                      <div
                        className={
                          styles.cardTags
                        }
                      >
                        {service.tags.map(
                          (tag) => (
                            <span
                              key={tag}
                            >
                              {tag}
                            </span>
                          ),
                        )}
                      </div>

                      <div
                        className={
                          styles.cardLink
                        }
                      >
                        Learn more
                        <span>→</span>
                      </div>
                    </div>
                  </article>
                ),
              )}
            </div>

            <div className={styles.serviceControls}>
              <CategoryCarouselControls
                labels={SERVICES.map((service) => service.shortTitle)}
                activeIndex={activeIndex}
                onSelect={scrollToCard}
                groupLabel="Select a service"
              />
            </div>
          </div>
        </section>

        {/* =====================================================
            WORKFLOW
        ====================================================== */}

        <section
          className={
            styles.workflowSection
          }
        >
          <div
            className={
              styles.sectionHeading
            }
          >
            <div>
              <span
                className={
                  styles.sectionEyebrow
                }
              >
                02 / PROCESS
              </span>

              <h2>
                From technical requirements
                <span>
                  {' '}
                  to results
                </span>
              </h2>
            </div>

            <p>
              We organize each stage of service work, from site assessment and equipment preparation through execution and reporting.
            </p>
          </div>

          <div
            className={
              styles.workflowGrid
            }
          >
            <div
              className={
                styles.workflowItem
              }
            >
              <span>01</span>

              <div>
                <h3>Request</h3>

                <p>
                  We gather information about the site, equipment and required work.
                </p>
              </div>
            </div>

            <div
              className={
                styles.workflowItem
              }
            >
              <span>02</span>

              <div>
                <h3>
                  Requirements assessment
                </h3>

                <p>
                  We define the scope of work, equipment and resources required.
                </p>
              </div>
            </div>

            <div
              className={
                styles.workflowItem
              }
            >
              <span>03</span>

              <div>
                <h3>Preparation</h3>

                <p>
                  We prepare a technical plan and mobilize equipment and personnel.
                </p>
              </div>
            </div>

            <div
              className={
                styles.workflowItem
              }
            >
              <span>04</span>

              <div>
                <h3>Execution</h3>

                <p>
                  We carry out maintenance, repairs, measurements or specialized operations.
                </p>
              </div>
            </div>

            <div
              className={
                styles.workflowItem
              }
            >
              <span>05</span>

              <div>
                <h3>Results</h3>

                <p>
                  We deliver the results of the completed work and the required technical documentation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            EXPERTISE
        ====================================================== */}

        <section
          className={
            styles.expertiseSection
          }
        >
          <div
            className={
              styles.expertiseIntro
            }
          >
            <span
              className={
                styles.sectionEyebrow
              }
            >
              03 / EXPERTISE
            </span>

            <h2>
              An engineering approach
              <span>
                {' '}
                to service
              </span>
            </h2>

            <p>
              Our service division brings together manufacturing facilities, technical expertise and specialized equipment for oilfield operations.
            </p>
          </div>

          <div className={styles.expertiseGrid}>
            <div className={styles.expertiseItem}>
              <span>01</span>

              <h3>Diagnostics</h3>

              <p>
                We assess equipment condition and determine the work required.
              </p>
            </div>

            <div className={styles.expertiseItem}>
              <span>02</span>

              <h3>Repair</h3>

              <p>
                We maintain equipment and restore its performance.
              </p>
            </div>

            <div className={styles.expertiseItem}>
              <span>03</span>

              <h3>Modernization</h3>

              <p>
                We upgrade equipment to meet technical requirements and site needs.
              </p>
            </div>

            <div className={styles.expertiseItem}>
              <span>04</span>
              <h3>
                Specialized operations
              </h3>

              <p>
                We perform mobile measurements, dewaxing and other service work.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            CTA
        ====================================================== */}

        <section className={styles.ctaSection}>
          <div className={styles.ctaInner}>
            <div>
              <span className={styles.sectionEyebrow}>
                04 / DISCUSS YOUR REQUIREMENTS
              </span>

              <h2>
                Need service
                <span>
                  {' '} for your site?
                </span>
              </h2>

              <p>
                Tell us about your equipment or the work required. Our specialists will help determine the most suitable scope of service.
              </p>
            </div>

            <div className={styles.ctaActions}>
              <a href="/contact/" className={styles.ctaButton}>
                Discuss your service needs
                <span><ArrowUpRightIcon /></span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <BackToTop />
    </>
  );
};
