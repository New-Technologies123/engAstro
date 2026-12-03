import { formatProductTitle, productTitles, productCategoryTitles } from './productTitles';
import { ArrowUpRight, CategoryCarouselControls, useCategoryCarousel } from '../../ui/carousel/CategoryCarousel';

import Styles from './accounting.module.scss';
import { BackToTop } from '../../ui/back-to-top/BackToTop';
import { EquipmentCard } from '../../ui/equipment-card/EquipmentCard';

import transferImage from '../../../images/products/product_5.webp';
import multiphaseImage from '../../../images/products/product_5_1.webp';

const stations = [
  {
    id: 'internal',
    number: '01',
    label: 'Oil transfer',
    title:
      formatProductTitle(productTitles.internal),
    description:
      'A solution for oil transfer within and between facilities, with operating parameter monitoring.',
    image: transferImage.src,
    href: '/products/pumping-stations/internal/',
  },
  {
    id: 'multiphase',
    number: '02',
    label: 'Multiphase pumping',
    title: formatProductTitle(productTitles.multiphase),
    description:
      'A unit for pumping multiphase well production fluids in oilfield conditions.',
    image: multiphaseImage.src,
    href: '/products/pumping-stations/multiphase/',
  },
] as const;

export const PumpingStations = () => {
  const { trackRef, activeIndex, scrollToCard } = useCategoryCarousel(stations.length);

  return (
    <div className={Styles.page}>
      <main>
        <section
          className={Styles.hero}
          aria-labelledby="pumping-title"
        >
          <div
            className={Styles.heroPattern}
            aria-hidden="true"
          />

          <div className={Styles.container}>
            <nav
              className={Styles.breadcrumbs}
              aria-label="Breadcrumbs"
            >
              <a href="/products/">Products</a>

              <span aria-hidden="true">/</span>

              <span aria-current="page">
                Pumping stations
              </span>
            </nav>

            <h1 id="pumping-title">
              {productCategoryTitles.pumpingStations.title}{' '}
              <em>{productCategoryTitles.pumpingStations.accent}</em>
            </h1>

            <p className={Styles.heroDescription}>
              Packaged solutions for transferring oil and multiphase well production fluids. The configuration is selected to suit site parameters.
            </p>

            <div className={Styles.heroActions}>
              <a
                className={Styles.primaryButton}
                href="#equipment"
              >
                View stations{' '}
                <ArrowUpRight />
              </a>

              <a
                className={Styles.secondaryButton}
                href="/contact/"
              >
                Discuss your requirements{' '}
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className={Styles.heroFacts}>
              <span>
                <strong>2</strong> station types
              </span>

              <span>
                Oil and multiphase fluid transfer
              </span>

              <span>Manufactured in Ufa</span>
            </div>
          </div>
        </section>

        <section
          className={Styles.collection}
          id="equipment"
          aria-labelledby="equipment-title"
        >
          <div className={Styles.container}>
            <div className={Styles.sectionHeading}>
              <div>
                <span className={Styles.eyebrow}>
                  01 / Equipment
                </span>

                <h2 id="equipment-title">
                  Choose a pumping station
                </h2>
              </div>

              <p>
                Select a configuration to view its purpose and technical documentation.
              </p>
            </div>

            <div
              ref={trackRef}
              className={`${Styles.cards} ${Styles.cardsTwo}`}
              role="region"
              aria-label="Pumping stations"
              tabIndex={0}
            >
              {stations.map((station) => (
                <EquipmentCard
                  key={station.id}
                  item={station}
                />
              ))}
            </div>

            <CategoryCarouselControls
              labels={stations.map((item) => item.label)}
              activeIndex={activeIndex}
              onSelect={scrollToCard}
            />
          </div>
        </section>

        <section
          className={Styles.details}
          aria-labelledby="details-title"
        >
          <div className={Styles.container}>
            <div className={Styles.detailsIntro}>
              <span className={Styles.eyebrow}>
                02 / Applications
              </span>

              <h2 id="details-title">
                A station to meet your process requirements
              </h2>

              <p>
                The station equipment, configuration and operating parameters are determined by operating conditions and site requirements.
              </p>
            </div>

            <div className={Styles.detailsList}>
              <div>
                <span>01</span>
                <strong>Pumping</strong>
                <p>
                  Selecting a pumping solution to suit the process fluid and operating conditions.
                </p>
              </div>

              <div>
                <span>02</span>
                <strong>Packaged configuration</strong>
                <p>
                  Equipment assembled into a complete station.
                </p>
              </div>

              <div>
                <span>03</span>
                <strong>Monitoring</strong>
                <p>
                  Monitoring operating parameters during the process.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className={Styles.contactCta}
          aria-labelledby="contact-title"
        >
          <div className={Styles.container}>
            <div>
              <span className={Styles.eyebrow}>
                Configuration for your site
              </span>

              <h2 id="contact-title">
                We will select a station to meet your project requirements
              </h2>

              <p>
                Tell us about the fluid, required capacity and operating conditions.
              </p>
            </div>

            <a href="/contact/">
              Discuss your project{' '}
              <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <BackToTop />
    </div>
  );
};